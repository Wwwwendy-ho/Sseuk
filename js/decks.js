// Sseuk (쓱) — Language Custom Decks + JSON / CSV / Anki .apkg Engine
(function (global) {
  'use strict';

  const SAMPLE_LANGUAGE_DECK = {
    title: 'Spanish Cafe Starter',
    kind: 'language',
    langId: 'es',
    cards: [
      {
        front: '{{c1::El café}} está muy caliente.',
        back: 'The coffee is very hot.',
        hint: 'el kah-FEH',
        example: 'Un café con leche, por favor.',
        notes: 'Cloze cards mask {{c1::...}} on the front and highlight the answer on reveal.',
        tags: ['spanish', 'cafe', 'cloze']
      },
      {
        front: 'el problema',
        back: 'the problem',
        hint: 'el pro-BLEH-ma',
        example: 'No hay problema.',
        notes: 'Greek-origin nouns ending in -ma are masculine (el problema, el tema).',
        tags: ['spanish', 'gender']
      },
      {
        front: 'la cuenta, por favor',
        back: 'the check, please',
        hint: 'la KWEN-ta',
        example: '¿Me trae la cuenta, por favor?',
        notes: 'Polite way to ask for the bill at any cafe or restaurant.',
        tags: ['spanish', 'cafe']
      },
      {
        front: 'con leche',
        back: 'with milk',
        hint: 'kon LEH-che',
        example: 'Quiero un té con leche.',
        notes: 'Use "sin leche" for without milk.',
        tags: ['spanish', 'cafe']
      },
      {
        front: '¡Qué rico!',
        back: 'How delicious!',
        hint: 'keh REE-ko',
        example: '¡Qué rico está este pan!',
        notes: 'Natural everyday compliment for food or drinks.',
        tags: ['spanish', 'phrases']
      }
    ]
  };

  function uid(prefix) {
    return (prefix || 'id') + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
  }

  function parseCloze(text) {
    const raw = String(text || '');
    const re = /\{\{c\d+::(.*?)(?:::(.*?))?\}\}/g;
    if (!re.test(raw)) {
      return { hasCloze: false, masked: raw, revealed: raw, plain: raw };
    }
    const masked = raw.replace(/\{\{c\d+::(.*?)(?:::(.*?))?\}\}/g, function (_, ans, hint) {
      return '<span class="cloze-blank">' + escapeHtml(hint ? '[' + hint + ']' : '[...]') + '</span>';
    });
    const revealed = raw.replace(/\{\{c\d+::(.*?)(?:::(.*?))?\}\}/g, function (_, ans) {
      return '<span class="cloze-reveal">' + escapeHtml(ans) + '</span>';
    });
    const plain = raw.replace(/\{\{c\d+::(.*?)(?:::(.*?))?\}\}/g, '$1');
    return { hasCloze: true, masked: masked, revealed: revealed, plain: plain };
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function stripHtmlKeepCloze(html) {
    return String(html || '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(div|p|li|tr)>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\[sound:[^\]]+\]/gi, '')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/\n{3,}/g, '\n\n')
      .trim();
  }

  function getDecks(state) {
    state.customDecks = Array.isArray(state.customDecks) ? state.customDecks : [];
    return state.customDecks;
  }

  function getDeck(state, deckId) {
    return getDecks(state).find(function (d) { return d.id === deckId; }) || null;
  }

  function createDeck(state, opts) {
    opts = opts || {};
    const decks = getDecks(state);
    const deck = {
      id: opts.id || uid('deck'),
      title: String(opts.title || 'Untitled Deck').trim() || 'Untitled Deck',
      kind: 'language',
      langId: opts.langId || 'es',
      createdAt: Date.now(),
      cards: []
    };
    (opts.cards || []).forEach(function (c) {
      if (c && (c.front || c.back)) {
        deck.cards.push(normalizeCardInput(c));
      }
    });
    decks.unshift(deck);
    return deck;
  }

  function normalizeCardInput(c) {
    return {
      id: c.id || uid('c'),
      front: String(c.front || '').trim(),
      back: String(c.back || '').trim(),
      hint: String(c.hint || '').trim(),
      example: String(c.example || '').trim(),
      notes: String(c.notes || '').trim(),
      tags: Array.isArray(c.tags)
        ? c.tags.map(String).filter(Boolean)
        : String(c.tags || '').split(/[\s,]+/).map(function (t) { return t.trim(); }).filter(Boolean)
    };
  }

  function updateDeck(state, deckId, patch) {
    const deck = getDeck(state, deckId);
    if (!deck) return null;
    if (patch.title !== undefined) deck.title = String(patch.title || '').trim() || deck.title;
    deck.kind = 'language';
    if (patch.langId !== undefined) deck.langId = patch.langId || deck.langId || 'es';
    return deck;
  }

  function deleteDeck(state, deckId) {
    state.customDecks = getDecks(state).filter(function (d) { return d.id !== deckId; });
    if (state.activeDeckId === deckId) state.activeDeckId = '';
  }

  function addCard(state, deckId, cardData) {
    const deck = getDeck(state, deckId);
    if (!deck) return null;
    const card = normalizeCardInput(cardData || {});
    if (!card.front && !card.back) return null;
    deck.cards.push(card);
    return card;
  }

  function updateCard(state, deckId, cardId, patch) {
    const deck = getDeck(state, deckId);
    if (!deck) return null;
    const card = deck.cards.find(function (c) { return c.id === cardId; });
    if (!card) return null;
    if (patch.front !== undefined) card.front = String(patch.front).trim();
    if (patch.back !== undefined) card.back = String(patch.back).trim();
    if (patch.hint !== undefined) card.hint = String(patch.hint).trim();
    if (patch.example !== undefined) card.example = String(patch.example).trim();
    if (patch.notes !== undefined) card.notes = String(patch.notes).trim();
    if (patch.tags !== undefined) {
      card.tags = Array.isArray(patch.tags) ? patch.tags : String(patch.tags).split(/[\s,]+/).filter(Boolean);
    }
    return card;
  }

  function deleteCard(state, deckId, cardId) {
    const deck = getDeck(state, deckId);
    if (!deck) return;
    deck.cards = deck.cards.filter(function (c) { return c.id !== cardId; });
  }

  function toPlayableCard(c, deck) {
    return {
      id: c.id,
      stage: deck.id,
      deckId: deck.id,
      isCustom: true,
      deckKind: deck.kind || 'general',
      langId: deck.langId || '',
      ko: c.front,
      en: c.back,
      rom: c.hint || '',
      ex: c.example || '',
      tip: c.notes || '',
      tags: c.tags || []
    };
  }

  function getPlayableCardsForDeck(deck) {
    if (!deck || !Array.isArray(deck.cards)) return [];
    return deck.cards.map(function (c) { return toPlayableCard(c, deck); });
  }

  function findCustomCardById(state, cardId) {
    const decks = getDecks(state);
    for (let i = 0; i < decks.length; i++) {
      const d = decks[i];
      for (let j = 0; j < d.cards.length; j++) {
        if (d.cards[j].id === cardId) return toPlayableCard(d.cards[j], d);
      }
    }
    return null;
  }

  // ---- JSON Import / Export ----

  function exportJson(deck) {
    return JSON.stringify({
      format: 'sseuk-deck-v1',
      exportedAt: new Date().toISOString(),
      deck: {
        title: deck.title,
        kind: 'language',
        langId: deck.langId || 'es',
        cards: deck.cards || []
      }
    }, null, 2);
  }

  function importJson(text, fallbackTitle) {
    const parsed = JSON.parse(text);
    const src = parsed && parsed.deck ? parsed.deck : parsed;
    if (!src || !Array.isArray(src.cards)) {
      throw new Error('Invalid JSON deck format');
    }
    return {
      title: src.title || fallbackTitle || 'Imported Deck',
      kind: 'language',
      langId: src.langId || 'es',
      cards: src.cards.map(normalizeCardInput).filter(function (c) { return c.front || c.back; })
    };
  }

  // ---- CSV / TSV Import / Export ----

  function csvEscape(val) {
    const s = String(val || '');
    if (/[",\n\r]/.test(s)) return '"' + s.replace(/"/g, '""') + '"';
    return s;
  }

  function exportCsv(deck) {
    const header = ['Front', 'Back', 'Hint', 'Example', 'Notes', 'Tags'].join(',');
    const rows = (deck.cards || []).map(function (c) {
      return [
        csvEscape(c.front),
        csvEscape(c.back),
        csvEscape(c.hint),
        csvEscape(c.example),
        csvEscape(c.notes),
        csvEscape((c.tags || []).join(' '))
      ].join(',');
    });
    return '\uFEFF' + [header].concat(rows).join('\r\n');
  }

  function parseDelimitedRows(text, delimiter) {
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      if (inQuotes) {
        if (ch === '"') {
          if (text[i + 1] === '"') { field += '"'; i += 1; }
          else { inQuotes = false; }
        } else {
          field += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === delimiter) {
          row.push(field);
          field = '';
        } else if (ch === '\r') {
          if (text[i + 1] === '\n') i += 1;
          row.push(field);
          rows.push(row);
          row = [];
          field = '';
        } else if (ch === '\n') {
          row.push(field);
          rows.push(row);
          row = [];
          field = '';
        } else {
          field += ch;
        }
      }
    }
    if (field.length > 0 || row.length > 0) {
      row.push(field);
      rows.push(row);
    }
    return rows;
  }

  function parseCsvOrTsv(rawText, fallbackTitle) {
    let text = String(rawText || '').replace(/^\uFEFF/, '');
    const lines = text.split(/\r?\n/).filter(function (l) {
      return l.trim() && !/^\s*#(separator|html|columns|tags|notetype|deck)/i.test(l);
    });
    if (!lines.length) throw new Error('No cards found in text/CSV');
    const cleaned = lines.join('\n');
    const first = lines[0];
    let delim = '\t';
    if (first.indexOf('\t') < 0) {
      delim = first.indexOf(',') >= 0 ? ',' : (first.indexOf(';') >= 0 ? ';' : '\t');
    }
    const rows = parseDelimitedRows(cleaned, delim);
    if (!rows.length) throw new Error('No rows parsed');

    let startIdx = 0;
    const h0 = String(rows[0][0] || '').trim().toLowerCase();
    const h1 = String(rows[0][1] || '').trim().toLowerCase();
    if ((h0 === 'front' || h0 === 'question' || h0 === 'term') && (h1 === 'back' || h1 === 'answer' || h1 === 'definition')) {
      startIdx = 1;
    }

    const cards = [];
    for (let i = startIdx; i < rows.length; i++) {
      const r = rows[i];
      const front = stripHtmlKeepCloze(r[0] || '');
      const back = stripHtmlKeepCloze(r[1] || '');
      if (!front && !back) continue;
      cards.push(normalizeCardInput({
        front: front,
        back: back || front,
        hint: stripHtmlKeepCloze(r[2] || ''),
        example: stripHtmlKeepCloze(r[3] || ''),
        notes: stripHtmlKeepCloze(r[4] || ''),
        tags: String(r[5] || '').trim()
      }));
    }
    if (!cards.length) throw new Error('No valid cards found');
    return {
      title: fallbackTitle || 'Imported Deck',
      kind: 'language',
      langId: 'es',
      cards: cards
    };
  }

  // ---- Pure-JS ZIP Reader / Writer (STORE + DEFLATE) ----

  const CRC_TABLE = (function () {
    const t = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
      t[i] = c >>> 0;
    }
    return t;
  })();

  function crc32(bytes) {
    let c = 0xffffffff;
    for (let i = 0; i < bytes.length; i++) {
      c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function buildZip(entries) {
    const enc = new TextEncoder();
    const localParts = [];
    const centralParts = [];
    let offset = 0;

    entries.forEach(function (entry) {
      const nameBytes = enc.encode(entry.name);
      const data = entry.data instanceof Uint8Array ? entry.data : enc.encode(String(entry.data || ''));
      const crc = crc32(data);

      const lh = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(lh.buffer);
      lv.setUint32(0, 0x04034b50, true);
      lv.setUint16(4, 20, true);
      lv.setUint16(6, 0x0800, true); // UTF-8
      lv.setUint16(8, 0, true); // STORE
      lv.setUint16(10, 0, true);
      lv.setUint16(12, 0, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, data.length, true);
      lv.setUint32(22, data.length, true);
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);
      lh.set(nameBytes, 30);

      localParts.push(lh, data);

      const ch = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(ch.buffer);
      cv.setUint32(0, 0x02014b50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, 0, true);
      cv.setUint16(14, 0, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      ch.set(nameBytes, 46);

      centralParts.push(ch);
      offset += lh.length + data.length;
    });

    let cdSize = 0;
    centralParts.forEach(function (p) { cdSize += p.length; });

    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054b50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);

    const totalLen = offset + cdSize + 22;
    const out = new Uint8Array(totalLen);
    let pos = 0;
    localParts.forEach(function (p) { out.set(p, pos); pos += p.length; });
    centralParts.forEach(function (p) { out.set(p, pos); pos += p.length; });
    out.set(eocd, pos);
    return out;
  }

  async function inflateRaw(compressed) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('Browser does not support deflate decompression');
    }
    const ds = new DecompressionStream('deflate-raw');
    const writer = ds.writable.getWriter();
    writer.write(compressed);
    writer.close();
    const buf = await new Response(ds.readable).arrayBuffer();
    return new Uint8Array(buf);
  }

  async function readZip(bytes) {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let eocdPos = -1;
    const minPos = Math.max(0, bytes.length - 65558);
    for (let i = bytes.length - 22; i >= minPos; i--) {
      if (view.getUint32(i, true) === 0x06054b50) {
        eocdPos = i;
        break;
      }
    }
    if (eocdPos < 0) throw new Error('Not a valid .apkg / ZIP archive');

    const totalEntries = view.getUint16(eocdPos + 10, true);
    let cdOffset = view.getUint32(eocdPos + 16, true);
    const dec = new TextDecoder();
    const files = {};

    for (let idx = 0; idx < totalEntries; idx++) {
      if (view.getUint32(cdOffset, true) !== 0x02014b50) break;
      const method = view.getUint16(cdOffset + 10, true);
      const compSize = view.getUint32(cdOffset + 20, true);
      const nameLen = view.getUint16(cdOffset + 28, true);
      const extraLen = view.getUint16(cdOffset + 30, true);
      const commentLen = view.getUint16(cdOffset + 32, true);
      const localOffset = view.getUint32(cdOffset + 42, true);
      const name = dec.decode(bytes.subarray(cdOffset + 46, cdOffset + 46 + nameLen));
      cdOffset += 46 + nameLen + extraLen + commentLen;

      if (view.getUint32(localOffset, true) !== 0x04034b50) continue;
      const lNameLen = view.getUint16(localOffset + 26, true);
      const lExtraLen = view.getUint16(localOffset + 28, true);
      const dataStart = localOffset + 30 + lNameLen + lExtraLen;
      const slice = bytes.subarray(dataStart, dataStart + compSize);

      if (method === 0) {
        files[name] = slice;
      } else if (method === 8) {
        files[name] = await inflateRaw(slice);
      }
    }
    return files;
  }

  // ---- Lazy Vendor Loaders for Anki .apkg (sql.js + fzstd) ----

  const loadedScripts = {};
  let sqlPromise = null;

  function loadScriptOnce(src) {
    if (loadedScripts[src]) return loadedScripts[src];
    loadedScripts[src] = new Promise(function (resolve, reject) {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = function () { reject(new Error('Failed to load ' + src)); };
      document.head.appendChild(s);
    });
    return loadedScripts[src];
  }

  async function getSqlJs() {
    if (!sqlPromise) {
      sqlPromise = loadScriptOnce('./vendor/sql-wasm.js').then(function () {
        return global.initSqlJs({
          locateFile: function () { return './vendor/sql-wasm.wasm'; }
        });
      });
    }
    return sqlPromise;
  }

  async function getFzstd() {
    if (!global.fzstd) {
      await loadScriptOnce('./vendor/fzstd.umd.js');
    }
    return global.fzstd;
  }

  function ankiChecksum(str) {
    // Numeric prefix hash compatible with Anki field checksums
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  async function exportApkgBytes(deck) {
    const SQL = await getSqlJs();
    const db = new SQL.Database();
    const nowSec = Math.floor(Date.now() / 1000);
    const nowMs = Date.now();
    const deckId = Math.max(1000000000, nowMs);
    const modelId = deckId + 1;

    db.run(
      'CREATE TABLE col (id integer primary key, crt integer not null, mod integer not null, scm integer not null, ver integer not null, dty integer not null, usn integer not null, ls integer not null, conf text not null, models text not null, decks text not null, dconf text not null, tags text not null);' +
      'CREATE TABLE notes (id integer primary key, guid text not null, mid integer not null, mod integer not null, usn integer not null, tags text not null, flds text not null, sfld text not null, csum integer not null, flags integer not null, data text not null);' +
      'CREATE TABLE cards (id integer primary key, nid integer not null, did integer not null, ord integer not null, mod integer not null, usn integer not null, type integer not null, queue integer not null, due integer not null, ivl integer not null, factor integer not null, reps integer not null, lapses integer not null, left integer not null, odue integer not null, odid integer not null, flags integer not null, data text not null);' +
      'CREATE TABLE revlog (id integer primary key, cid integer not null, usn integer not null, ease integer not null, ivl integer not null, lastIvl integer not null, factor integer not null, time integer not null, type integer not null);' +
      'CREATE TABLE graves (usn integer not null, oid integer not null, type integer not null);'
    );

    const models = {};
    models[String(modelId)] = {
      id: modelId,
      name: 'Sseuk Basic',
      type: 0,
      mod: nowSec,
      usn: -1,
      sortf: 0,
      did: deckId,
      tmpls: [{
        name: 'Card 1',
        ord: 0,
        qfmt: '{{Front}}',
        afmt: '{{FrontSide}}<hr id=answer>{{Back}}{{#Hint}}<br><small>{{Hint}}</small>{{/Hint}}{{#Notes}}<br><small>{{Notes}}</small>{{/Notes}}',
        bqfmt: '',
        bafmt: '',
        did: null
      }],
      flds: [
        { name: 'Front', ord: 0, sticky: false, rtl: false, font: 'Arial', size: 20 },
        { name: 'Back', ord: 1, sticky: false, rtl: false, font: 'Arial', size: 20 },
        { name: 'Hint', ord: 2, sticky: false, rtl: false, font: 'Arial', size: 16 },
        { name: 'Notes', ord: 3, sticky: false, rtl: false, font: 'Arial', size: 14 }
      ],
      css: '.card { font-family: arial; font-size: 20px; text-align: center; color: black; background-color: white; }',
      latexPre: '',
      latexPost: '',
      req: [[0, 'any', [0]]]
    };

    const decks = {};
    decks['1'] = { id: 1, name: 'Default', mod: nowSec, usn: -1, lrnToday: [0, 0], revToday: [0, 0], newToday: [0, 0], timeToday: [0, 0], collapsed: false, desc: '', dyn: 0, conf: 1 };
    decks[String(deckId)] = { id: deckId, name: deck.title || 'Sseuk Deck', mod: nowSec, usn: -1, lrnToday: [0, 0], revToday: [0, 0], newToday: [0, 0], timeToday: [0, 0], collapsed: false, desc: '', dyn: 0, conf: 1 };

    const dconf = {
      '1': {
        id: 1, name: 'Default', mod: 0, usn: 0, maxTaken: 60, autoplay: true, timer: 0, replayq: true,
        new: { bury: true, delays: [1, 10], initialFactor: 2500, ints: [1, 4, 7], order: 1, perDay: 20 },
        rev: { bury: true, ease4: 1.3, fuzz: 0.05, ivlFct: 1, maxIvl: 36500, minSpace: 1, perDay: 200 },
        lapse: { delays: [10], leechAction: 0, leechFails: 8, minInt: 1, mult: 0 }
      }
    };

    const conf = { activeDecks: [deckId], curDeck: deckId, newSpread: 0, collapseTime: 1200, timeLim: 0, estTimes: true, dueCounts: true, curModel: String(modelId), nextPos: 1, sortType: 'noteFld', sortBackwards: false, addToCur: true };

    db.run(
      'INSERT INTO col VALUES (1, ?, ?, ?, 11, 0, 0, 0, ?, ?, ?, ?, "{}")',
      [nowSec, nowMs, nowMs, JSON.stringify(conf), JSON.stringify(models), JSON.stringify(decks), JSON.stringify(dconf)]
    );

    const insNote = db.prepare('INSERT INTO notes VALUES (?, ?, ?, ?, -1, ?, ?, ?, ?, 0, "")');
    const insCard = db.prepare('INSERT INTO cards VALUES (?, ?, ?, 0, ?, -1, 0, 0, ?, 0, 2500, 0, 0, 0, 0, 0, 0, "")');

    (deck.cards || []).forEach(function (c, i) {
      const nid = nowMs + i * 2 + 10;
      const cid = nid + 1;
      const guid = uid('g');
      const flds = [c.front || '', c.back || '', c.hint || '', c.notes || c.example || ''].join('\x1f');
      const tags = (c.tags && c.tags.length) ? (' ' + c.tags.join(' ') + ' ') : '';
      insNote.run([nid, guid, modelId, nowSec, tags, flds, c.front || '', ankiChecksum(c.front || '')]);
      insCard.run([cid, nid, deckId, nowSec, i + 1]);
    });

    insNote.free();
    insCard.free();

    const dbBytes = db.export();
    db.close();

    return buildZip([
      { name: 'collection.anki2', data: dbBytes },
      { name: 'media', data: '{}' }
    ]);
  }

  async function importApkgBytes(uint8Array, filename) {
    const files = await readZip(uint8Array);
    let dbBytes = null;
    if (files['collection.anki21b']) {
      const fz = await getFzstd();
      dbBytes = fz.decompress(files['collection.anki21b']);
    } else if (files['collection.anki21']) {
      dbBytes = files['collection.anki21'];
    } else if (files['collection.anki2']) {
      dbBytes = files['collection.anki2'];
    }
    if (!dbBytes) {
      throw new Error('Could not find Anki collection inside .apkg');
    }

    const SQL = await getSqlJs();
    const db = new SQL.Database(dbBytes);
    let deckTitle = String(filename || 'Imported Anki Deck').replace(/\.apkg$/i, '');

    try {
      const colRes = db.exec('SELECT decks FROM col LIMIT 1');
      if (colRes.length && colRes[0].values.length) {
        const decksObj = JSON.parse(colRes[0].values[0][0] || '{}');
        const names = Object.keys(decksObj)
          .map(function (k) { return decksObj[k] && decksObj[k].name; })
          .filter(function (n) { return n && n !== 'Default'; });
        if (names.length) deckTitle = names[0].split('::').pop();
      }
    } catch (_) {}

    const notesRes = db.exec('SELECT id, flds, tags FROM notes');
    const cards = [];
    if (notesRes.length && notesRes[0].values.length) {
      notesRes[0].values.forEach(function (row) {
        const rawFields = String(row[1] || '').split('\x1f');
        const front = stripHtmlKeepCloze(rawFields[0] || '');
        const back = stripHtmlKeepCloze(rawFields[1] || '');
        const hint = stripHtmlKeepCloze(rawFields[2] || '');
        const notes = stripHtmlKeepCloze(rawFields[3] || '');
        if (!front && !back) return;
        if (front.indexOf('Please update to the latest Anki version') >= 0) return;
        cards.push(normalizeCardInput({
          front: front,
          back: back || front,
          hint: hint,
          notes: notes,
          tags: String(row[2] || '').trim()
        }));
      });
    }
    db.close();

    if (!cards.length) throw new Error('No cards found in .apkg');
    return {
      title: deckTitle,
      kind: 'language',
      langId: 'es',
      cards: cards
    };
  }

  function triggerDownload(data, filename, mime) {
    const blob = data instanceof Blob ? data : new Blob([data], { type: mime || 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 500);
  }

  const STARTER_DECKS = {
    ja: {
      id: 'starter-ja',
      title: 'Japanese Daily Starter',
      kind: 'language',
      langId: 'ja',
      cards: [
        { id: 'st-ja-01', front: 'おはようございます', back: 'Good morning (polite)', hint: 'o-ha-you go-za-i-ma-su', example: 'おはようございます！今日も頑張りましょう。', notes: 'Casual with friends: おはよう！' },
        { id: 'st-ja-02', front: 'ありがとうございます', back: 'Thank you very much', hint: 'a-ri-ga-tou go-za-i-ma-su', example: '手伝ってくれてありがとうございます。', notes: 'Casual: ありがとう' },
        { id: 'st-ja-03', front: 'すみません', back: 'Excuse me / Sorry', hint: 'su-mi-ma-sen', example: 'すみません、駅はどこですか？', notes: 'Used to call staff, apologize lightly, or squeeze past.' },
        { id: 'st-ja-04', front: 'お願いします', back: 'Please (requesting)', hint: 'o-ne-ga-i shi-ma-su', example: 'お水をお願いします。', notes: 'Essential when ordering food or drinks.' },
        { id: 'st-ja-05', front: 'これください', back: 'This one, please', hint: 'ko-re ku-da-sa-i', example: 'すみません、これください。', notes: 'Pointing + これください works everywhere.' },
        { id: 'st-ja-06', front: 'いくらですか', back: 'How much is it?', hint: 'i-ku-ra de-su ka', example: 'このバッグはいくらですか。', notes: 'いくら = how much.' },
        { id: 'st-ja-07', front: 'おいしい！', back: 'Delicious!', hint: 'o-i-shi-i', example: 'このラーメン、本当においしい！', notes: 'Polite: おいしいです。' },
        { id: 'st-ja-08', front: '大丈夫です', back: 'It’s okay / No thanks', hint: 'da-i-jou-bu de-su', example: '袋は大丈夫です。', notes: 'Also means "I don’t need a bag" at convenience stores!' },
        { id: 'st-ja-09', front: 'わかりました', back: 'Got it / Understood', hint: 'wa-ka-ri-ma-shi-ta', example: 'はい、わかりました。', notes: 'Casual: わかった！' },
        { id: 'st-ja-10', front: 'わかりません', back: 'I don’t understand', hint: 'wa-ka-ri-ma-sen', example: 'すみません、ちょっとわかりません。', notes: 'Soften with ちょっと (a little).' },
        { id: 'st-ja-11', front: 'トイレはどこですか', back: 'Where is the restroom?', hint: 'to-i-re wa do-ko de-su ka', example: 'すみません、トイレはどこですか。', notes: 'どこ = where.' },
        { id: 'st-ja-12', front: 'お会計お願いします', back: 'Check, please', hint: 'o-ka-i-kei o-ne-ga-i shi-ma-su', example: 'すみません、お会計お願いします。', notes: 'Pay at the register at most Japanese cafes.' },
        { id: 'st-ja-13', front: '持ち帰り', back: 'Takeout / To go', hint: 'mo-chi-ka-e-ri', example: '持ち帰りでお願いします。', notes: 'Dine in = 店内 (tennai).' },
        { id: 'st-ja-14', front: '電車', back: 'Train', hint: 'den-sha', example: '次の電車に乗ります。', notes: 'Subway = 地下鉄 (chikatetsu).' },
        { id: 'st-ja-15', front: '出口', back: 'Exit', hint: 'de-gu-chi', example: '東口から出ましょう。', notes: 'Entrance = 入口 (iriguchi).' },
        { id: 'st-ja-16', front: 'すごい！', back: 'Amazing! / Wow!', hint: 'su-go-i', example: 'えっ、すごいですね！', notes: 'Universal positive reaction.' },
        { id: 'st-ja-17', front: '本当ですか', back: 'Really? / Seriously?', hint: 'hon-tou de-su ka', example: 'え、本当ですか？', notes: 'Casual: 本当？ (hontou?)' },
        { id: 'st-ja-18', front: '眠い', back: 'Sleepy', hint: 'ne-mu-i', example: '今日はちょっと眠いです。', notes: 'Tired = 疲れた (tsukareta).' },
        { id: 'st-ja-19', front: 'またね', back: 'See you later! (casual)', hint: 'ma-ta ne', example: 'じゃあ、また明日ね！', notes: 'Polite: また今度 (mata kondo).' },
        { id: 'st-ja-20', front: 'おやすみなさい', back: 'Good night', hint: 'o-ya-su-mi-na-sa-i', example: 'おやすみなさい、いい夢を。', notes: 'Casual: おやすみ！' }
      ]
    },
    'zh-Hans': {
      id: 'starter-zh-Hans',
      title: 'Mandarin Daily Starter',
      kind: 'language',
      langId: 'zh-Hans',
      cards: [
        { id: 'st-zh-01', front: '你好', back: 'Hello', hint: 'nǐ hǎo', example: '你好，很高兴认识你！', notes: 'Two 3rd tones in a row: first shifts to 2nd tone (ní hǎo).' },
        { id: 'st-zh-02', front: '谢谢', back: 'Thank you', hint: 'xiè xie', example: '谢谢你的帮忙！', notes: 'Polite reply: 不客气 (bú kèqi).' },
        { id: 'st-zh-03', front: '不好意思', back: 'Excuse me / Sorry (light)', hint: 'bù hǎo yì si', example: '不好意思，借过一下。', notes: 'Natural everyday "excuse me" in shops and crowds.' },
        { id: 'st-zh-04', front: '没关系', back: 'It’s okay / No problem', hint: 'méi guān xi', example: '没关系，别担心。', notes: 'Standard warm reply to an apology.' },
        { id: 'st-zh-05', front: '我要这个', back: 'I want this one', hint: 'wǒ yào zhè ge', example: '我要这个冰美式。', notes: 'Measure word 个 (ge) works naturally when pointing.' },
        { id: 'st-zh-06', front: '多少钱？', back: 'How much is it?', hint: 'duō shao qián', example: '请问，这杯多少钱？', notes: 'Add 请问 (qǐngwèn) at the start to be extra polite.' },
        { id: 'st-zh-07', front: '太好吃了！', back: 'So delicious!', hint: 'tài hǎo chī le', example: '这家店的饺子太好吃了！', notes: '太...了 frames enthusiastic compliments.' },
        { id: 'st-zh-08', front: '买单', back: 'Check / Bill, please', hint: 'mǎi dān', example: '服务员，买单！', notes: 'Service staff are called 服务员 (fúwùyuán).' },
        { id: 'st-zh-09', front: '打包', back: 'To go / Doggy bag', hint: 'dǎ bāo', example: '吃不完，帮我打包吧。', notes: 'Literally "tie into a parcel".' },
        { id: 'st-zh-10', front: '洗手间在哪儿？', back: 'Where is the restroom?', hint: 'xǐ shǒu jiān zài nǎr', example: '请问洗手间在哪儿？', notes: 'Southern China often says 在哪里 (zài nǎlǐ).' },
        { id: 'st-zh-11', front: '地铁站', back: 'Subway station', hint: 'dì tiě zhàn', example: '最近的地铁站在前面。', notes: '地铁 = underground iron.' },
        { id: 'st-zh-12', front: '出口', back: 'Exit', hint: 'chū kǒu', example: '从B出口出去。', notes: 'Entrance = 入口 (rù kǒu).' },
        { id: 'st-zh-13', front: '听不懂', back: 'I don’t understand (hearing)', hint: 'tīng bù dǒng', example: '不好意思，我听不懂。', notes: 'Can’t read it = 看不懂 (kàn bù dǒng).' },
        { id: 'st-zh-14', front: '慢慢说', back: 'Speak slowly', hint: 'màn man shuō', example: '请慢慢说，我在学中文。', notes: 'Doubling adjectives adds warmth.' },
        { id: 'st-zh-15', front: '真的吗？', back: 'Really? / For real?', hint: 'zhēn de ma', example: '真的吗？太棒了！', notes: '太棒了 = Awesome!' },
        { id: 'st-zh-16', front: '累死了', back: 'Exhausted (lit. tired to death)', hint: 'lèi sǐ le', example: '今天上班累死了。', notes: 'Verb + 死了 is super common natural emphasis.' },
        { id: 'st-zh-17', front: '冰美式', back: 'Iced Americano', hint: 'bīng měi shì', example: '我要一杯大杯冰美式。', notes: '杯 (bēi) is the measure word for cups.' },
        { id: 'st-zh-18', front: '一本书', back: 'One book', hint: 'yì běn shū', example: '桌子上有一本书。', notes: 'Bound items take 本 (běn) instead of 个.' },
        { id: 'st-zh-19', front: '明天见', back: 'See you tomorrow', hint: 'míng tiān jiàn', example: '拜拜，明天见！', notes: 'See you later = 回头见 (huítóu jiàn).' },
        { id: 'st-zh-20', front: '加油！', back: 'You got this! / Keep going!', hint: 'jiā yóu', example: '考试加油！', notes: 'Literally "add oil/fuel" — universal cheer.' }
      ]
    },
    es: {
      id: 'starter-es',
      title: 'Spanish Daily Starter',
      kind: 'language',
      langId: 'es',
      cards: [
        { id: 'st-es-01', front: 'Buenos días', back: 'Good morning', hint: 'BWEH-nos DEE-as', example: '¡Buenos días! ¿Cómo amaneciste?', notes: 'Afternoon: Buenas tardes; Night: Buenas noches.' },
        { id: 'st-es-02', front: 'Muchas gracias', back: 'Thank you very much', hint: 'MOO-chas GRAH-syas', example: 'Muchas gracias por tu ayuda.', notes: 'Warm reply: De nada / Con gusto.' },
        { id: 'st-es-03', front: 'Disculpa / Perdón', back: 'Excuse me / Sorry', hint: 'dees-KOOL-pa', example: 'Disculpa, ¿puedo pasar?', notes: 'Formal: Disculpe.' },
        { id: 'st-es-04', front: 'Por favor', back: 'Please', hint: 'por fa-VOR', example: 'Un café con leche, por favor.', notes: 'Put it at the end of any request.' },
        { id: 'st-es-05', front: 'La cuenta, por favor', back: 'The check, please', hint: 'la KWEN-ta', example: '¿Me trae la cuenta, por favor?', notes: 'Polite way to ask for the bill.' },
        { id: 'st-es-06', front: '¿Cuánto cuesta?', back: 'How much does it cost?', hint: 'KWAN-to KWES-ta', example: '¿Cuánto cuesta esta camiseta?', notes: 'Plural: ¿Cuánto cuestan?' },
        { id: 'st-es-07', front: '¡Qué rico!', back: 'How delicious!', hint: 'keh REE-ko', example: '¡Qué rico está este pan!', notes: 'Uses estar for food tasting good right now!' },
        { id: 'st-es-08', front: 'No hay problema', back: 'No problem', hint: 'no eye pro-BLEH-ma', example: 'Claro, no hay problema.', notes: 'Remember: el problema is masculine (-ma Greek root).' },
        { id: 'st-es-09', front: '¿Dónde está el baño?', back: 'Where is the restroom?', hint: 'DON-deh es-TA el BAH-nyo', example: 'Disculpe, ¿dónde está el baño?', notes: 'Physical location always uses estar.' },
        { id: 'st-es-10', front: 'Para llevar', back: 'To go / Takeout', hint: 'PA-ra yeh-VAR', example: 'Dos tacos para llevar, por favor.', notes: 'For here: Para comer aquí.' },
        { id: 'st-es-11', front: 'No entiendo', back: 'I don’t understand', hint: 'no en-TYEN-do', example: 'Perdón, no entiendo bien.', notes: 'Stem-changing verb: entender (e → ie).' },
        { id: 'st-es-12', front: 'Más despacio, por favor', back: 'More slowly, please', hint: 'mas des-PA-syo', example: '¿Puedes hablar más despacio?', notes: 'Super handy with fast native speakers.' },
        { id: 'st-es-13', front: 'Estoy cansado', back: 'I’m tired', hint: 'es-TOY kan-SA-do', example: 'Hoy estoy muy cansado.', notes: 'Feminine: estoy cansada.' },
        { id: 'st-es-14', front: '¿En serio?', back: 'Seriously? / For real?', hint: 'en SEH-ryo', example: '¿En serio? ¡No me digas!', notes: 'Natural everyday reaction.' },
        { id: 'st-es-15', front: '¡Qué padre! / ¡Qué guay!', back: 'How cool!', hint: 'keh PAH-dreh', example: '¡Qué padre está tu chaqueta!', notes: 'Qué padre (MX) · Qué guay (ES) · Qué chévere (CO/VE).' },
        { id: 'st-es-16', front: 'Tengo hambre', back: 'I’m hungry (lit. I have hunger)', hint: 'TEN-go AM-breh', example: 'Tengo mucha hambre ya.', notes: 'Spanish uses tener (to have) for hunger, thirst, cold.' },
        { id: 'st-es-17', front: 'La salida', back: 'The exit', hint: 'la sa-LEE-da', example: 'La salida del metro está allá.', notes: 'Entrance = La entrada.' },
        { id: 'st-es-18', front: '¡Salud!', back: 'Cheers! / Bless you!', hint: 'sa-LOOD', example: '¡Salud por las vacaciones!', notes: 'Used both for toasting and sneezes.' },
        { id: 'st-es-19', front: 'Nos vemos luego', back: 'See you later', hint: 'nos VEH-mos LWEH-go', example: '¡Chao, nos vemos luego!', notes: 'See you tomorrow: Hasta mañana.' },
        { id: 'st-es-20', front: '¡Ánimo!', back: 'You got this! / Cheer up!', hint: 'AH-nee-mo', example: '¡Ánimo con el examen!', notes: 'Warm encouragement.' }
      ]
    },
    fr: {
      id: 'starter-fr',
      title: 'French Daily Starter',
      kind: 'language',
      langId: 'fr',
      cards: [
        { id: 'st-fr-01', front: 'Bonjour !', back: 'Hello / Good day', hint: 'bon-ZHOOR', example: 'Bonjour madame, ça va ?', notes: 'Always greet shopkeepers with Bonjour before asking anything!' },
        { id: 'st-fr-02', front: 'Merci beaucoup', back: 'Thank you very much', hint: 'mer-SEE bo-KOO', example: 'Merci beaucoup pour votre aide.', notes: 'Reply: De rien / Je vous en prie.' },
        { id: 'st-fr-03', front: 'Excusez-moi', back: 'Excuse me (polite)', hint: 'ex-kyoo-zay MWAH', example: 'Excusez-moi, où est le métro ?', notes: 'Informal: Pardon / Excuse-moi.' },
        { id: 'st-fr-04', front: 'S’il vous plaît', back: 'Please (polite)', hint: 'seel voo PLEH', example: 'Un croissant, s’il vous plaît.', notes: 'Shortened in texting to "svp".' },
        { id: 'st-fr-05', front: 'L’addition, s’il vous plaît', back: 'The check, please', hint: 'la-dee-SYON', example: 'Pardon, l’addition, s’il vous plaît.', notes: 'Waiters won’t bring the bill until you ask.' },
        { id: 'st-fr-06', front: 'C’est combien ?', back: 'How much is it?', hint: 'seh kom-BYAN', example: 'Cette baguette, c’est combien ?', notes: 'Polite & natural in markets and bakeries.' },
        { id: 'st-fr-07', front: 'C’est délicieux !', back: 'It’s delicious!', hint: 'seh day-lee-SYUH', example: 'Ce pain au chocolat est délicieux !', notes: 'Casual: C’est trop bon !' },
        { id: 'st-fr-08', front: 'Pas de problème', back: 'No problem', hint: 'pah duh pro-BLEM', example: 'Oui, pas de problème !', notes: 'Also: Ça marche ! (Sounds good / works for me!).' },
        { id: 'st-fr-09', front: 'Où sont les toilettes ?', back: 'Where is the restroom?', hint: 'oo son leh twa-LET', example: 'Excusez-moi, où sont les toilettes ?', notes: 'Les toilettes is always plural in French.' },
        { id: 'st-fr-10', front: 'À emporter', back: 'To go / Takeaway', hint: 'ah om-por-TAY', example: 'Un café allongé à emporter.', notes: 'For here: Sur place.' },
        { id: 'st-fr-11', front: 'Je ne comprends pas', back: 'I don’t understand', hint: 'zhuh nuh kom-pron PAH', example: 'Désolé, je ne comprends pas.', notes: 'Spoken fast, "ne" often drops: je comprends pas.' },
        { id: 'st-fr-12', front: 'Plus lentement, s’il vous plaît', back: 'More slowly, please', hint: 'ploo lont-MON', example: 'Pouvez-vous parler plus lentement ?', notes: 'Softens any conversation.' },
        { id: 'st-fr-13', front: 'Je suis fatigué(e)', back: 'I’m tired', hint: 'zhuh swee fa-tee-GAY', example: 'Je suis un peu fatigué aujourd’hui.', notes: 'Add silent -e in writing if feminine.' },
        { id: 'st-fr-14', front: 'Vraiment ?', back: 'Really?', hint: 'vreh-MON', example: 'Vraiment ? C’est incroyable !', notes: 'Casual: Sérieux ?' },
        { id: 'st-fr-15', front: 'C’est génial !', back: 'That’s awesome!', hint: 'seh zhay-NYAL', example: 'On part vendredi ? C’est génial !', notes: 'Also: Trop bien !' },
        { id: 'st-fr-16', front: 'J’ai faim', back: 'I’m hungry (lit. I have hunger)', hint: 'zhay FAN', example: 'J’ai très faim maintenant.', notes: 'Uses avoir (j’ai), just like Spanish.' },
        { id: 'st-fr-17', front: 'La sortie', back: 'The exit', hint: 'la sor-TEE', example: 'La sortie est juste à droite.', notes: 'Watch for blue Sortie signs in Paris Metro.' },
        { id: 'st-fr-18', front: 'Santé !', back: 'Cheers!', hint: 'son-TAY', example: 'À la tienne, santé !', notes: 'Literally "health!".' },
        { id: 'st-fr-19', front: 'À bientôt !', back: 'See you soon!', hint: 'ah byan-TOH', example: 'Bonne journée, à bientôt !', notes: 'See you tomorrow: À demain !' },
        { id: 'st-fr-20', front: 'Bon courage !', back: 'Good luck / You got this!', hint: 'bon koo-RAZH', example: 'Bon courage pour ton examen !', notes: 'Said before work, exams, or tough tasks.' }
      ]
    }
  };

  function getStarterDeck(langId) {
    return STARTER_DECKS[langId] || null;
  }

  function parseQuickPaste(rawText, title, langId) {
    const lines = String(rawText || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (!lines.length) throw new Error('Paste at least 1 line first');
    const cards = [];
    const sepRe = /\s*(?:\t|\s+—\s+|\s+–\s+|\s+-\s+|\s+:\s+|\s+=\s+|\s*\|\s*)\s*/;
    let hasDelimited = lines.some(function (l) { return sepRe.test(l); });

    if (hasDelimited) {
      lines.forEach(function (line) {
        const parts = line.split(sepRe);
        const front = stripHtmlKeepCloze(parts[0] || '');
        const back = stripHtmlKeepCloze(parts.slice(1).join(' · ') || '');
        if (front && back) {
          cards.push(normalizeCardInput({ front: front, back: back, hint: '', example: '', notes: '', tags: ['pasted'] }));
        }
      });
    } else if (lines.length >= 2) {
      for (let i = 0; i + 1 < lines.length; i += 2) {
        cards.push(normalizeCardInput({
          front: stripHtmlKeepCloze(lines[i]),
          back: stripHtmlKeepCloze(lines[i + 1]),
          hint: '',
          example: '',
          notes: '',
          tags: ['pasted']
        }));
      }
    }

    if (!cards.length) throw new Error('Could not parse pairs (use "word - meaning" per line)');
    return {
      title: String(title || '').trim() || 'Quick Paste Deck',
      kind: 'language',
      langId: langId || 'ko',
      cards: cards
    };
  }

  function encodeDeckShareHash(deck) {
    if (!deck || !Array.isArray(deck.cards) || !deck.cards.length) {
      throw new Error('Deck has no cards to share');
    }
    const compact = {
      t: String(deck.title || 'Shared Deck').slice(0, 60),
      l: deck.langId || 'es',
      c: deck.cards.slice(0, 40).map(function (c) {
        const item = [c.front || '', c.back || ''];
        if (c.hint || c.example || c.notes) item.push(c.hint || '');
        if (c.example || c.notes) item.push(c.example || '');
        if (c.notes) item.push(c.notes || '');
        return item;
      })
    };
    const json = JSON.stringify(compact);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    const b64url = btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    return '#deck=' + b64url;
  }

  function decodeDeckShareHash(hashStr) {
    const raw = String(hashStr || '').trim();
    const idx = raw.indexOf('deck=');
    if (idx === -1) return null;
    let b64 = raw.slice(idx + 5).split('&')[0].replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || !Array.isArray(parsed.c) || !parsed.c.length) {
      throw new Error('Invalid shared deck link');
    }
    return {
      title: String(parsed.t || 'Shared Deck'),
      kind: 'language',
      langId: String(parsed.l || 'es'),
      cards: parsed.c.map(function (row) {
        return normalizeCardInput({
          front: row[0] || '',
          back: row[1] || '',
          hint: row[2] || '',
          example: row[3] || '',
          notes: row[4] || '',
          tags: ['shared']
        });
      }).filter(function (c) { return c.front && c.back; })
    };
  }

  global.SseukDecks = {
    SAMPLE_LANGUAGE_DECK: SAMPLE_LANGUAGE_DECK,
    STARTER_DECKS: STARTER_DECKS,
    getStarterDeck: getStarterDeck,
    parseQuickPaste: parseQuickPaste,
    encodeDeckShareHash: encodeDeckShareHash,
    decodeDeckShareHash: decodeDeckShareHash,
    parseCloze: parseCloze,
    getDecks: getDecks,
    getDeck: getDeck,
    createDeck: createDeck,
    updateDeck: updateDeck,
    deleteDeck: deleteDeck,
    addCard: addCard,
    updateCard: updateCard,
    deleteCard: deleteCard,
    toPlayableCard: toPlayableCard,
    getPlayableCardsForDeck: getPlayableCardsForDeck,
    findCustomCardById: findCustomCardById,
    exportJson: exportJson,
    importJson: importJson,
    exportCsv: exportCsv,
    parseCsvOrTsv: parseCsvOrTsv,
    exportApkgBytes: exportApkgBytes,
    importApkgBytes: importApkgBytes,
    triggerDownload: triggerDownload
  };
})(window);
