// ===== Lecture des fichiers Portfolio Performance (binaire et XML) =====
// Tout se passe dans le navigateur : aucune donnée n'est envoyée.
const PP = (() => {
  const TYPES = ['BUY', 'SELL', 'IN', 'OUT', 'STRANSFER', 'CTRANSFER', 'DEPOSIT', 'REMOVAL', 'DIVIDEND', 'INTEREST', 'INTCHARGE', 'TAX', 'TAXREFUND', 'FEE', 'FEEREFUND'];
  const DAY = 864e5;
  const dayOf = (s) => Math.floor(Date.parse(s.slice(0, 10) + 'T00:00:00Z') / DAY);

  class Err extends Error { constructor(code) { super(code); this.code = code; } }

  async function inflate(bytes) {
    const ds = new DecompressionStream('deflate-raw');
    const buf = await new Response(new Blob([bytes]).stream().pipeThrough(ds)).arrayBuffer();
    return new Uint8Array(buf);
  }

  async function unzip(u8) {
    const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
    const out = [];
    let p = 0;
    while (p + 30 <= u8.length && dv.getUint32(p, true) === 0x04034b50) {
      const flags = dv.getUint16(p + 6, true), method = dv.getUint16(p + 8, true);
      let size = dv.getUint32(p + 18, true);
      const nl = dv.getUint16(p + 26, true), xl = dv.getUint16(p + 28, true);
      const name = new TextDecoder().decode(u8.subarray(p + 30, p + 30 + nl));
      const start = p + 30 + nl + xl;
      if (flags & 8) { // taille dans le descripteur : la lire dans le répertoire central
        const cd = central(u8, dv).find((e) => e.name === name);
        if (!cd) throw new Err('zip');
        size = cd.size;
      }
      const raw = u8.subarray(start, start + size);
      out.push({ name, data: method === 8 ? await inflate(raw) : method === 0 ? raw : null });
      p = start + size + (flags & 8 ? (dv.getUint32(start + size, true) === 0x08074b50 ? 16 : 12) : 0);
    }
    return out;
  }
  function central(u8, dv) {
    let e = u8.length - 22;
    while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
    if (e < 0) return [];
    let p = dv.getUint32(e + 16, true);
    const r = [];
    while (dv.getUint32(p, true) === 0x02014b50) {
      const nl = dv.getUint16(p + 28, true), xl = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true);
      r.push({ name: new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl)), size: dv.getUint32(p + 20, true) });
      p += 46 + nl + xl + cl;
    }
    return r;
  }

  // --- protobuf minimal
  function varint(b, i) {
    let r = 0, s = 0, c;
    do {
      c = b[i++];
      if (s < 49) r += (c & 127) * 2 ** s; else r += Number(BigInt(c & 127) << BigInt(s));
      s += 7;
    } while (c & 128);
    if (r >= 2 ** 63) r -= 2 ** 64; // int64 négatif
    return [r, i];
  }
  function msg(b) {
    const o = {};
    let i = 0;
    while (i < b.length) {
      let k; [k, i] = varint(b, i);
      const w = k % 8, f = Math.floor(k / 8);
      let v;
      if (w === 0) [v, i] = varint(b, i);
      else if (w === 2) { let n; [n, i] = varint(b, i); v = b.subarray(i, i + n); i += n; }
      else if (w === 1) { v = b.subarray(i, i + 8); i += 8; }
      else if (w === 5) { v = b.subarray(i, i + 4); i += 4; }
      else throw new Err('format');
      (o[f] ||= []).push(v);
    }
    return o;
  }
  const td = new TextDecoder();
  const S = (m, f) => (m[f] ? td.decode(m[f][0]) : '');
  const N = (m, f) => (m[f] ? m[f][0] : 0);
  const M = (m, f) => (m[f] || []).map(msg);
  // identifiant CoinGecko rangé par PP dans les propriétés du titre (clé COINGECKOCOINID)
  const cgId = (m) => { for (const raw of m[19] || []) { const x = /COINGECKOCOINID[\s\S]{2,4}?([a-z0-9][a-z0-9-]{1,60})/.exec(new TextDecoder('latin1').decode(raw)); if (x) return x[1]; } return ''; };
  // Noms d'attributs dans les langues de PP (messages*.properties) et variantes courantes
  const RX = {
    ter: /\b(ter|tho|ogc|ocf)\b|expense ratio|ongoing charge|frais courants|frais de gestion annuels|gesamtkosten|laufende kosten|kostenquote|spese correnti|indicatore sintetico|ratio de gastos|gastos corrientes|despesa total|despesas|kostenratio|lopende kosten|udgiftsforhold|kokonaiskulu|wska[zź]nik wydatk|n[aá]kladovos|harcama oran|chi ph[ií]|费率|費用|расход/i,
    vendor: /vendor|issuer|provider|fund manager|gestionnaire|[ée]metteur|soci[ée]t[ée] de gestion|anbieter|emittent|fondsgesellschaft|kapitalverwaltung|proveedor|gestora|prove[iï]dor|fornecedor|venditore|leverancier|s[æa]lger|v[äa]litt[äa]j[äa]|sprzedawca|poskytovatel|predajca|sat[ıi]c[ıi]|nh[aà] cung|管理公司|供應商|вендор/i,
    fee: /frais|fee|geb[uü]hr|kosten|provision|cost[oi]?|custo|charge|commiss|comisi|comiss|despes|gastos|spese|taxa|tarif|poplat|gebyr|palkkio|kulu|op[lł]at|[uü]cret|ph[ií]|费|費|плата|комисс|расход/i,
  };
  const conv = (c) => (/PercentConverter$/.test(c || '') ? 'pct' : /PercentPlainConverter$/.test(c || '') ? 'plain' : /StringConverter$/.test(c || '') ? 'str' : null);
  function attrTypes(atypes) {
    const sec = (a) => /Security$/.test(a.target || ''), num = (a) => conv(a.conv) === 'pct' || conv(a.conv) === 'plain';
    const mk = (a) => ({ id: a.id, name: a.name || a.id, plain: conv(a.conv) === 'plain', str: conv(a.conv) === 'str' });
    const has = (id) => atypes.some((a) => a.id === id);
    const ter = [...(has('ter') ? [] : [{ id: 'ter', name: 'TER', plain: false }]), ...atypes.filter((a) => sec(a) && num(a) && (a.id === 'ter' || RX.ter.test(a.name || ''))).sort((a, b) => (b.id === 'ter') - (a.id === 'ter')).map(mk)];
    const vendor = [...(has('vendor') ? [] : [{ id: 'vendor', name: 'Vendor', str: true }]), ...atypes.filter((a) => sec(a) && conv(a.conv) === 'str' && (a.id === 'vendor' || RX.vendor.test(a.name || ''))).sort((a, b) => (b.id === 'vendor') - (a.id === 'vendor')).map(mk)];
    const isFee = (a) => num(a) && RX.fee.test(a.name || '');
    const fee = atypes.filter((a) => /Portfolio$/.test(a.target || '') && isFee(a)).map(mk);
    const feeElsewhere = atypes.filter((a) => /Account$/.test(a.target || '') && isFee(a)).map(mk);
    return { ter, vendor, fee, feeElsewhere };
  }
  const anyVal = (b) => { const v = msg(b); if (v[2]) return td.decode(v[2][0]); if (v[5]) return new DataView(v[5][0].buffer, v[5][0].byteOffset, 8).getFloat64(0, true); if (v[4]) return v[4][0]; if (v[3]) return v[3][0]; if (v[6]) return !!v[6][0]; return null; };
  const attrs = (m, f = 17) => Object.fromEntries(M(m, f).filter((k) => k[1] && k[2]).map((k) => [S(k, 1), anyVal(k[2][0])]));

  function fromProto(b) {
    const c = msg(b);
    const secs = M(c, 2).map((m) => {
      const lt = m[16] ? msg(m[16][0]) : null;
      return {
        id: S(m, 1), name: S(m, 3), cur: S(m, 4), isin: S(m, 7), tick: S(m, 8), feed: S(m, 11), cg: cgId(m), retired: !!N(m, 20), attrs: attrs(m),
        prices: M(m, 13).map((p) => [N(p, 1), N(p, 2) / 1e8]),
        latest: lt && N(lt, 2) > 0 ? [N(lt, 1), N(lt, 2) / 1e8] : null,
      };
    });
    const accs = M(c, 3).map((m) => ({ id: S(m, 1), name: S(m, 2), cur: S(m, 3), retired: !!N(m, 5) }));
    const pfs = M(c, 4).map((m) => ({ id: S(m, 1), name: S(m, 2), retired: !!N(m, 4), ref: S(m, 5), attrs: attrs(m, 6) }));
    const st = c[11] ? msg(c[11][0]) : {};
    const atypes = M(st, 2).map((m) => ({ id: S(m, 1), name: S(m, 2), target: S(m, 5), conv: S(m, 7) }));
    const filters = M(st, 3).filter((m) => S(m, 1) === 'client-filter-definitions').map((m) => ({ id: S(m, 2), name: S(m, 3), data: S(m, 4) }));
    const tx = M(c, 5).map((m) => {
      const t = m[9] ? msg(m[9][0]) : {};
      return {
        type: TYPES[N(m, 2)], acc: S(m, 3), pf: S(m, 4), oacc: S(m, 5), opf: S(m, 6),
        day: Math.floor(N(t, 1) / 86400), cur: S(m, 10), amt: N(m, 11) / 100, sh: N(m, 12) / 1e8, sec: S(m, 14),
        units: M(m, 15).map((u) => ({ type: ['GROSS', 'TAX', 'FEE'][N(u, 1)], amt: N(u, 2) / 100, cur: S(u, 3), famt: N(u, 4) / 100, fcur: S(u, 5) })),
      };
    });
    const taxos = M(c, 8).map((m) => ({
      id: S(m, 1), name: S(m, 2),
      cls: M(m, 5).map((x) => ({ id: S(x, 1), parent: S(x, 2), name: S(x, 3), color: S(x, 5), weight: N(x, 6), rank: N(x, 7), asg: M(x, 9).map((a) => ({ v: S(a, 1), w: N(a, 2) })) })),
    }));
    return { version: N(c, 1), base: S(c, 12) || 'EUR', secs, accs, pfs, tx, taxos, atypes, filters };
  }

  // --- XML (XStream, références par chemin relatif ou par id)
  function fromXml(text) {
    const doc = new DOMParser().parseFromString(text, 'application/xml');
    if (doc.getElementsByTagName('parsererror').length) throw new Err('format');
    const root = doc.documentElement;
    if (root.tagName !== 'client') throw new Err('format');
    const kids = (e, tag) => { const r = []; for (let n = e && e.firstChild; n; n = n.nextSibling) if (n.nodeType === 1 && (!tag || n.tagName === tag)) r.push(n); return r; };
    const ids = new Map();
    (function walk(e) { const id = e.getAttribute && e.getAttribute('id'); if (id) ids.set(id, e); kids(e).forEach(walk); })(root);
    const res = (e) => {
      if (!e) return null;
      const ref = e.getAttribute('reference');
      if (!ref) return e;
      if (/^\d+$/.test(ref)) return ids.get(ref) || null;
      let cur = e;
      for (const seg of ref.split('/')) {
        if (!cur) return null;
        if (seg === '..') { cur = cur.parentNode; continue; }
        const m = /^([^\[]+)(?:\[(\d+)\])?$/.exec(seg);
        cur = kids(cur, m[1])[(m[2] ? +m[2] : 1) - 1];
      }
      return cur;
    };
    const one = (e, tag) => res(kids(e, tag)[0]);
    const txt = (e, tag) => { const k = res(kids(e, tag)[0]); return k ? k.textContent : ''; };
    const version = +txt(root, 'version');
    if (version < 1) throw new Err('old');
    const SH = version > 48 ? 1e8 : version > 25 ? 1e6 : 1e5, QU = version > 48 ? 1e8 : version > 29 ? 1e4 : 1e2; // échelles des anciennes versions
    const uid = (e) => (e ? txt(e, 'uuid') || txt(e, 'id') : '');
    const secs = [], accs = [], pfs = [], tx = [];
    for (const e of kids(one(root, 'securities'), 'security').map(res)) {
      const lt = one(e, 'latest');
      secs.push({
        id: uid(e), name: txt(e, 'name'), cur: txt(e, 'currencyCode'), isin: txt(e, 'isin'), tick: txt(e, 'tickerSymbol'), feed: txt(e, 'feed'), cg: (() => { for (const p of kids(one(e, 'properties'), 'property')) { const nm = p.getAttribute('name') || txt(p, 'name'); if (nm === 'COINGECKOCOINID') return (p.getAttribute('name') ? p.textContent : txt(p, 'value')).trim(); } return ''; })(), retired: txt(e, 'isRetired') === 'true',
        attrs: xattrs(e),
        prices: kids(one(e, 'prices'), 'price').map((p) => [dayOf(p.getAttribute('t')), +p.getAttribute('v') / QU]),
        latest: lt && lt.getAttribute('t') ? [dayOf(lt.getAttribute('t')), +lt.getAttribute('v') / QU] : null,
      });
    }
    function xattrs(e) { return Object.fromEntries(kids(one(one(e, 'attributes'), 'map'), 'entry').map((en) => { const k = kids(en); if (k.length < 2) return null; const v = res(k[1]); return [k[0].textContent, /double|long|int/.test(v.tagName) ? +v.textContent : v.textContent]; }).filter(Boolean)); }
    const units = (e) => kids(one(e, 'units'), 'unit').map((u) => {
      const a = kids(u, 'amount')[0], f = kids(u, 'forex')[0];
      return { type: { GROSS_VALUE: 'GROSS', TAX: 'TAX', FEE: 'FEE' }[u.getAttribute('type')], amt: +a.getAttribute('amount') / 100, cur: a.getAttribute('currency'), famt: f ? +f.getAttribute('amount') / 100 : 0, fcur: f ? f.getAttribute('currency') : '' };
    });
    const base = (e) => ({ day: dayOf(txt(e, 'date')), cur: txt(e, 'currencyCode'), amt: +txt(e, 'amount') / 100, sh: +(txt(e, 'shares') || 0) / SH, sec: uid(one(e, 'security')), units: units(e) });
    const AT = { DEPOSIT: 'DEPOSIT', REMOVAL: 'REMOVAL', INTEREST: 'INTEREST', INTEREST_CHARGE: 'INTCHARGE', DIVIDENDS: 'DIVIDEND', FEES: 'FEE', FEES_REFUND: 'FEEREFUND', TAXES: 'TAX', TAX_REFUND: 'TAXREFUND' };
    const seenAcc = new Set();
    for (const a of kids(one(root, 'accounts'), 'account').map(res)) {
      if (seenAcc.has(a)) continue; seenAcc.add(a);
      accs.push({ id: uid(a), name: txt(a, 'name'), cur: txt(a, 'currencyCode'), retired: txt(a, 'isRetired') === 'true' });
      for (const t of kids(one(a, 'transactions')).map(res)) {
        const ty = txt(t, 'type');
        if (AT[ty]) tx.push({ type: AT[ty], acc: uid(a), pf: '', oacc: '', opf: '', ...base(t) });
        else if (ty === 'TRANSFER_OUT') {
          const x = one(t, 'crossEntry');
          tx.push({ type: 'CTRANSFER', acc: uid(a), pf: '', oacc: uid(x && one(x, 'accountTo')), opf: '', ...base(t) });
        }
      }
    }
    for (const p of kids(one(root, 'portfolios'), 'portfolio').map(res)) {
      pfs.push({ id: uid(p), name: txt(p, 'name'), retired: txt(p, 'isRetired') === 'true', ref: uid(one(p, 'referenceAccount')), attrs: xattrs(p) });
      for (const t of kids(one(p, 'transactions')).map(res)) {
        const ty = txt(t, 'type'), x = one(t, 'crossEntry');
        if (ty === 'BUY' || ty === 'SELL') tx.push({ type: ty, pf: uid(p), acc: uid(x && one(x, 'account')), oacc: '', opf: '', ...base(t) });
        else if (ty === 'DELIVERY_INBOUND' || ty === 'DELIVERY_OUTBOUND') tx.push({ type: ty === 'DELIVERY_INBOUND' ? 'IN' : 'OUT', pf: uid(p), acc: '', oacc: '', opf: '', ...base(t) });
        else if (ty === 'TRANSFER_OUT') tx.push({ type: 'STRANSFER', pf: uid(p), opf: uid(x && one(x, 'portfolioTo')), acc: '', oacc: '', ...base(t) });
      }
    }
    const taxos = kids(one(root, 'taxonomies'), 'taxonomy').map(res).map((t) => {
      const cls = [];
      (function walk(e, parent) {
        cls.push({ id: txt(e, 'id'), parent, name: txt(e, 'name'), color: txt(e, 'color'), weight: +txt(e, 'weight') || 0, rank: +txt(e, 'rank') || 0,
          asg: kids(one(e, 'assignments'), 'assignment').map(res).map((a) => ({ v: uid(one(a, 'investmentVehicle')), w: +txt(a, 'weight') })) });
        kids(one(e, 'children'), 'classification').map(res).forEach((k) => walk(k, txt(e, 'id')));
      })(one(t, 'root'), '');
      return { id: txt(t, 'id'), name: txt(t, 'name'), cls };
    });
    const atypes = kids(one(one(root, 'settings'), 'attributeTypes'), 'attribute-type').map(res).map((a) => ({ id: txt(a, 'id'), name: txt(a, 'name'), target: txt(a, 'target'), conv: txt(a, 'converterClass') }));
    const filters = [];
    for (const en of kids(one(one(root, 'settings'), 'configurationSets'), 'entry')) { const k = kids(en); if (k.length < 2 || k[0].textContent !== 'client-filter-definitions') continue; for (const c of kids(one(res(k[1]), 'configurations'), 'config').map(res)) filters.push({ id: txt(c, 'uuid'), name: txt(c, 'name'), data: txt(c, 'data') }); }
    return { version, base: txt(root, 'baseCurrency') || 'EUR', secs, accs, pfs, tx, taxos, atypes, filters };
  }

  async function read(buf) {
    let u8 = new Uint8Array(buf);
    const head = (b, n) => td.decode(b.subarray(0, n));
    if (head(u8, 9) === 'PORTFOLIO') throw new Err('encrypted');
    if (head(u8, 2) === 'PK') {
      const files = await unzip(u8);
      const f = files.find((x) => x.name === 'data.portfolio') || files.find((x) => /\.xml$/.test(x.name)) || files[0];
      if (!f || !f.data) throw new Err('zip');
      u8 = f.data;
    }
    if (head(u8, 6) === 'PPPBV1') return fromProto(u8.subarray(6));
    const t = td.decode(u8).replace(/^\uFEFF/, '');
    if (/^\s*</.test(t)) return fromXml(t);
    throw new Err('format');
  }
  return { read, DAY, attrTypes };
})();

// ===== Moteur de calcul =====
const Engine = (() => {
  const DAY = 864e5;
  const iso = (d) => new Date(d * DAY).toISOString().slice(0, 10);
  const wd = (d) => (d + 4) % 7; // 0 = dimanche ; vendredi = 5
  const isWeekday = (d) => wd(d) > 0 && wd(d) < 6;
  // Taux de dépôt BCE, date d'effet (bce.europa.eu)
  const BCE = [['2009-04-08', .25], ['2011-04-13', .5], ['2011-07-13', .75], ['2011-11-09', .5], ['2011-12-14', .25], ['2012-07-11', 0], ['2014-06-11', -.1], ['2014-09-10', -.2], ['2015-12-09', -.3], ['2016-03-16', -.4], ['2019-09-18', -.5], ['2022-07-27', 0], ['2022-09-14', .75], ['2022-11-02', 1.5], ['2022-12-21', 2], ['2023-02-08', 2.5], ['2023-03-22', 3], ['2023-05-10', 3.25], ['2023-06-21', 3.5], ['2023-08-02', 3.75], ['2023-09-20', 4], ['2024-06-12', 3.75], ['2024-09-18', 3.5], ['2024-10-23', 3.25], ['2024-12-18', 3], ['2025-02-05', 2.75], ['2025-03-12', 2.5], ['2025-04-23', 2.25], ['2025-06-11', 2], ['2026-06-17', 2.25], ['2026-09-16', 2.5]];
  const rfFn = (mode, fixed) => (d) => {
    if (mode === 'fixe') return fixed / 100;
    const s = iso(d); let r = BCE[0][1];
    for (const [x, v] of BCE) if (x <= s) r = v;
    return r / 100;
  };

  // Série de cours journalière remplie vers l'avant, avec les prix des transactions avant le premier cours
  function priceSeries(sec, tx, d0, d1) {
    let pts = sec.prices.filter((p) => p[1] > 0).sort((a, b) => a[0] - b[0]);
    if (sec.latest && (!pts.length || sec.latest[0] > pts[pts.length - 1][0])) pts.push(sec.latest);
    const clean = [];
    for (let i = 0; i < pts.length; i++) { // valeur isolée aberrante
      const a = clean[clean.length - 1], b = pts[i], c = pts[i + 1];
      if (a && c && Math.abs(b[1] / a[1] - 1) > .25 && Math.abs(c[1] / a[1] - 1) < .1) continue;
      clean.push(b);
    }
    pts = clean;
    for (let i = 1; i < pts.length; i++) { // saut durable : division d'actions non ajustée ?
      const r = pts[i][1] / pts[i - 1][1];
      if (pts[i][0] - pts[i - 1][0] <= 7 && (r > 1.6 || r < 0.6)) (sec.jumps ||= []).push([pts[i][0], r]);
    }
    const first = pts.length ? pts[0][0] : Infinity;
    const early = tx.filter((t) => t.sec === sec.id && (t.type === 'BUY' || t.type === 'SELL') && t.sh > 0 && t.day < first).map((t) => [t.day, t.amt / t.sh]);
    const all = [...early, ...pts].sort((a, b) => a[0] - b[0]);
    const n = d1 - d0 + 1, out = new Float64Array(n).fill(NaN);
    let j = 0, last = NaN;
    for (let i = 0; i < n; i++) {
      const d = d0 + i;
      while (j < all.length && all[j][0] <= d) { last = all[j][1]; j++; }
      if (j < all.length && all[j][0] < first && j > 0) { // interpolation avant le premier cours
        const [da, va] = all[j - 1], [db, vb] = all[j];
        last = va + (vb - va) * (d - da) / (db - da);
      }
      out[i] = last;
    }
    return { px: out, first: all.length ? all[0][0] : Infinity, firstQuote: first, lastQuote: pts.length ? pts[pts.length - 1][0] : -Infinity };
  }

  // Taux de change approximatifs tirés des transactions (base par devise étrangère)
  function fxSeries(data, cur, d0, d1) {
    const pts = [];
    for (const t of data.tx) for (const u of t.units) if (u.fcur === cur && u.famt > 0 && u.cur === data.base) pts.push([t.day, u.amt / u.famt]);
    pts.sort((a, b) => a[0] - b[0]);
    if (!pts.length) return null;
    const out = new Float64Array(d1 - d0 + 1);
    let j = 0, last = pts[0][1];
    for (let i = 0; i < out.length; i++) { while (j < pts.length && pts[j][0] <= d0 + i) last = pts[j++][1]; out[i] = last; }
    return out;
  }

  function xirr(cf) {
    const t0 = cf[0][0];
    const f = (r) => cf.reduce((a, [t, v]) => a + v / (1 + r) ** ((t - t0) / 365), 0);
    let lo = -0.99, hi = 20;
    if (f(lo) * f(hi) > 0) return null;
    for (let i = 0; i < 200; i++) { const m = (lo + hi) / 2; if (f(m) < 0) lo = m; else hi = m; }
    return (lo + hi) / 2;
  }
  const mean = (z) => z.reduce((a, b) => a + b, 0) / z.length;
  const sd = (z) => { const m = mean(z); return Math.sqrt(z.reduce((a, b) => a + (b - m) ** 2, 0) / (z.length - 1)); };

  // opts : {benchId, outAsFee, include:Set d'enveloppes, rfMode, rfFixed, end}
  function analyse(data, opts) {
    const tx = [...data.tx].sort((a, b) => a.day - b.day);
    if (!tx.length) throw new Error('empty');
    const warn = [];
    const pfById = new Map(data.pfs.map((p) => [p.id, p]));
    const accById = new Map(data.accs.map((a) => [a.id, a]));
    const secById = new Map(data.secs.map((s) => [s.id, s]));
    // Unités comme les filtres par défaut de PP : compte de titres + compte de référence ; un compte de dépôt non rattaché forme une unité seule
    const units = [], refd = new Set();
    for (const p of data.pfs) { const it = ['p' + p.id]; let nm = p.name; if (p.ref && accById.has(p.ref)) { it.push('a' + p.ref); refd.add(p.ref); nm += ' + ' + accById.get(p.ref).name; } units.push({ key: 'u:' + p.id, name: nm, items: it, cash: false, pfs: [p.id] }); }
    for (const a of data.accs) if (!refd.has(a.id)) units.push({ key: 'u:' + a.id, name: a.name, items: ['a' + a.id], cash: true, pfs: [] });
    // Comptes groupés définis dans PP (« uuid » ou « uuid:poids »)
    const groups = (data.filters || []).map((g) => { const items = [], w = {}; for (const tk of (g.data || '').split(',')) { const [id, wt] = tk.split(':'); const k = pfById.has(id) ? 'p' + id : accById.has(id) ? 'a' + id : null; if (!k) continue; items.push(k); w[k] = wt ? +wt / 10000 : 1; } return { key: 'g:' + g.id, name: g.name, items, w }; }).filter((g) => g.items.length);
    const used = new Set(tx.flatMap((t) => [t.pf && 'p' + t.pf, t.acc && 'a' + t.acc, t.opf && 'p' + t.opf, t.oacc && 'a' + t.oacc]).filter(Boolean));
    const live = units.filter((u) => u.items.some((k) => used.has(k)));
    const include = opts.include || new Set(live.filter((u) => !u.cash).map((u) => u.key));
    const sel = new Set(live.filter((u) => include.has(u.key)).flatMap((u) => u.items));
    const unitOf = (k) => live.find((u) => u.items.includes(k));
    const eP = (id) => 'p' + id, eA = (id) => 'a' + id;

    const d0 = tx[0].day;
    let dEnd = opts.end;
    if (!dEnd) {
      const lastTx = tx[tx.length - 1].day;
      const lq = data.secs.map((s) => Math.max(s.prices.length ? Math.max(...s.prices.map((p) => p[0])) : -1, s.latest ? s.latest[0] : -1));
      dEnd = Math.max(lastTx, ...lq.filter((x) => x > 0));
      const today = Math.floor(Date.now() / DAY);
      dEnd = Math.min(dEnd, today);
    }
    const n = dEnd - d0 + 1;
    if (n < 2) throw new Error('short');

    // Prix en devise de base
    const PX = new Map();
    const fxCache = new Map();
    const conv = (cur) => {
      if (!cur || cur === data.base) return null;
      if (!fxCache.has(cur)) { const f = fxSeries(data, cur, d0, dEnd); fxCache.set(cur, f); if (!f) warn.push(['nofx', cur]); else warn.push(['fx', cur]); }
      return fxCache.get(cur);
    };
    const pxOf = (id) => {
      if (!PX.has(id)) {
        const s = secById.get(id), ps = priceSeries(s, tx, d0, dEnd), f = conv(s.cur);
        if (f) for (let i = 0; i < n; i++) ps.px[i] *= f[i];
        if (s.cur && s.cur !== data.base && !f) ps.px.fill(NaN);
        PX.set(id, ps);
        for (const [d, r] of s.jumps || []) if (d > d0 && d <= dEnd) warn.push(['jump', s.name, d, r]);
      }
      return PX.get(id).px;
    };
    const accFx = (id) => conv(accById.get(id)?.cur);

    // Mouvements par jour, par compte (de titres « p… », de dépôt « a… ») ; les flux internes s'annulent dans les sommes
    const keys = [...new Set([...live.flatMap((u) => u.items), ...used])];
    const H = new Map(keys.filter((k) => k[0] === 'p').map((k) => [k, new Map()]));
    const C = new Map(keys.filter((k) => k[0] === 'a').map((k) => [k, 0]));
    const C2 = new Map(); // espèces par compte (devise du compte)
    const flowE = new Map(keys.map((k) => [k, new Float64Array(n)]));
    const VE = new Map(keys.map((k) => [k, new Float64Array(n)]));
    const cost = new Map(), gainSec = new Map(), pos = new Map();
    const addG = (s, v) => s && gainSec.set(s, (gainSec.get(s) || 0) + v);
    const cashAdd = (acc, v, i) => { if (!acc) return 0; const k = eA(acc); const f = accFx(acc); const vb = f ? v * f[i] : v; C.set(k, C.get(k) + vb); C2.set(acc, (C2.get(acc) || 0) + v); return vb; };
    const toBase = (acc, v, i) => { const f = accFx(acc); return f ? v * f[i] : v; };
    // Séries par titre (sélection) pour le risque par classification : valeur et flux, dividendes sortis du titre vers le compte
    const secV = new Map(), secF = new Map(), accDiv = new Map();
    const arr = (m, k) => m.get(k) || m.set(k, new Float64Array(n)).get(k);
    const sF = (pf, sec, v, i) => { if (sel.has(eP(pf))) arr(secF, sec)[i] += v; };
    const shAdd = (pf, sec, q) => { const k = eP(pf), m = H.get(k); m.set(sec, (m.get(sec) || 0) + q); const pk = pf + '|' + sec; pos.set(pk, (pos.get(pk) || 0) + q); return k; };
    let ti = 0;
    for (let i = 0; i < n; i++) {
      const d = d0 + i;
      while (ti < tx.length && tx[ti].day === d) {
        const t = tx[ti++], y = t.type;
        const ka = t.acc && eA(t.acc), kp = t.pf && eP(t.pf);
        const inSel = t.pf ? sel.has(kp) : !!t.acc && sel.has(ka), g = (s, v) => { if (inSel) addG(s, v); };
        const amt = t.acc ? toBase(t.acc, t.amt, i) : (t.cur && t.cur !== data.base && conv(t.cur) ? t.amt * conv(t.cur)[i] : t.amt);
        const pk = t.pf + '|' + t.sec;
        if (y === 'BUY') {
          cashAdd(t.acc, -t.amt, i); shAdd(t.pf, t.sec, t.sh); cost.set(pk, (cost.get(pk) || 0) + amt); g(t.sec, -amt); sF(t.pf, t.sec, amt, i);
          flowE.get(kp)[i] += amt; flowE.get(ka)[i] -= amt;
        } else if (y === 'SELL') {
          const q = pos.get(pk) || 0; cost.set(pk, q > 0 ? (cost.get(pk) || 0) * (1 - t.sh / q) : 0);
          cashAdd(t.acc, t.amt, i); shAdd(t.pf, t.sec, -t.sh); g(t.sec, amt); sF(t.pf, t.sec, -amt, i);
          flowE.get(kp)[i] -= amt; flowE.get(ka)[i] += amt;
        } else if (y === 'IN') {
          shAdd(t.pf, t.sec, t.sh); cost.set(pk, (cost.get(pk) || 0) + amt); flowE.get(kp)[i] += amt; g(t.sec, -amt); sF(t.pf, t.sec, amt, i);
        } else if (y === 'OUT') {
          const q = pos.get(pk) || 0; cost.set(pk, q > 0 ? (cost.get(pk) || 0) * (1 - t.sh / q) : 0);
          shAdd(t.pf, t.sec, -t.sh);
          if (!opts.outAsFee) { flowE.get(kp)[i] -= amt; g(t.sec, amt); sF(t.pf, t.sec, -amt, i); }
        } else if (y === 'STRANSFER') {
          const q = pos.get(pk) || 0, c = q > 0 ? (cost.get(pk) || 0) * t.sh / q : 0;
          cost.set(pk, (cost.get(pk) || 0) - c); const pk2 = t.opf + '|' + t.sec; cost.set(pk2, (cost.get(pk2) || 0) + c);
          shAdd(t.pf, t.sec, -t.sh); const k2 = shAdd(t.opf, t.sec, t.sh);
          { const v = t.sh * pxOf(t.sec)[i] || amt; flowE.get(kp)[i] -= v; flowE.get(k2)[i] += v; sF(t.pf, t.sec, -v, i); sF(t.opf, t.sec, v, i); }
        } else if (y === 'CTRANSFER') {
          const v1 = cashAdd(t.acc, -t.amt, i); const f2 = t.oacc ? t.units.find((u) => u.type === 'GROSS') : null;
          const amt2 = t.oacc && accById.get(t.oacc)?.cur !== accById.get(t.acc)?.cur && f2 && f2.famt ? f2.famt : t.amt;
          const v2 = t.oacc ? cashAdd(t.oacc, amt2, i) : 0;
          const k2 = t.oacc && eA(t.oacc);
          flowE.get(ka)[i] += v1; if (k2) flowE.get(k2)[i] += v2;
        } else if (y === 'DEPOSIT') { flowE.get(ka)[i] += cashAdd(t.acc, t.amt, i); }
        else if (y === 'REMOVAL') { flowE.get(ka)[i] += cashAdd(t.acc, -t.amt, i); }
        else if (y === 'DIVIDEND' || y === 'INTEREST' || y === 'TAXREFUND' || y === 'FEEREFUND') { cashAdd(t.acc, t.amt, i); g(t.sec, amt); if (y === 'DIVIDEND' && t.sec && t.acc && sel.has(ka)) { arr(secF, t.sec)[i] -= amt; arr(accDiv, t.acc)[i] += amt; } }
        else if (y === 'TAX' || y === 'FEE' || y === 'INTCHARGE') { cashAdd(t.acc, -t.amt, i); g(t.sec, -amt); }
      }
      for (const k of keys) {
        let v = C.get(k) || 0;
        if (H.has(k)) for (const [s, q] of H.get(k)) if (Math.abs(q) > 1e-9) { const p = pxOf(s)[i]; if (p === p) v += q * p; }
        VE.get(k)[i] = v;
      }
      for (const k of sel) if (k[0] === 'p') for (const [s, q] of H.get(k)) if (Math.abs(q) > 1e-9) { const px = pxOf(s)[i]; if (px === px) arr(secV, s)[i] += q * px; }
    }

    // Agrégats : sélection, ensemble du portefeuille, chaque unité, chaque compte groupé
    const series = new Map();
    const agg = (name, ks, w = {}) => {
      const V = new Float64Array(n), F = new Float64Array(n);
      for (const k of ks) { const v = VE.get(k), f = flowE.get(k), x = w[k] ?? 1; if (!v) continue; for (let i = 0; i < n; i++) { V[i] += x * v[i]; F[i] += x * f[i]; } }
      series.set(name, { V, F });
    };
    agg('__total', [...sel]);
    agg('__all', keys);
    for (const u of live) agg(u.key, u.items);
    for (const gr of groups) agg(gr.key, gr.items, gr.w);
    // Classifications de premier niveau de chaque taxonomie : titres de la sélection, au prorata des poids
    const classSeries = {};
    for (const tx2 of data.taxos) {
      const byId = new Map(tx2.cls.map((c) => [c.id, c])), root = tx2.cls.find((c) => !c.parent || !byId.has(c.parent)); if (!root) continue;
      const top = tx2.cls.filter((c) => c.parent === root.id).sort((a, b) => a.rank - b.rank), topOf = (c) => { while (c && c.parent !== root.id) c = byId.get(c.parent); return c; };
      const acc = new Map(top.map((c) => [c.id, { V: new Float64Array(n), F: new Float64Array(n) }]));
      for (const c of tx2.cls) { const tc = topOf(c); if (!tc) continue; const A = acc.get(tc.id);
        for (const g of c.asg) { const w = g.w / 10000; let v = secV.get(g.v), f = secF.get(g.v);
          // les comptes de dépôt sont laissés de côté : un solde proche de zéro traversé par de gros flux rend le rendement instable
          if (!v) continue; for (let i = 0; i < n; i++) { A.V[i] += w * v[i]; if (f) A.F[i] += w * f[i]; } } }
      classSeries[tx2.id] = [];
      for (const c of top) { const A = acc.get(c.id); if (!A.V.some((x) => Math.abs(x) > 0.5)) continue; const key = 'x:' + c.id; series.set(key, A); classSeries[tx2.id].push({ key, name: c.name, color: c.color }); }
    }

    // Référence
    const bench = opts.benchId && secById.has(opts.benchId) ? pxOf(opts.benchId) : null;
    if (opts.benchId && bench) { const ps = PX.get(opts.benchId); if (ps.firstQuote > d0 + 7) warn.push(['benchlate', iso(ps.firstQuote)]); }
    if (opts.benchId && bench) { const bs = secById.get(opts.benchId), lq = bs.prices.length ? bs.prices[bs.prices.length - 1][0] : 0; if (lq && dEnd - lq > 10) warn.push(['benchstale', iso(lq)]); }
    const rf = rfFn(opts.rfMode, opts.rfFixed);

    // Attributs : repérés par leur identifiant intégré à PP, ou par leur nom dans l'une des langues de PP
    const AT = PP.attrTypes(data.atypes || []);
    const pick = (attrs, types) => { for (const ty of types) { const v = (attrs || {})[ty.id]; if (typeof v === 'number' && isFinite(v)) return ty.plain ? v / 100 : v; if (typeof v === 'string' && v.trim() && ty.str) return v.trim(); } return null; };
    const envFee = (e) => { const v = e.pfs.map((id) => pick(pfById.get(id).attrs, AT.fee)).filter((x) => typeof x === 'number'); return v.length ? Math.max(...v) : null; };
    const result = { base: data.base, d0, dEnd, start: {}, warn, envs: live.map((e) => ({ key: e.key, name: e.name, cash: e.cash, included: include.has(e.key), fee: envFee(e), pfs: e.pfs || [] })), groups: groups.map((x) => ({ key: x.key, name: x.name })), stats: {}, daily: {}, monthly: {}, years: [], drawdowns: {}, rolling: {} };
    result.classSeries = classSeries; if (opts.debugSeries) result._series = series;
    const periods = (s) => {
      const out = [['all', s]];
      const y1 = dEnd - 365, y3 = dEnd - 3 * 365, y5 = dEnd - 5 * 365;
      const ytd = Math.floor(Date.UTC(new Date(dEnd * DAY).getUTCFullYear() - 1, 11, 31) / DAY);
      if (ytd > s) out.push(['ytd', ytd]);
      if (y1 > s) out.push(['1y', y1]);
      if (y3 > s) out.push(['3y', y3]);
      if (y5 > s) out.push(['5y', y5]);
      if (opts.from != null && opts.from - 1 > s && opts.from < dEnd) out.push(['custom', opts.from - 1]);
      return out;
    };
    for (const [name, { V, F }] of series) {
      let s = 0; while (s < n && !F[s] && Math.abs(V[s]) < 0.005) s++;
      if (s >= n - 1) continue;
      const tw = new Float64Array(n).fill(1), bi = new Float64Array(n).fill(1), bv = new Float64Array(n), inv = new Float64Array(n);
      let t = 1, prev = s > 0 ? V[s - 1] : 0, u = 0, cum = 0, pend = 0;
      let b0 = NaN; if (bench) for (let i = Math.max(0, s - 1); i < n; i++) if (bench[i] === bench[i]) { b0 = bench[i]; break; }
      for (let i = s; i < n; i++) {
        const f = F[i]; cum += f; inv[i] = cum;
        const den = prev + Math.max(f, 0);
        t *= den > 0 ? (V[i] + Math.max(-f, 0)) / den : 1; prev = V[i]; tw[i] = t;
        if (bench && bench[i] === bench[i]) { u += (f + pend) / bench[i]; pend = 0; bv[i] = u * bench[i]; bi[i] = bench[i] / b0; } else { pend += f; bv[i] = NaN; bi[i] = NaN; }
      }
      result.start[name] = s;
      const daily = [];
      for (let i = Math.max(0, s - 1); i < n; i++) if (isWeekday(d0 + i) || i === s - 1 || i === n - 1) daily.push({ d: d0 + i, v: V[i], inv: inv[i], bv: bv[i], tw: i < s ? 1 : tw[i], bi: i < s ? 1 : bi[i] });
      result.daily[name] = daily;
      const stats = {};
      for (const [p, sd0] of periods(d0 + s - 1)) {
        const a = Math.max(sd0 - d0, s - 1), full = a < s; // indice du jour de départ
        const sv = full ? 0 : V[a], fl = [];
        for (let i = a + 1; i < n; i++) if (F[i]) fl.push([d0 + i, F[i]]);
        const tot = fl.reduce((x, y) => x + y[1], 0), days = dEnd - (d0 + a);
        const tw0 = a >= s ? tw[a] : 1, bi0 = a >= s ? bi[a] : 1;
        const twr = tw[n - 1] / tw0 - 1, btwr = bench ? bi[n - 1] / bi0 - 1 : null;
        const cf = [...(sv ? [[d0 + a, sv]] : []), ...fl];
        let bEnd = null;
        // benchmark : mêmes flux aux mêmes dates ; un flux tombant avant le premier cours du benchmark est investi au premier cours disponible
        if (bench) { const bpx = (i) => { for (let j = Math.max(0, i); j < n; j++) if (bench[j] === bench[j] && bench[j] > 0) return bench[j]; return NaN; };
          let ub = sv ? sv / bpx(a) : 0; for (const [d, v] of fl) ub += v / bpx(d - d0); bEnd = ub * bpx(n - 1); if (!(bEnd === bEnd) || !isFinite(bEnd)) bEnd = null; }
        const irr = (endV) => { if (!cf.length) return null; const r = xirr([...cf, [dEnd, -endV]]); if (r === null) return null; return days >= 365 ? r : (1 + r) ** ((dEnd - cf[0][0]) / 365) - 1; };
        // risque, rendements hebdomadaires du vendredi
        const fr = []; for (let i = Math.max(a, s - 1); i < n; i++) if (wd(d0 + i) === 5) fr.push(i);
        const risk = (arr) => {
          let pk = -Infinity, dd = 0, ddPk = null, ddTr = null, pki = null;
          for (let i = Math.max(a, s - 1); i < n; i++) { const v = arr[i]; if (!(v === v)) continue; if (v > pk) { pk = v; pki = i; } const x = v / pk - 1; if (x < dd) { dd = x; ddPk = pki; ddTr = i; } }
          const r = [], ex = [];
          for (let j = 1; j < fr.length; j++) { const x = arr[fr[j]] / arr[fr[j - 1]] - 1; if (x === x) { r.push(x); ex.push(x - rf(d0 + fr[j - 1]) / 52); } }
          const ok = r.length >= 26;
          const dn = Math.sqrt(mean(ex.map((x) => Math.min(x, 0) ** 2)));
          return { dd, ddPeak: ddPk === null ? null : d0 + ddPk, ddTrough: ddTr === null ? null : d0 + ddTr, vol: ok ? sd(r) * Math.sqrt(52) : null, sharpe: ok ? mean(ex) * 52 / (sd(ex) * Math.sqrt(52)) : null, sortino: ok && dn > 0 ? mean(ex) * 52 / (dn * Math.sqrt(52)) : null, r };
        };
        const R = risk(tw), B = bench ? risk(bi) : null;
        let beta = null, corr = null, te = null;
        if (B && R.r.length >= 26 && R.r.length === B.r.length) {
          const ma = mean(R.r), mb = mean(B.r); let cv = 0; for (let j = 0; j < R.r.length; j++) cv += (R.r[j] - ma) * (B.r[j] - mb); cv /= R.r.length - 1;
          beta = cv / sd(B.r) ** 2; corr = cv / sd(R.r) / sd(B.r); te = sd(R.r.map((x, j) => x - B.r[j])) * Math.sqrt(52);
        }
        // mois
        const months = [], mEnds = [];
        for (let i = Math.max(a, s - 1); i < n; i++) { const dt = new Date((d0 + i + 1) * DAY); if (dt.getUTCDate() === 1 || i === n - 1) mEnds.push(i); }
        let pi = Math.max(a, s - 1);
        for (const i of mEnds) { if (i > pi) months.push({ x: tw[i] / (pi >= s ? tw[pi] : 1) - 1, b: bench ? bi[i] / (pi >= s ? bi[pi] : 1) - 1 : null }); pi = i; }
        const best = months.length ? Math.max(...months.map((m) => m.x)) : null, worst = months.length ? Math.min(...months.map((m) => m.x)) : null;
        stats[p] = {
          from: d0 + a + 1, days, value: V[n - 1], startValue: sv, flows: tot, gain: V[n - 1] - sv - tot,
          twr, twrAn: days >= 365 ? (1 + twr) ** (365 / days) - 1 : null, irr: irr(V[n - 1]),
          bTwr: btwr, bTwrAn: bench && days >= 365 ? (1 + btwr) ** (365 / days) - 1 : null, bValue: bEnd, bGain: bench && bEnd !== null ? bEnd - sv - tot : null, bIrr: bench && bEnd !== null ? irr(bEnd) : null,
          dd: R.dd, ddPeak: R.ddPeak, ddTrough: R.ddTrough, vol: R.vol, sharpe: R.sharpe, sortino: R.sortino,
          bDd: B && B.dd, bVol: B && B.vol, bSharpe: B && B.sharpe, bSortino: B && B.sortino,
          beta, corr, te, worstMonth: worst, bestMonth: best, bWorstMonth: bench && months.length ? Math.min(...months.map((m) => m.b)) : null, posMonths: months.length ? months.filter((m) => m.x > 0).length / months.length : null,
          rf: fr.length > 1 ? mean(fr.slice(0, -1).map((i) => rf(d0 + i))) : null,
        };
      }
      result.stats[name] = stats;
      // rendements mensuels sur tout l'historique
      const mm = []; let pi = s - 1;
      for (let i = s; i < n; i++) { const dt = new Date((d0 + i + 1) * DAY); if (dt.getUTCDate() === 1 || i === n - 1) { const de = new Date((d0 + i) * DAY); mm.push({ y: de.getUTCFullYear(), m: de.getUTCMonth() + 1, x: tw[i] / (pi >= s ? tw[pi] : 1) - 1, b: bench ? bi[i] / (pi >= s ? bi[pi] : 1) - 1 : null }); pi = i; } }
      result.monthly[name] = mm;
      // plus fortes baisses
      const eps = []; let pk = s, cur = null;
      for (let i = s; i < n; i++) {
        if (tw[i] >= tw[pk]) { if (cur) { cur.rec = d0 + i; eps.push(cur); cur = null; } pk = i; }
        else { const x = tw[i] / tw[pk] - 1; if (!cur) cur = { peak: d0 + pk, trough: d0 + i, dd: x, rec: null, pi: pk, ti: i }; else if (x < cur.dd) { cur.dd = x; cur.trough = d0 + i; cur.ti = i; } }
      }
      if (cur) eps.push(cur);
      eps.sort((x, y) => x.dd - y.dd);
      result.drawdowns[name] = eps.slice(0, 5).map((e) => ({ ...e, b: bench ? bi[e.ti] / bi[e.pi] - 1 : null }));
      // volatilité glissante 26 semaines
      const fri = []; for (let i = s - 1; i < n; i++) if (wd(d0 + i) === 5) fri.push(i);
      const rr = [], rb = [], roll = [];
      for (let j = 1; j < fri.length; j++) { rr.push(tw[fri[j]] / tw[fri[j - 1]] - 1); rb.push(bench ? bi[fri[j]] / bi[fri[j - 1]] - 1 : NaN); if (rr.length >= 26) roll.push({ d: d0 + fri[j], v: sd(rr.slice(-26)) * Math.sqrt(52), b: bench ? sd(rb.slice(-26)) * Math.sqrt(52) : null }); }
      result.rolling[name] = roll;
      if (name === '__total') {
        const y0 = new Date((d0 + s) * DAY).getUTCFullYear(), y1 = new Date(dEnd * DAY).getUTCFullYear();
        for (let y = y0; y <= y1; y++) {
          const a = Math.max(Math.floor(Date.UTC(y - 1, 11, 31) / DAY) - d0, s - 1), b = Math.min(Math.floor(Date.UTC(y, 11, 31) / DAY) - d0, n - 1);
          let fl = 0; for (let i = a + 1; i <= b; i++) fl += F[i];
          const sv = a < s ? 0 : V[a];
          result.years.push({ y, twr: tw[b] / (a >= s ? tw[a] : 1) - 1, b: bench ? bi[b] / (a >= s ? bi[a] : 1) - 1 : null, flows: fl, gain: V[b] - sv - fl });
        }
      }
    }

    // Revenus et frais (enveloppes comptées)
    const inc = (t) => (t.acc && sel.has(eA(t.acc))) || (t.pf && sel.has(eP(t.pf)));
    const yOf = (d) => new Date(d * DAY).getUTCFullYear(), yr = new Map(), env2 = new Map(), monthsDiv = new Map(), divSec = new Map(), lastDiv = [];
    const Y = (y) => yr.get(y) || yr.set(y, { y, div: 0, divGross: 0, int: 0, fees: 0, taxes: 0 }).get(y);
    const EN = (k) => env2.get(k) || env2.set(k, { key: k, fees: 0, taxes: 0, div: 0 }).get(k);
    for (const t of tx) {
      if (!inc(t) || t.day > dEnd) continue;
      const y = Y(yOf(t.day)), k = (unitOf(t.acc ? eA(t.acc) : eP(t.pf)) || {}).key, ek = EN(k);
      const uf = t.units.filter((u) => u.type === 'FEE').reduce((a, u) => a + u.amt, 0), ut = t.units.filter((u) => u.type === 'TAX').reduce((a, u) => a + u.amt, 0);
      if (t.type === 'DIVIDEND') {
        y.div += t.amt; y.divGross += t.amt + uf + ut; ek.div += t.amt;
        const mk = iso(t.day).slice(0, 7); monthsDiv.set(mk, (monthsDiv.get(mk) || 0) + t.amt);
        if (t.sec) { const s = divSec.get(t.sec) || divSec.set(t.sec, { sec: t.sec, total: 0, ttm: 0 }).get(t.sec); s.total += t.amt; if (t.day > dEnd - 365) s.ttm += t.amt; if (t.day > dEnd - 400) lastDiv.push(t); }
      }
      if (t.type === 'INTEREST') y.int += t.amt;
      if (t.type === 'INTCHARGE') y.int -= t.amt;
      if (t.type === 'FEE') { y.fees += t.amt; ek.fees += t.amt; } if (t.type === 'FEEREFUND') { y.fees -= t.amt; ek.fees -= t.amt; }
      if (t.type === 'TAX') { y.taxes += t.amt; ek.taxes += t.amt; } if (t.type === 'TAXREFUND') { y.taxes -= t.amt; ek.taxes -= t.amt; }
      if (t.type === 'OUT' && opts.outAsFee) { y.fees += t.amt; ek.fees += t.amt; }
      if (t.type !== 'FEE' && t.type !== 'TAX') { y.fees += uf; y.taxes += ut; ek.fees += uf; ek.taxes += ut; }
    }
    const TV = series.get('__total').V;
    for (const y of yr.values()) { let s = 0, c = 0; for (let i = 0; i < n; i++) if (yOf(d0 + i) === y.y && TV[i] > 0) { s += TV[i]; c++; } y.avgCap = c ? s / c : null; }

    // Positions
    const positions = [];
    const totalV = series.get('__total').V[n - 1];
    for (const [pk, q] of pos) {
      if (q <= 1e-6) continue;
      const [pf, sid] = pk.split('|'), s = secById.get(sid), px = pxOf(sid), k = eP(pf);
      if (!sel.has(k)) continue;
      const v = q * px[n - 1], c = cost.get(pk) || 0, ps = PX.get(sid);
      const p1 = dEnd - 365 >= ps.firstQuote ? px[n - 1] / px[n - 1 - 365] - 1 : null;
      positions.push({ sec: sid, name: s.name, isin: s.isin, tick: s.tick, env: unitOf(k)?.name || '', envKey: unitOf(k)?.key || '', pf, shares: q, price: px[n - 1], value: v, cost: c, pru: c / q, pv: v - c, pvPct: c ? v / c - 1 : null, weight: v / totalV, perf1y: p1, stale: ps.lastQuote < dEnd - 10 });
      addG(sid, v);
    }
    for (const k of sel) if (k[0] === 'a') {
      const c = C.get(k) || 0; if (Math.abs(c) >= .5) positions.push({ sec: null, name: 'cash', env: unitOf(k)?.name || '', envKey: unitOf(k)?.key || '', acc: [k.slice(1)], value: c, weight: c / totalV });
    }
    positions.sort((a, b) => b.value - a.value);
    const held = new Set(positions.map((p) => p.sec).filter(Boolean));
    result.contrib = [...gainSec].filter(([sid]) => sid && secById.has(sid)).map(([sid, g]) => ({ name: secById.get(sid).name, gain: g, sold: !held.has(sid) })).sort((a, b) => b.gain - a.gain);
    result.positions = positions;
    for (const ps of positions) if (ps.sec) { const a = secById.get(ps.sec).attrs; ps.ter = pick(a, AT.ter); ps.vendor = pick(a, AT.vendor) || ''; }
    result.terById = Object.fromEntries(data.secs.map((x) => [x.id, pick(x.attrs, AT.ter)]));
    { const held = [...new Set(positions.filter((x) => x.sec).map((x) => x.sec))], pfsU = live.filter((u) => !u.cash).flatMap((u) => u.pfs);
      const cnt = (ids, get, types) => ids.filter((id) => pick(get(id), types) !== null).length;
      result.attrReport = {
        ter: { names: AT.ter.map((x) => x.name), n: cnt(held, (id) => secById.get(id).attrs, AT.ter), of: held.length },
        vendor: { names: AT.vendor.map((x) => x.name), n: cnt(held, (id) => secById.get(id).attrs, AT.vendor), of: held.length },
        fee: { names: AT.fee.map((x) => x.name), n: cnt(pfsU, (id) => pfById.get(id).attrs, AT.fee), of: pfsU.length, wrong: AT.feeElsewhere.map((x) => x.name) },
      }; }
    // dividendes attendus sur 12 mois : ceux des 12 derniers mois, ajustés au nombre de parts actuel
    const heldQ = new Map(); for (const ps of positions) if (ps.sec) heldQ.set(ps.sec, (heldQ.get(ps.sec) || 0) + ps.shares);
    const fc = new Map();
    const seen = new Map(); // un versement par titre et par mois de l'année, le plus récent
    for (const t of lastDiv) { const k = t.sec + '|' + iso(t.day).slice(5, 7); if (!seen.has(k) || seen.get(k).day < t.day) seen.set(k, t); }
    for (const t of seen.values()) { const q = heldQ.get(t.sec); if (!q) continue; const v = t.sh > 0 ? t.amt * q / t.sh : t.amt; let d = t.day; while (d <= dEnd) d += 365; const key = iso(d).slice(0, 7); fc.set(key, (fc.get(key) || 0) + v); }
    result.income = {
      years: [...yr.values()].sort((a, b) => a.y - b.y), byEnv: [...env2.values()].map((x) => ({ ...x, name: live.find((e) => e.key === x.key)?.name || '' })),
      months: [...monthsDiv].map(([m, v]) => ({ m, v })).sort((a, b) => (a.m < b.m ? -1 : 1)),
      bySec: [...divSec.values()].map((x) => ({ ...x, name: secById.get(x.sec).name, held: heldQ.has(x.sec), value: positions.filter((q) => q.sec === x.sec).reduce((a, q) => a + q.value, 0) })).sort((a, b) => b.total - a.total),
      forecast: [...fc].map(([m, v]) => ({ m, v })).sort((a, b) => (a.m < b.m ? -1 : 1)),
    };
    result.cashAccs = data.accs.map((a) => ({ id: a.id, name: a.name, env: unitOf(eA(a.id))?.key, bal: (C2.get(a.id) || 0) * (accFx(a.id) ? accFx(a.id)[n - 1] : 1) })).filter((a) => Math.abs(a.bal) >= .5);
    result.envValue = Object.fromEntries(live.map((u) => [u.key, u.items.reduce((a, k) => a + (VE.get(k) ? VE.get(k)[n - 1] : 0), 0)]));
    result.total = totalV;
    result.wealth = keys.reduce((a, k) => a + VE.get(k)[n - 1], 0);
    return result;
  }

  // Composition selon une classification du fichier
  function composition(data, res, taxoId) {
    const tx = data.taxos.find((t) => t.id === taxoId);
    if (!tx) return null;
    const byId = new Map(tx.cls.map((c) => [c.id, c]));
    const root = tx.cls.find((c) => !c.parent || !byId.has(c.parent));
    const top = tx.cls.filter((c) => c.parent === root.id).sort((a, b) => a.rank - b.rank);
    const topOf = (c) => { while (c && c.parent !== root.id) c = byId.get(c.parent); return c; };
    const share = new Map(); // véhicule -> [[poche, poids]]
    for (const c of tx.cls) { const t = topOf(c); if (!t) continue; for (const a of c.asg) (share.get(a.v) || share.set(a.v, []).get(a.v)).push([t.id, a.w / 10000]); }
    const val = new Map(top.map((c) => [c.id, 0])); let none = 0;
    const put = (veh, v) => { const s = share.get(veh); if (!s) { none += v; return; } let w = 0; for (const [id, x] of s) { val.set(id, val.get(id) + v * x); w += x; } if (w < .9999) none += v * (1 - w); };
    for (const p of res.positions) {
      if (p.sec) put(p.sec, p.value);
      else for (const accId of p.acc || []) { const a = res.cashAccs.find((x) => x.id === accId); if (a) put(accId, a.bal); }
    }
    const tw = top.map((c) => c.weight);
    const valid = tw.every((w) => w >= 0 && w <= 10000) && Math.abs(tw.reduce((a, b) => a + b, 0) - 10000) <= 1;
    const tot = res.positions.reduce((a, p) => a + p.value, 0);
    const rows = top.map((c) => ({ id: c.id, name: c.name, color: c.color, value: val.get(c.id), share: val.get(c.id) / tot, target: valid ? c.weight / 10000 : null }));
    if (Math.abs(none) >= .5) rows.push({ id: '__none', name: null, value: none, share: none / tot, target: valid ? 0 : null });
    return { rows, targetsValid: valid, total: tot };
  }

  // Backtest sur cours réels. rows : [{id, w, fee, order}], bench : {id, fee, order}
  function backtest(data, rows, bench, o) {
    const ids = [...new Set([...rows.map((r) => r.id), bench.id].filter(Boolean))];
    if (!rows.length) return null;
    const allDays = [], P = new Map();
    let d0 = -Infinity, d1 = Infinity, dMax = -Infinity;
    for (const id of ids) {
      const s = data.secs.find((x) => x.id === id); if (!s) return null;
      const pts = [...s.prices, ...(s.latest ? [s.latest] : [])].filter((p) => p[1] > 0).sort((a, b) => a[0] - b[0]);
      if (pts.length < 2) return { err: 'noprices', name: s.name };
      d0 = Math.max(d0, pts[0][0]); d1 = Math.min(d1, pts[pts.length - 1][0] + 10); dMax = Math.max(dMax, pts[pts.length - 1][0]);
      P.set(id, pts);
    }
    d1 = Math.min(d1, dMax);
    if (o.from) d0 = Math.max(d0, o.from);
    if (d1 - d0 < 30) return { err: 'short' };
    const series = new Map();
    for (const id of ids) { const pts = P.get(id), out = new Float64Array(d1 - d0 + 1); let j = 0, last = NaN; for (let i = 0; i < out.length; i++) { while (j < pts.length && pts[j][0] <= d0 + i) last = pts[j++][1]; out[i] = last; } series.set(id, out); }
    const days = []; for (let d = d0; d <= d1; d++) if (isWeekday(d)) days.push(d);
    const tot = rows.reduce((a, r) => a + r.w, 0); const W = rows.map((r) => r.w / tot);
    const rf = rfFn(o.rfMode, o.rfFixed);
    const run = (legs, weights) => {
      const q = legs.map(() => 0); let verse = 0, idx = 1, prevV = 0, fees = 0; const S = [];
      const val = (i) => legs.reduce((a, l, k) => a + q[k] * series.get(l.id)[i], 0);
      const buy = (i, m) => { const v0 = val(i), v = v0 + m; const g = legs.map((l, k) => Math.max(0, weights[k] * v - q[k] * series.get(l.id)[i])); const s = g.reduce((a, b) => a + b, 0) || 1; legs.forEach((l, k) => { const x = m * g[k] / s; fees += x * l.order / 100; q[k] += x * (1 - l.order / 100) / series.get(l.id)[i]; }); verse += m; idx *= val(i) / v; };
      let prevD = null;
      days.forEach((d, j) => {
        const i = d - d0;
        if (j) { const dt = d - prevD; legs.forEach((l, k) => { const x = q[k] * (1 - (1 - l.fee / 100) ** (dt / 365)); fees += x * series.get(l.id)[i]; q[k] -= x; }); idx *= val(i) / prevV; }
        const ym = iso(d).slice(0, 7), pym = prevD === null ? null : iso(prevD).slice(0, 7);
        if (!j) buy(i, o.initial > 0 ? o.initial : o.monthly);
        else if (o.monthly > 0 && ym !== pym) buy(i, o.monthly);
        if (j && ((o.rebal === 'year' && ym.slice(0, 4) !== pym.slice(0, 4)) || (o.rebal === 'month' && ym !== pym))) {
          const v = val(i); let c = 0; legs.forEach((l, k) => { const dlt = v * weights[k] - q[k] * series.get(l.id)[i]; c += Math.abs(dlt) * l.order / 100; });
          fees += c; legs.forEach((l, k) => { q[k] = (v - c) * weights[k] / series.get(l.id)[i]; }); idx *= (v - c) / v;
        }
        prevV = val(i); prevD = d; S.push({ d, idx: idx * 100, v: prevV, rf: rf(d) });
      });
      const fin = legs.map((l, k) => q[k] * series.get(l.id)[d1 - d0] / prevV);
      return { S, verse, fees, fin };
    };
    const A = run(rows, W), B = bench.id ? run([{ id: bench.id, fee: bench.fee, order: bench.order }], [1]) : null;
    const stat = (R) => {
      const S = R.S, last = S[S.length - 1], n = (last.d - S[0].d), t = last.idx / 100 - 1;
      let h = 0, dd = 0; for (const x of S) { h = Math.max(h, x.idx); dd = Math.min(dd, x.idx / h - 1); }
      const fr = S.filter((x) => wd(x.d) === 5), r = [], ex = [];
      for (let j = 1; j < fr.length; j++) { const x = fr[j].idx / fr[j - 1].idx - 1; r.push(x); ex.push(x - fr[j - 1].rf / 52); }
      const ok = r.length >= 26;
      return { perf: t, perfAn: n >= 364 ? (1 + t) ** (365 / n) - 1 : null, vol: ok ? sd(r) * Math.sqrt(52) : null, sharpe: ok ? mean(ex) * 52 / (sd(ex) * Math.sqrt(52)) : null, dd, end: last.v, verse: R.verse, gain: last.v - R.verse, fees: R.fees };
    };
    const years = []; { let a = 0; A.S.forEach((x, j) => { const last = j === A.S.length - 1 || iso(A.S[j + 1].d).slice(0, 4) !== iso(x.d).slice(0, 4); if (last) { years.push({ y: iso(x.d).slice(0, 4), a: x.idx / A.S[a].idx - 1, b: B ? B.S[j].idx / B.S[a].idx - 1 : null }); a = j; } }); }
    return { d0: days[0], d1: days[days.length - 1], a: stat(A), b: B && stat(B), curve: A.S.map((x, j) => ({ d: x.d, a: x.idx, b: B ? B.S[j].idx : null })), years, weights: rows.map((r, k) => ({ id: r.id, target: W[k], end: A.fin[k] })) };
  }



  // Historique long d'un titre : rendement annualisé, volatilité, rendements hebdomadaires (vendredis)
  function secHist(data, id, minDays = 365) {
    const s = data.secs.find((x) => x.id === id); if (!s) return null;
    const pts = [...s.prices, ...(s.latest ? [s.latest] : [])].filter((p) => p[1] > 0).sort((a, b) => a[0] - b[0]);
    if (pts.length < 2 || pts[pts.length - 1][0] - pts[0][0] < minDays) return null;
    const r = new Map(); let j = 0, last = NaN, prev = NaN;
    for (let d = pts[0][0]; d <= pts[pts.length - 1][0]; d++) { while (j < pts.length && pts[j][0] <= d) last = pts[j++][1]; if (wd(d) === 5) { if (prev > 0) { const x = Math.log(last / prev); if (Math.abs(x) < 0.4) r.set(d, x); } prev = last; } }
    const yrs = (pts[pts.length - 1][0] - pts[0][0]) / 365.25, xs = [...r.values()];
    return { id, name: s.name, from: pts[0][0], to: pts[pts.length - 1][0], yrs, ret: (pts[pts.length - 1][1] / pts[0][1]) ** (1 / yrs) - 1, vol: sd(xs) * Math.sqrt(52), r };
  }
  function histCorr(a, b, minN = 26) {
    const x = [], y = []; for (const [d, v] of a.r) if (b.r.has(d)) { x.push(v); y.push(b.r.get(d)); }
    if (x.length < minN) return null; const mx = mean(x), my = mean(y); let c = 0, vx = 0, vy = 0;
    for (let k = 0; k < x.length; k++) { c += (x[k] - mx) * (y[k] - my); vx += (x[k] - mx) ** 2; vy += (y[k] - my) ** 2; }
    return vx && vy ? c / Math.sqrt(vx * vy) : null;
  }

  // Corrélations des rendements hebdomadaires (vendredis) entre séries, à partir d'un jour donné
  function correlations(res, keys, from) {
    const R = keys.map((k) => { const m = new Map(); for (const x of res.daily[k] || []) if (x.d >= from - 1 && new Date(x.d * DAY).getUTCDay() === 5) m.set(x.d, x.tw); return m; });
    const days = [...new Set(R.flatMap((m) => [...m.keys()]))].sort((a, b) => a - b);
    const ret = R.map((m) => { const out = new Map(); let pd = null; for (const d of days) { if (m.has(d) && pd !== null && m.has(pd)) out.set(d, m.get(d) / m.get(pd) - 1); pd = d; } return out; });
    return keys.map((_, i) => keys.map((_, j) => {
      if (i === j) return 1; const a = [], b = []; for (const [d, x] of ret[i]) if (ret[j].has(d)) { a.push(x); b.push(ret[j].get(d)); }
      if (a.length < 26) return null; const ma = mean(a), mb = mean(b); let c = 0, va = 0, vb = 0; for (let k = 0; k < a.length; k++) { c += (a[k] - ma) * (b[k] - mb); va += (a[k] - ma) ** 2; vb += (b[k] - mb) ** 2; } return va && vb ? c / Math.sqrt(va * vb) : null;
    }));
  }
  // ===== Contrôle d'intégrité : données manquantes ou incohérentes =====
  // Chaque contrôle : { id, level: 'err' | 'warn' | 'info', items: [{ a, b, d, v }] } ; les textes sont dans l'interface
  function check(data, res, opts = {}) {
    const out = [], add = (id, level, items) => out.push({ id, level, items });
    const today = opts.today ?? Math.floor(Date.now() / DAY), end = Math.min(res.dEnd, today);
    const secById = new Map(data.secs.map((s) => [s.id, s])), pfById = new Map(data.pfs.map((x) => [x.id, x])), accById = new Map(data.accs.map((x) => [x.id, x]));
    const sn = (id) => secById.get(id)?.name || '?', pn = (id) => pfById.get(id)?.name || '?', an = (id) => accById.get(id)?.name || '?';
    const tx = [...data.tx].sort((a, b) => a.day - b.day);
    // Rejeu : parts par compte de titres, espèces par compte de dépôt
    const q = new Map(), qs = new Map(), cash = new Map(), negS = new Map(), negC = new Map();
    // Soldes vérifiés en fin de journée : l'ordre des opérations d'un même jour ne compte pas
    const touchS = new Set(), touchC = new Set();
    const sh = (pf, s, v) => { const k = pf + '|' + s; q.set(k, (q.get(k) || 0) + v); qs.set(s, (qs.get(s) || 0) + v); touchS.add(k); };
    const ca = (acc, v) => { if (!acc) return; cash.set(acc, (cash.get(acc) || 0) + v); touchC.add(acc); };
    const endOfDay = (d) => {
      for (const k of touchS) { const x = q.get(k); if (x < -1e-6 && !negS.has(k)) { const [pf, s] = k.split('|'); negS.set(k, { a: sn(s), b: pn(pf), d, v: x }); } }
      for (const a of touchC) { const x = cash.get(a), m = negC.get(a); if (x < -1 && (!m || x < m.v)) negC.set(a, { a: an(a), d, v: x }); }
      touchS.clear(); touchC.clear();
    };
    const divNot = [], qStart = new Map();
    for (let ti = 0; ti < tx.length; ti++) {
      const t = tx[ti];
      if (ti === 0 || tx[ti - 1].day !== t.day) { if (ti) endOfDay(tx[ti - 1].day); qStart.clear(); for (const [k, v] of qs) qStart.set(k, v); }
      const y = t.type;
      if (y === 'BUY') { ca(t.acc, -t.amt, t.day); sh(t.pf, t.sec, t.sh, t.day); }
      else if (y === 'SELL') { ca(t.acc, t.amt, t.day); sh(t.pf, t.sec, -t.sh, t.day); }
      else if (y === 'IN') sh(t.pf, t.sec, t.sh, t.day);
      else if (y === 'OUT') sh(t.pf, t.sec, -t.sh, t.day);
      else if (y === 'STRANSFER') { sh(t.pf, t.sec, -t.sh, t.day); sh(t.opf, t.sec, t.sh, t.day); }
      else if (y === 'CTRANSFER') { ca(t.acc, -t.amt, t.day); if (t.oacc) { const g = t.units.find((u) => u.type === 'GROSS'); ca(t.oacc, accById.get(t.oacc)?.cur !== accById.get(t.acc)?.cur && g && g.famt ? g.famt : t.amt, t.day); } }
      else if (y === 'DEPOSIT' || y === 'DIVIDEND' || y === 'INTEREST' || y === 'TAXREFUND' || y === 'FEEREFUND') { ca(t.acc, t.amt, t.day); if (y === 'DIVIDEND' && t.sec && Math.max(qStart.get(t.sec) || 0, qs.get(t.sec) || 0) <= 1e-6) divNot.push({ a: sn(t.sec), b: an(t.acc), d: t.day, v: t.amt }); }
      else if (y === 'REMOVAL' || y === 'TAX' || y === 'FEE' || y === 'INTCHARGE') ca(t.acc, -t.amt, t.day);
    }
    if (tx.length) endOfDay(tx[tx.length - 1].day);
    add('negShares', 'err', [...negS.values()]);
    add('negCash', 'warn', [...negC.values()]);
    add('divNotHeld', 'warn', divNot);
    // Doublons
    const seen = new Map();
    for (const t of tx) { const k = [t.type, t.day, t.acc, t.pf, t.sec, t.amt.toFixed(2), t.sh].join('|'); seen.set(k, [...(seen.get(k) || []), t]); }
    // un frais par transfert le même jour (ex. frais de réseau crypto) n'est pas un doublon
    const nTransf = (t) => tx.filter((u) => u.day === t.day && u.sec && u.sec === t.sec && (u.type === 'STRANSFER' || u.type === 'OUT' || u.type === 'IN' || u.type === 'CTRANSFER')).length;
    add('dupTx', 'warn', [...seen.values()].filter((x) => x.length > 1 && !(x[0].sec && nTransf(x[0]) >= x.length)).map((x) => ({ a: x[0].sec ? sn(x[0].sec) : an(x[0].acc), b: x[0].type, d: x[0].day, v: x.length })));
    add('futureTx', 'warn', tx.filter((t) => t.day > today).map((t) => ({ a: t.sec ? sn(t.sec) : an(t.acc), b: t.type, d: t.day })));
    add('zeroTx', 'warn', tx.filter((t) => (['BUY', 'SELL', 'IN', 'OUT', 'STRANSFER'].includes(t.type) && !(t.sh > 0)) || (['BUY', 'SELL', 'DEPOSIT', 'REMOVAL', 'CTRANSFER', 'INTEREST'].includes(t.type) && !(t.amt > 0))).map((t) => ({ a: t.sec ? sn(t.sec) : an(t.acc), b: t.type, d: t.day })));
    // Prix d'exécution très éloigné du cours du jour (parts ou montant mal saisis)
    const quote = (s, d) => { const v = s.prices.filter((x) => Math.abs(x[0] - d) <= 3).map((x) => x[1]).sort((a, b) => a - b); return v.length ? v[v.length >> 1] : null; };
    const spikes = [];
    const firstTx = new Map(); for (const t of tx) if (t.sec && !firstTx.has(t.sec)) firstTx.set(t.sec, t.day);
    if (opts.benchId) firstTx.set(opts.benchId, Math.min(firstTx.get(opts.benchId) ?? Infinity, res.d0));
    for (const s of data.secs) { const ps = s.prices, f0 = firstTx.get(s.id); if (f0 === undefined) continue; for (let i = 1; i < ps.length - 1; i++) { if (ps[i][0] < f0 - 30) continue; const a = ps[i - 1][1], b = ps[i][1], c = ps[i + 1][1]; if (a > 0 && c > 0 && Math.abs(c / a - 1) < 0.1 && (b / a > 1.4 || b / a < 0.7)) spikes.push({ a: s.name, d: ps[i][0], v: b / a - 1 }); } }
    add('spikes', 'warn', spikes);
    const off = [];
    for (const t of tx) {
      if ((t.type !== 'BUY' && t.type !== 'SELL') || !(t.sh > 0) || !(t.amt > 0)) continue;
      const s = secById.get(t.sec); if (!s || (t.cur && s.cur && t.cur !== s.cur)) continue;
      const fx = t.units.filter((u) => u.type === 'FEE' || u.type === 'TAX').reduce((a, u) => a + (u.cur && u.cur !== t.cur ? 0 : u.amt), 0);
      const gross = t.type === 'BUY' ? t.amt - fx : t.amt + fx, px = gross / t.sh, c = quote(s, t.day);
      if (c > 0 && (px / c > 1.25 || px / c < 0.8)) off.push({ a: s.name, b: t.type, d: t.day, v: px / c - 1 });
    }
    add('priceOff', 'warn', off);
    // Titres détenus
    const held = [...qs].filter(([, v]) => v > 1e-6).map(([id]) => secById.get(id)).filter(Boolean);
    const lastQ = (s) => Math.max(s.prices.length ? s.prices[s.prices.length - 1][0] : -1, s.latest ? s.latest[0] : -1);
    add('noPrices', 'warn', held.filter((s) => !s.prices.length && !s.latest).map((s) => ({ a: s.name })));
    add('stale', 'warn', held.filter((s) => lastQ(s) > 0 && today - lastQ(s) > 10).map((s) => ({ a: s.name, d: lastQ(s), v: today - lastQ(s) })));
    const gaps = [];
    for (const s of held) { const f = tx.find((t) => t.sec === s.id && ['BUY', 'IN', 'STRANSFER'].includes(t.type)); if (!f) continue; let g = null; const ps = s.prices.filter((x) => x[0] >= f.day - 7); for (let i = 1; i < ps.length; i++) { const d = ps[i][0] - ps[i - 1][0]; if (d > 31 && (!g || d > g.v)) g = { a: s.name, d: ps[i - 1][0], v: d }; } if (g) gaps.push(g); }
    add('gaps', 'info', gaps);
    add('jumps', 'err', res.warn.filter((w) => w[0] === 'jump').map((w) => ({ a: w[1], d: w[2], v: w[3] })));
    add('noFx', 'err', res.warn.filter((w) => w[0] === 'nofx').map((w) => ({ a: w[1] })));
    add('fxApprox', 'info', res.warn.filter((w) => w[0] === 'fx').map((w) => ({ a: w[1] })));
    add('retiredHeld', 'warn', held.filter((s) => s.retired).map((s) => ({ a: s.name })));
    add('noId', 'info', held.filter((s) => !s.isin && !s.tick).map((s) => ({ a: s.name })));
    const byIsin = new Map(); for (const s of data.secs) if (s.isin && !s.retired) byIsin.set(s.isin, [...(byIsin.get(s.isin) || []), s]);
    add('dupIsin', 'warn', [...byIsin].filter(([, v]) => v.length > 1).map(([k, v]) => ({ a: k, b: v.map((s) => s.name).join(', ') })));
    // Dividende de l'an dernier pas encore revenu (10 jours de marge)
    const divs = tx.filter((t) => t.type === 'DIVIDEND' && t.sec), miss = new Map();
    for (const t of divs) {
      if (!(qs.get(t.sec) > 1e-6) || t.day + 365 + 10 > end || t.day + 365 < end - 365) continue;
      if (divs.some((u) => u.sec === t.sec && u.day > t.day + 365 - 45)) continue;
      const m = miss.get(t.sec); if (!m || t.day > m.d) miss.set(t.sec, { a: sn(t.sec), d: t.day, v: t.amt });
    }
    add('divMissing', 'warn', [...miss.values()]);
    // Comptes
    const usedPf = new Set(tx.flatMap((t) => [t.pf, t.opf]).filter(Boolean));
    add('noRef', 'info', data.pfs.filter((x) => usedPf.has(x.id) && !(x.ref && accById.has(x.ref))).map((x) => ({ a: x.name })));
    const refs = new Set(data.pfs.map((x) => x.ref));
    add('noInterest', 'info', data.accs.filter((a) => !refs.has(a.id) && !a.retired && (cash.get(a.id) || 0) > 100 && !tx.some((t) => t.acc === a.id && t.type === 'INTEREST' && t.day > end - 400)).map((a) => ({ a: a.name, v: cash.get(a.id) })));
    // Taxonomies : titres détenus non classés ou classés à plus de 100 %
    for (const tx2 of data.taxos) {
      const w = new Map(); for (const c of tx2.cls) for (const g of c.asg) w.set(g.v, (w.get(g.v) || 0) + g.w);
      const un = held.filter((s) => (w.get(s.id) || 0) < 9999).map((s) => ({ a: s.name, b: tx2.name, v: (w.get(s.id) || 0) / 10000 }));
      const ov = held.filter((s) => (w.get(s.id) || 0) > 10001).map((s) => ({ a: s.name, b: tx2.name, v: w.get(s.id) / 10000 }));
      if (un.length) add('taxoPartial', 'info', un);
      if (ov.length) add('taxoOver', 'warn', ov);
    }
    if (!data.taxos.length) add('taxoPartial', 'info', []);
    return out;
  }
  return { analyse, composition, backtest, iso, BCE, check, correlations, secHist, histCorr };
})();
if (typeof module !== 'undefined') module.exports = { PP, Engine };
