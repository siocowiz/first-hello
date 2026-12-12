#!/usr/bin/env python3
"""Pack an unpacked APK folder, v1-sign with jarsigner, re-pack aligned, then add an APK Signature Scheme v2 block.

usage: build_apk.py SRC_DIR OUT.apk KEYSTORE STOREPASS ALIAS
"""
import hashlib, os, struct, subprocess, sys, tempfile, zipfile
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding
from cryptography.hazmat.primitives.serialization import pkcs12

src, out, ks, pw, alias = sys.argv[1:6]
ORDER_FIRST = ['AndroidManifest.xml']
STORED = {'resources.arsc'}
DT = (1980, 1, 1, 0, 0, 0)


def files_in(d):
    names = []
    for root, _, fs in os.walk(d):
        for f in fs:
            names.append(os.path.relpath(os.path.join(root, f), d).replace(os.sep, '/'))
    names.sort(key=lambda n: (n not in ORDER_FIRST, n.startswith('META-INF/'), n))
    return names


def write_zip(path, entries):
    """entries: list of (name, bytes). Stored entries are 4-byte aligned."""
    with open(path, 'wb') as fp, zipfile.ZipFile(fp, 'w') as z:
        for name, data in entries:
            zi = zipfile.ZipInfo(name, DT)
            zi.external_attr = 0o644 << 16
            if name in STORED:
                zi.compress_type = zipfile.ZIP_STORED
                off = fp.tell()
                base = off + 30 + len(name.encode())
                pad = (-(base + 6)) % 4
                zi.extra = struct.pack('<HHH', 0xD935, 2 + pad, 4) + b'\0' * pad
            else:
                zi.compress_type = zipfile.ZIP_DEFLATED
            z.writestr(zi, data, compress_type=zi.compress_type, compresslevel=9 if name not in STORED else None)


tmp = tempfile.mkdtemp()
unsigned = os.path.join(tmp, 'unsigned.apk')
names = [n for n in files_in(src) if not n.startswith('META-INF/')]
write_zip(unsigned, [(n, open(os.path.join(src, n), 'rb').read()) for n in names])

# v1 signature via jarsigner
v1 = os.path.join(tmp, 'v1.apk')
subprocess.run(['jarsigner', '-keystore', ks, '-storepass', pw, '-digestalg', 'SHA-256', '-sigalg', 'SHA256withRSA',
                '-signedjar', v1, unsigned, alias], check=True, capture_output=True)
with zipfile.ZipFile(v1) as z:
    meta = [(n, z.read(n)) for n in z.namelist() if n.startswith('META-INF/')]
aligned = os.path.join(tmp, 'aligned.apk')
write_zip(aligned, [(n, open(os.path.join(src, n), 'rb').read()) for n in names] + meta)

# ---- v2 signing ----
data = open(aligned, 'rb').read()
eocd = data.rfind(b'PK\x05\x06')
cd_size, cd_off = struct.unpack('<II', data[eocd + 12:eocd + 20])
entries_sec, cd_sec, eocd_sec = data[:cd_off], data[cd_off:eocd], bytearray(data[eocd:])


def chunk_digest(sections):
    chunks = []
    for sec in sections:
        for i in range(0, len(sec), 1 << 20):
            c = sec[i:i + (1 << 20)]
            chunks.append(hashlib.sha256(b'\xa5' + struct.pack('<I', len(c)) + c).digest())
    return hashlib.sha256(b'\x5a' + struct.pack('<I', len(chunks)) + b''.join(chunks)).digest()


key_store = open(ks, 'rb').read()
priv, cert, _ = pkcs12.load_key_and_certificates(key_store, pw.encode())
cert_der = cert.public_bytes(serialization.Encoding.DER)
pub_der = priv.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
ALGO = 0x0103  # RSASSA-PKCS1-v1_5 with SHA2-256

lp = lambda b: struct.pack('<I', len(b)) + b


def build_block(eocd_bytes):
    digest = chunk_digest([entries_sec, cd_sec, bytes(eocd_bytes)])
    digests = lp(lp(struct.pack('<I', ALGO) + lp(digest)))
    certs = lp(lp(cert_der))
    signed_data = digests + certs + lp(b'')
    sig = priv.sign(signed_data, padding.PKCS1v15(), hashes.SHA256())
    signer = lp(signed_data) + lp(lp(struct.pack('<I', ALGO) + lp(sig))) + lp(pub_der)
    v2 = lp(lp(signer))
    pair = struct.pack('<QI', 4 + len(v2), 0x7109871a) + v2
    size = len(pair) + 8 + 16
    return struct.pack('<Q', size) + pair + struct.pack('<Q', size) + b'APK Sig Block 42'


# digest is computed over EOCD with CD offset = offset of signing block (i.e. original cd_off)
block = build_block(eocd_sec)
new_eocd = bytearray(eocd_sec)
struct.pack_into('<I', new_eocd, 16, cd_off + len(block))
open(out, 'wb').write(entries_sec + block + cd_sec + bytes(new_eocd))
print('wrote', out, len(entries_sec + block + cd_sec + new_eocd), 'bytes')
