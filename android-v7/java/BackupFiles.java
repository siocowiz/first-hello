package app.firsthello.plus;

import android.content.ContentResolver;
import android.net.Uri;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import org.json.JSONObject;

/** Blocking file operations. Call only from the backup worker. */
final class BackupFiles {
  private static final int MAX_BYTES = 16_000_000;

  private BackupFiles() {}

  static void write(ContentResolver resolver, Uri destination, String json) throws IOException {
    byte[] data = json.getBytes(StandardCharsets.UTF_8);
    if (data.length > MAX_BYTES) throw new IOException("Backup too large");
    try (OutputStream out = resolver.openOutputStream(destination, "wt")) {
      if (out == null) throw new IOException("Cannot open backup");
      out.write(data);
    }
  }

  static String readQuoted(ContentResolver resolver, Uri source) throws IOException {
    try (InputStream in = resolver.openInputStream(source)) {
      if (in == null) throw new IOException("Cannot open backup");
      ByteArrayOutputStream bytes = new ByteArrayOutputStream();
      byte[] chunk = new byte[8192];
      int count;
      while ((count = in.read(chunk)) != -1) {
        if (count > MAX_BYTES - bytes.size()) throw new IOException("Backup too large");
        bytes.write(chunk, 0, count);
      }
      // Encode as a JS string literal on the worker. The page validates and
      // confirms the restore before replacing any records.
      return JSONObject.quote(bytes.toString("UTF-8"));
    }
  }
}
