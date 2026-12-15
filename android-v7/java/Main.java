package app.firsthello.plus;

import android.app.*;
import android.content.*;
import android.content.res.Configuration;
import android.net.Uri;
import android.os.*;
import android.view.*;
import android.webkit.*;
import android.widget.Toast;
import java.io.*;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import org.json.*;

public class Main extends Activity {
  private static final int UNLOCK = 10, SAVE_BACKUP = 11, OPEN_BACKUP = 12;
  private final ExecutorService backupWorker = Executors.newSingleThreadExecutor();
  private boolean backupBusy;
  private String pendingImport;
  private WebView webView;
  private SharedPreferences prefs;
  private boolean ready, authenticating, locked, active;
  private String pendingAction, exportData;
  private static final String PAGE = "file:///android_asset/index.html";

  private void showMessage(String msg) {
    if (!isDestroyed() && !isFinishing()) Toast.makeText(this, msg, Toast.LENGTH_LONG).show();
  }

  private void runScript(String code) {
    runOnUiThread(
        () -> {
          if (webView != null) webView.evaluateJavascript(code, null);
        });
  }

  private android.widget.FrameLayout page;

  private void attachPage() {
    page = new android.widget.FrameLayout(this);
    page.addView(webView, new android.widget.FrameLayout.LayoutParams(-1, -1));
    if (Build.VERSION.SDK_INT >= 30) {
      getWindow().setDecorFitsSystemWindows(false);
      getWindow().setStatusBarColor(android.graphics.Color.TRANSPARENT);
      getWindow().setNavigationBarColor(android.graphics.Color.TRANSPARENT);
      // Resize the WebView itself. WebView content can draw through its own padding.
      page.setOnApplyWindowInsetsListener(
          (v, i) -> {
            android.graphics.Insets bars =
                i.getInsets(
                    WindowInsets.Type.systemBars()
                        | WindowInsets.Type.displayCutout()
                        | WindowInsets.Type.ime());
            v.setPadding(bars.left, bars.top, bars.right, bars.bottom);
            return WindowInsets.CONSUMED;
          });
    }
    setContentView(page);
    setBarTheme(prefs.getBoolean("darkBars", false));
    page.requestApplyInsets();
  }

  private void setBarTheme(boolean dark) {
    if (page == null || isDestroyed()) return;
    int color = dark ? 0xFF121C32 : 0xFFFFFAEF;
    page.setBackgroundColor(color);
    Window win = getWindow();
    if (Build.VERSION.SDK_INT >= 30) {
      WindowInsetsController controller = win.getInsetsController();
      int mask =
          WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS
              | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
      if (controller != null) controller.setSystemBarsAppearance(dark ? 0 : mask, mask);
    } else {
      win.setStatusBarColor(color);
      win.setNavigationBarColor(color);
      View decor = win.getDecorView();
      int mask = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
      int old = decor.getSystemUiVisibility();
      decor.setSystemUiVisibility(dark ? (old & ~mask) : (old | mask));
    }
  }

  @Override
  public void onConfigurationChanged(Configuration config) {
    super.onConfigurationChanged(config);
    if (ready) runScript("window.onDeviceTheme()");
  }

  private void launch() {
    if (!active || authenticating) return;
    if (locked) {
      Intent i =
          getSystemService(KeyguardManager.class)
              .createConfirmDeviceCredentialIntent("First Hello", "Unlock your notes");
      if (i == null) {
        showMessage("Set a device lock in Android Settings first.");
        finish();
        return;
      }
      authenticating = true;
      startActivityForResult(i, UNLOCK);
      return;
    }
    if (webView == null) {
      webView = new WebView(this);
      attachPage();
      webView.setBackgroundColor(prefs.getBoolean("darkBars", false) ? 0xFF121C32 : 0xFFFFFAEF);
      WebSettings s = webView.getSettings();
      s.setJavaScriptEnabled(true);
      s.setDomStorageEnabled(true);
      s.setBlockNetworkLoads(true);
      s.setAllowFileAccess(false);
      s.setAllowContentAccess(false);
      webView.setWebChromeClient(new WebChromeClient());
      webView.setWebViewClient(
          new WebViewClient() {
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest r) {
              return true;
            }

            @Override
            public void onPageFinished(WebView v, String url) {
              ready = true;
              dispatch();
              deliverImport();
            }
          });
      webView.addJavascriptInterface(new Bridge(), "FirstHelloNative");
      webView.loadUrl(PAGE);
    }
    webView.onResume();
    webView.setVisibility(View.VISIBLE);
    dispatch();
    deliverImport();
  }

  private void dispatch() {
    if (active && ready && pendingAction != null && !locked) {
      String a = pendingAction;
      pendingAction = null;
      if (a.startsWith("app.firsthello.plus."))
        runScript(
            "window.quickOpen(" + JSONObject.quote(a.substring(a.lastIndexOf('.') + 1)) + ")");
    }
  }

  @Override
  public void onCreate(Bundle state) {
    super.onCreate(state);
    prefs = getSharedPreferences("prefs", 0);
    locked = prefs.getBoolean("lock", false);
    pendingAction = getIntent().getAction();
    if (locked) getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
    // Cancel any alarms and notices left by an earlier opt-in reminder.
    if (!prefs.getBoolean("simpleUpgrade", false)) {
      Intent before = new Intent().setClassName(this, "app.firsthello.plus.Reminder");
      PendingIntent old =
          PendingIntent.getBroadcast(
              this, 0, before, PendingIntent.FLAG_NO_CREATE | PendingIntent.FLAG_IMMUTABLE);
      if (old != null) {
        getSystemService(AlarmManager.class).cancel(old);
        old.cancel();
      }
      getSystemService(NotificationManager.class).cancel(7);
      prefs.edit().remove("at").putBoolean("simpleUpgrade", true).apply();
    }
  }

  @Override
  protected void onNewIntent(Intent i) {
    super.onNewIntent(i);
    pendingAction = i.getAction();
    dispatch();
  }

  @Override
  protected void onResume() {
    super.onResume();
    active = true;
    launch();
    if (ready && !locked) runScript("window.onReturn()");
  }

  @Override
  protected void onPause() {
    active = false;
    if (webView != null) webView.onPause();
    if (webView != null && prefs.getBoolean("lock", false) && !authenticating) {
      locked = true;
      webView.setVisibility(View.INVISIBLE);
    }
    super.onPause();
  }

  @Override
  public void onBackPressed() {
    if (webView == null || locked || !ready) finish();
    else
      webView.evaluateJavascript(
          "window.goHome && goHome()",
          r -> {
            if (!"true".equals(r)) finish();
          });
  }

  @Override
  protected void onDestroy() {
    // Finish an accepted file write even if the user closes the app.
    backupWorker.shutdown();
    if (webView != null) {
      page.removeView(webView);
      webView.removeJavascriptInterface("FirstHelloNative");
      webView.destroy();
      webView = null;
    }
    super.onDestroy();
  }

  public class Bridge {
    @JavascriptInterface
    public boolean deviceDark() {
      int uiMode = getResources().getConfiguration().uiMode;
      return (uiMode & Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES;
    }

    @JavascriptInterface
    public void barTheme(boolean dark) {
      runOnUiThread(
          () -> {
            if (prefs.getBoolean("darkBars", false) != dark)
              prefs.edit().putBoolean("darkBars", dark).apply();
            setBarTheme(dark);
          });
    }

    @JavascriptInterface
    public boolean isLocked() {
      return prefs.getBoolean("lock", false);
    }

    @JavascriptInterface
    public void lock(boolean on) {
      runOnUiThread(
          () -> {
            if (on && !getSystemService(KeyguardManager.class).isDeviceSecure()) {
              showMessage("Set a screen lock on this phone first.");
              runScript("window.onLockChanged(false)");
              return;
            }
            if (on) getWindow().addFlags(WindowManager.LayoutParams.FLAG_SECURE);
            else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_SECURE);
            prefs.edit().putBoolean("lock", on).apply();
            runScript("window.onLockChanged(" + on + ")");
          });
    }

    @JavascriptInterface
    public void backup(String data) {
      runOnUiThread(
          () -> {
            if (backupBusy) {
              showMessage("Backup in progress");
              return;
            }
            exportData = data.isEmpty() ? null : data;
            Intent i =
                new Intent(
                        data.isEmpty()
                            ? Intent.ACTION_OPEN_DOCUMENT
                            : Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("application/json");
            if (!data.isEmpty()) i.putExtra(Intent.EXTRA_TITLE, "First-Hello-backup.json");
            try {
              startActivityForResult(i, data.isEmpty() ? OPEN_BACKUP : SAVE_BACKUP);
            } catch (Exception e) {
              exportData = null;
              showMessage("No document picker available");
            }
          });
    }
  }

  // All Activity state stays on the main thread. A result can arrive while
  // the device-credential prompt is open, so hold it until the page is visible.
  private void deliverImport() {
    if (active && !locked && ready && pendingImport != null) {
      runScript("window.restorePlus(" + pendingImport + ")");
      pendingImport = null;
    }
  }

  @Override
  protected void onActivityResult(int code, int res, Intent result) {
    super.onActivityResult(code, res, result);
    if (code == UNLOCK) {
      authenticating = false;
      if (res != RESULT_OK) {
        finish();
        return;
      }
      locked = false;
      return;
    }
    if (code != SAVE_BACKUP && code != OPEN_BACKUP) return;
    String snapshot = exportData;
    exportData = null;
    if (res != RESULT_OK || result == null || result.getData() == null) return;
    if (code == SAVE_BACKUP && snapshot == null) {
      showMessage("Please export again");
      return;
    }
    Uri uri = result.getData();
    backupBusy = true;
    backupWorker.execute(
        () -> {
          try {
            if (code == SAVE_BACKUP) {
              BackupFiles.write(getContentResolver(), uri, snapshot);
              runOnUiThread(
                  () -> {
                    backupBusy = false;
                    showMessage("Backup saved");
                  });
            } else {
              String quoted = BackupFiles.readQuoted(getContentResolver(), uri);
              runOnUiThread(
                  () -> {
                    backupBusy = false;
                    if (isDestroyed() || isFinishing()) return;
                    pendingImport = quoted;
                    deliverImport();
                  });
            }
          } catch (IOException | RuntimeException error) {
            runOnUiThread(
                () -> {
                  backupBusy = false;
                  showMessage("File unavailable or too large");
                });
          }
        });
  }
}
