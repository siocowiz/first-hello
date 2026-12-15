package app.firsthello.plus;

import android.app.*;
import android.appwidget.*;
import android.content.*;
import android.widget.RemoteViews;

public class Widget extends AppWidgetProvider {
  public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
    RemoteViews view = new RemoteViews(context.getPackageName(), R.layout.widget);
    Intent home = new Intent(context, Main.class).setAction("app.firsthello.plus.HOME");
    view.setOnClickPendingIntent(
        R.id.read,
        PendingIntent.getActivity(
            context, 0, home, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
    manager.updateAppWidget(ids, view);
  }
}
