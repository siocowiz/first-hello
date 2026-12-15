#!/bin/bash
set -euo pipefail
cd "$(dirname "$0")"
SDK=${SDK:-/tmp/sdk}
BT=${BT:-$SDK/android-15}
JAR=${JAR:-$SDK/android-35/android.jar}
KEY=${KEY:-$HOME/.firsthello-test.p12}
OUT=$(mktemp -d)
# Only temporary build files live here.
trap 'python3 -c "import shutil,sys;shutil.rmtree(sys.argv[1])" "$OUT"' EXIT
mkdir -p "$OUT/src" "$OUT/classes"
python3 tools/pack.py "$OUT/assets"

"$BT/aapt2" compile --dir res -o "$OUT/res.zip"
"$BT/aapt2" link -o "$OUT/app.apk" -I "$JAR" --manifest AndroidManifest.xml -A "$OUT/assets" --java "$OUT/src" "$OUT/res.zip"
java -jar "$SDK/ecj.jar" -nowarn -proc:none -1.8 -bootclasspath "$JAR:$BT/core-lambda-stubs.jar" -d "$OUT/classes" java/*.java "$OUT/src/app/firsthello/plus/R.java"
(cd "$OUT/classes"; zip -qr "$OUT/classes.jar" .)
"$BT/d8" --lib "$JAR" --min-api 26 --output "$OUT" "$OUT/classes.jar"
(cd "$OUT"; zip -q app.apk classes.dex)
"$BT/zipalign" -f 4 "$OUT/app.apk" "$OUT/aligned.apk"
if [ ! -f "$KEY" ]; then
 keytool -genkeypair -keystore "$KEY" -storepass:env KEYPASS -alias firsthello -keyalg RSA -keysize 3072 -validity 10000 -dname "CN=First Hello Plus Test"
fi
"$BT/apksigner" sign --ks "$KEY" --ks-pass env:KEYPASS --out First-Hello.apk "$OUT/aligned.apk"
"$BT/apksigner" verify --verbose First-Hello.apk
