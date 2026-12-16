// Sseuk (쓱) — Generalized Custom Decks + JSON / CSV / Anki .apkg Engine
(function (global) {
  'use strict';

  const ENABLE_GENERAL_DECKS = false;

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

  const SAMPLE_GENERAL_DECK = {
    title: 'World & Science Trivia',
    kind: 'general',
    langId: '',
    cards: [
      {
        front: '{{c1::Mitochondria}} generate most of a cell\'s ATP.',
        back: 'Mitochondria (the powerhouse of the cell)',
        hint: 'Cell Biology',
        example: 'ATP = adenosine triphosphate',
        notes: 'Cloze cards automatically mask {{c1::...}} on the front and highlight the answer on reveal.',
        tags: ['biology', 'cloze']
      },
      {
        front: 'What is the HTTP status code for "Not Found"?',
        back: '404',
        hint: 'Web Fundamentals',
        example: '200 OK · 301 Redirect · 404 Not Found · 500 Server Error',
        notes: '4xx codes indicate client-side request errors.',
        tags: ['cs', 'web']
      },
      {
        front: 'Which planet has the most moons in our solar system?',
        back: 'Saturn',
        hint: 'Astronomy',
        example: 'Over 140 confirmed moons, including Titan and Enceladus.',
        notes: 'Titan has a thick nitrogen-rich atmosphere and liquid methane lakes.',
        tags: ['space']
      },
      {
        front: 'Big-O time complexity of binary search on a sorted array?',
        back: 'O(log n)',
        hint: 'Algorithms',
        example: 'Halves the search interval on each comparison.',
        notes: 'Requires random access (array) and sorted order.',
        tags: ['cs', 'algorithms']
      },
      {
        front: 'What chemical element has the symbol Au?',
        back: 'Gold',
        hint: 'Chemistry',
        example: 'From Latin "aurum" (shining dawn).',
        notes: 'Atomic number 79.',
        tags: ['chemistry']
      },
      {
        front: 'In music, how many semitones are in a perfect fifth?',
        back: '7 semitones',
        hint: 'Music Theory',
        example: 'For example, C up to G.',
        notes: 'Frequency ratio is 3:2 in just intonation.',
        tags: ['music']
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
    const kind = ENABLE_GENERAL_DECKS
      ? (opts.kind === 'language' ? 'language' : 'general')
      : (opts.kind === 'general' && opts.allowGeneral ? 'general' : 'language');
    const deck = {
      id: opts.id || uid('deck'),
      title: String(opts.title || 'Untitled Deck').trim() || 'Untitled Deck',
      kind: kind,
      langId: kind === 'language' ? (opts.langId || 'es') : '',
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
    if (patch.kind !== undefined) deck.kind = patch.kind === 'language' ? 'language' : 'general';
    if (patch.langId !== undefined) deck.langId = deck.kind === 'language' ? patch.langId : '';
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
        kind: deck.kind || 'general',
        langId: deck.langId || '',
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
      kind: src.kind === 'language' ? 'language' : 'general',
      langId: src.langId || '',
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
      kind: ENABLE_GENERAL_DECKS ? 'general' : 'language',
      langId: ENABLE_GENERAL_DECKS ? '' : 'es',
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
      kind: ENABLE_GENERAL_DECKS ? 'general' : 'language',
      langId: ENABLE_GENERAL_DECKS ? '' : 'es',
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

  global.SseukDecks = {
    ENABLE_GENERAL_DECKS: ENABLE_GENERAL_DECKS,
    SAMPLE_LANGUAGE_DECK: SAMPLE_LANGUAGE_DECK,
    SAMPLE_GENERAL_DECK: SAMPLE_GENERAL_DECK,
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
