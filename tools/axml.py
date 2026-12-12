#!/usr/bin/env python3
"""Minimal reader/writer for Android binary XML (AndroidManifest.xml, compiled drawables).

Enough to inspect a file, change string or typed attribute values, and write a fresh
vector drawable. Not a general-purpose library.
"""
import struct

RES_XML, STRING_POOL, RES_MAP = 0x0003, 0x0001, 0x0180
NS_START, NS_END, EL_START, EL_END, CDATA = 0x0100, 0x0101, 0x0102, 0x0103, 0x0104
T_REF, T_STRING, T_FLOAT, T_DIMEN, T_INT_DEC, T_INT_HEX, T_BOOL, T_COLOR_ARGB8 = 0x01, 0x03, 0x04, 0x05, 0x10, 0x11, 0x12, 0x1d
NONE = 0xFFFFFFFF
ANDROID_NS = 'http://schemas.android.com/apk/res/android'
ATTR_IDS = {  # android: attribute resource ids used here
    'width': 0x01010159, 'height': 0x01010155, 'viewportWidth': 0x01010402, 'viewportHeight': 0x01010403,
    'fillColor': 0x01010404, 'pathData': 0x01010405, 'strokeColor': 0x01010406, 'strokeWidth': 0x01010407,
    'strokeLineCap': 0x0101040a, 'versionCode': 0x0101021b, 'versionName': 0x0101021c,
}


def _read_pool(b, off):
    _, hs, size, count, styles, flags, s_start, _ = struct.unpack_from('<HHIIIIII', b, off)
    utf8 = bool(flags & 0x100)
    offs = struct.unpack_from('<%dI' % count, b, off + hs)
    out = []
    for o in offs:
        p = off + s_start + o
        if utf8:
            n = b[p]; p += 2 if n & 0x80 else 1
            n = b[p];
            if n & 0x80: n = ((n & 0x7f) << 8) | b[p + 1]; p += 2
            else: p += 1
            out.append(b[p:p + n].decode('utf8'))
        else:
            n = struct.unpack_from('<H', b, p)[0]; p += 2
            if n & 0x8000: n = ((n & 0x7fff) << 16) | struct.unpack_from('<H', b, p)[0]; p += 2
            out.append(b[p:p + 2 * n].decode('utf-16le'))
    return out, utf8, size


def parse(b):
    """Returns dict with strings, resmap, utf8 and events (list of tuples)."""
    t, hs, total = struct.unpack_from('<HHI', b, 0)
    assert t == RES_XML
    off, doc = hs, {'strings': [], 'resmap': [], 'utf8': False, 'events': []}
    while off < total:
        t, hs, size = struct.unpack_from('<HHI', b, off)
        if t == STRING_POOL:
            doc['strings'], doc['utf8'], _ = _read_pool(b, off)
        elif t == RES_MAP:
            doc['resmap'] = list(struct.unpack_from('<%dI' % ((size - hs) // 4), b, off + hs))
        elif t in (NS_START, NS_END):
            line = struct.unpack_from('<I', b, off + 8)[0]
            prefix, uri = struct.unpack_from('<II', b, off + hs)
            doc['events'].append(('ns' if t == NS_START else '/ns', line, prefix, uri))
        elif t == EL_START:
            line = struct.unpack_from('<I', b, off + 8)[0]
            ns, name, a_start, a_size, a_count, id_i, cls_i, sty_i = struct.unpack_from('<IIHHHHHH', b, off + hs)
            attrs = []
            for i in range(a_count):
                p = off + hs + a_start + i * a_size
                ans, aname, raw, _vs, _z, dtype, data = struct.unpack_from('<IIIHBBI', b, p)
                attrs.append([ans, aname, raw, dtype, data])
            doc['events'].append(('el', line, ns, name, attrs, (id_i, cls_i, sty_i)))
        elif t == EL_END:
            line = struct.unpack_from('<I', b, off + 8)[0]
            ns, name = struct.unpack_from('<II', b, off + hs)
            doc['events'].append(('/el', line, ns, name))
        else:
            doc['events'].append(('raw', b[off:off + size]))
        off += size
    return doc


def _pool_bytes(strings, utf8):
    data, offs = b'', []
    for s in strings:
        offs.append(len(data))
        if utf8:
            e = s.encode('utf8')
            def ln(n): return bytes([n]) if n < 0x80 else bytes([0x80 | (n >> 8), n & 0xff])
            data += ln(len(s)) + ln(len(e)) + e + b'\0'
        else:
            e = s.encode('utf-16le'); n = len(e) // 2
            data += (struct.pack('<H', n) if n < 0x8000 else struct.pack('<HH', 0x8000 | (n >> 16), n & 0xffff)) + e + b'\0\0'
    data += b'\0' * (-len(data) % 4)
    hs = 28
    s_start = hs + 4 * len(strings)
    body = struct.pack('<%dI' % len(strings), *offs) + data
    return struct.pack('<HHIIIIII', STRING_POOL, hs, hs + len(body), len(strings), 0, 0x100 if utf8 else 0, s_start, 0) + body


def serialize(doc):
    chunks = [_pool_bytes(doc['strings'], doc['utf8'])]
    if doc['resmap']:
        chunks.append(struct.pack('<HHI', RES_MAP, 8, 8 + 4 * len(doc['resmap'])) + struct.pack('<%dI' % len(doc['resmap']), *doc['resmap']))
    for ev in doc['events']:
        k = ev[0]
        if k in ('ns', '/ns'):
            chunks.append(struct.pack('<HHIII', NS_START if k == 'ns' else NS_END, 16, 24, ev[1], NONE) + struct.pack('<II', ev[2], ev[3]))
        elif k == 'el':
            _, line, ns, name, attrs, (id_i, cls_i, sty_i) = ev
            body = struct.pack('<IIHHHHHH', ns, name, 20, 20, len(attrs), id_i, cls_i, sty_i)
            for ans, aname, raw, dtype, data in attrs:
                body += struct.pack('<IIIHBBI', ans, aname, raw, 8, 0, dtype, data)
            chunks.append(struct.pack('<HHIII', EL_START, 16, 16 + len(body), line, NONE) + body)
        elif k == '/el':
            chunks.append(struct.pack('<HHIII', EL_END, 16, 24, ev[1], NONE) + struct.pack('<II', ev[2], ev[3]))
        else:
            chunks.append(ev[1])
    body = b''.join(chunks)
    return struct.pack('<HHI', RES_XML, 8, 8 + len(body)) + body


def dump(doc):
    S = doc['strings']
    name = lambda i: S[i] if i != NONE else ''
    depth = 0
    for ev in doc['events']:
        if ev[0] == 'el':
            print('  ' * depth + '<' + name(ev[3]))
            for ans, an, raw, dt, data in ev[4]:
                v = S[raw] if raw != NONE else (f'0x{data:08x}' if dt in (T_COLOR_ARGB8, 0x1c, T_INT_HEX, T_REF) else struct.unpack('<f', struct.pack('<I', data))[0] if dt == T_FLOAT else data)
                print('  ' * depth + f'   {name(an)} = {v!r} (type 0x{dt:02x})')
            depth += 1
        elif ev[0] == '/el':
            depth -= 1


def vector(width_dp, viewport, paths):
    """Build a <vector> drawable. paths: list of dicts with pathData and fillColor (0xAARRGGBB)."""
    attr_names = ['height', 'width', 'viewportWidth', 'viewportHeight', 'fillColor', 'pathData']
    strings = attr_names + ['android', ANDROID_NS, 'vector', 'path'] + [p['pathData'] for p in paths]
    ix = {s: i for i, s in enumerate(strings)}
    A, U = ix['android'], ix[ANDROID_NS]
    dim = (int(width_dp) << 8) | 0x01  # complex dimension, unit dp
    flt = lambda f: struct.unpack('<I', struct.pack('<f', float(f)))[0]
    ev = [('ns', 1, A, U),
          ('el', 1, NONE, ix['vector'], [[U, ix['height'], NONE, T_DIMEN, dim], [U, ix['width'], NONE, T_DIMEN, dim],
                                        [U, ix['viewportWidth'], NONE, T_FLOAT, flt(viewport)], [U, ix['viewportHeight'], NONE, T_FLOAT, flt(viewport)]], (0, 0, 0))]
    for n, p in enumerate(paths):
        ev.append(('el', 2 + n, NONE, ix['path'], [[U, ix['fillColor'], NONE, T_COLOR_ARGB8, p['fillColor']],
                                                     [U, ix['pathData'], ix[p['pathData']], T_STRING, ix[p['pathData']]]], (0, 0, 0)))
        ev.append(('/el', 2 + n, NONE, ix['path']))
    ev += [('/el', 2 + len(paths), NONE, ix['vector']), ('/ns', 2 + len(paths), A, U)]
    return serialize({'strings': strings, 'resmap': [ATTR_IDS[a] for a in attr_names], 'utf8': True, 'events': ev})


if __name__ == '__main__':
    import sys
    dump(parse(open(sys.argv[1], 'rb').read()))
