const searchForm = document.getElementById('searchForm');
const targetInput = document.getElementById('targetInput');
const weaponSlotEl = document.getElementById('weaponSlot');
const searchSuggestEl = document.getElementById('searchSuggest');
const refreshBtn = document.getElementById('refreshBtn');
const resultsEl = document.getElementById('results');
const subTitleEl = document.getElementById('subTitle');

function renderWeaponSlot(html) {
  if (!weaponSlotEl) return false;
  if (!html) {
    weaponSlotEl.innerHTML = '';
    if (weaponSlotEl.classList && typeof weaponSlotEl.classList.add === 'function') {
      weaponSlotEl.classList.add('hidden');
    }
    return true;
  }
  weaponSlotEl.innerHTML = html;
  if (weaponSlotEl.classList && typeof weaponSlotEl.classList.remove === 'function') {
    weaponSlotEl.classList.remove('hidden');
  }
  return true;
}


  const BASE_CHARACTER_LIST = [{"ko":"가넷","en":"Garnet","dakSlug":"Garnet"},{"ko":"나딘","en":"Nadine","dakSlug":"Nadine"},{"ko":"나타폰","en":"Nathapon","dakSlug":"Nathapon"},{"ko":"니아","en":"Nia","dakSlug":"NiaH","aliases":["NiaH"]},{"ko":"니키","en":"Nicky","dakSlug":"Nicky"},{"ko":"다니엘","en":"Daniel","dakSlug":"Daniel"},{"ko":"다르코","en":"Darko","dakSlug":"Darko"},{"ko":"데비&마를렌","en":"Debi & Marlene","dakSlug":"DebiMarlene","aliases":["뎁마","데비마를렌","데비","마를렌","DebiMarlene","Debi"]},{"ko":"띠아","en":"Tia","dakSlug":"Tia"},{"ko":"라우라","en":"Laura","dakSlug":"Laura"},{"ko":"레녹스","en":"Lenox","dakSlug":"Lenox"},{"ko":"레니","en":"Leni","dakSlug":"Leni"},{"ko":"레온","en":"Leon","dakSlug":"Leon"},{"ko":"로지","en":"Rozzi","dakSlug":"Rozzi"},{"ko":"루치아","en":"Lucia","dakSlug":"Lucia"},{"ko":"루크","en":"Luke","dakSlug":"Luke"},{"ko":"르노어","en":"Lenore","dakSlug":"Lenore"},{"ko":"리 다이린","en":"Li Dailin","dakSlug":"LiDailin","aliases":["리다이린","다이린","LiDailin"]},{"ko":"리오","en":"Rio","dakSlug":"Rio"},{"ko":"마르티나","en":"Martina","dakSlug":"Martina"},{"ko":"마이","en":"Mai","dakSlug":"Mai"},{"ko":"마커스","en":"Markus","dakSlug":"Markus"},{"ko":"매그너스","en":"Magnus","dakSlug":"Magnus"},{"ko":"메이사","en":"Meisa","dakSlug":"Meissa","aliases":["Meissa"]},{"ko":"미르카","en":"Mirka","dakSlug":"Mirka"},{"ko":"바냐","en":"Vanya","dakSlug":"Vanya"},{"ko":"바바라","en":"Barbara","dakSlug":"Barbara"},{"ko":"버니스","en":"Bernice","dakSlug":"Bernice","aliases":["베르니스"]},{"ko":"블레어","en":"Blair","dakSlug":"Blair"},{"ko":"비앙카","en":"Bianca","dakSlug":"Bianca"},{"ko":"비형","en":"Bihyeong","dakSlug":"Bihyung","aliases":["Bihyung"]},{"ko":"샬럿","en":"Charlotte","dakSlug":"Charlotte"},{"ko":"세레스","en":"Ceres","dakSlug":"Seres","aliases":["Seres"]},{"ko":"셀린","en":"Celine","dakSlug":"Celine"},{"ko":"쇼우","en":"Xiukai","dakSlug":"Xiukai"},{"ko":"쇼이치","en":"Shoichi","dakSlug":"Shoichi"},{"ko":"수아","en":"Sua","dakSlug":"Sua"},{"ko":"슈린","en":"Shurin","dakSlug":"Xuelin","aliases":["Xuelin"]},{"ko":"시셀라","en":"Sissela","dakSlug":"Sissela"},{"ko":"실비아","en":"Silvia","dakSlug":"Silvia"},{"ko":"아델라","en":"Adela","dakSlug":"Adela"},{"ko":"아드리아나","en":"Adriana","dakSlug":"Adriana"},{"ko":"아디나","en":"Adina","dakSlug":"Adina"},{"ko":"아르다","en":"Arda","dakSlug":"Arda"},{"ko":"아비게일","en":"Abigail","dakSlug":"Abigail"},{"ko":"아야","en":"Aya","dakSlug":"Aya"},{"ko":"아이솔","en":"Isol","dakSlug":"Isol"},{"ko":"아이작","en":"Isaac","dakSlug":"Isaac"},{"ko":"알렉스","en":"Alex","dakSlug":"Alex"},{"ko":"알론소","en":"Alonso","dakSlug":"Alonso"},{"ko":"얀","en":"Jan","dakSlug":"Jan"},{"ko":"에스텔","en":"Estelle","dakSlug":"Estelle"},{"ko":"에이든","en":"Aiden","dakSlug":"Aiden"},{"ko":"에키온","en":"Echion","dakSlug":"Echion"},{"ko":"엘레나","en":"Elena","dakSlug":"Elena"},{"ko":"엠마","en":"Emma","dakSlug":"Emma"},{"ko":"요한","en":"Johann","dakSlug":"Johann"},{"ko":"윌리엄","en":"William","dakSlug":"William"},{"ko":"유민","en":"Yumin","dakSlug":"Yumin"},{"ko":"유스티나","en":"Justyna","dakSlug":"Justyna"},{"ko":"유키","en":"Yuki","dakSlug":"Yuki"},{"ko":"이렘","en":"Irem","dakSlug":"Irem"},{"ko":"이바","en":"Eva","dakSlug":"Eva"},{"ko":"이슈트반","en":"Istvan","dakSlug":"Istvan"},{"ko":"이안","en":"Iaan","dakSlug":"Ian","aliases":["Ian"]},{"ko":"일레븐","en":"Eleven","dakSlug":"Eleven"},{"ko":"자히르","en":"Zahir","dakSlug":"Zahir"},{"ko":"재키","en":"Jackie","dakSlug":"Jackie"},{"ko":"제니","en":"Jenny","dakSlug":"Jenny"},{"ko":"츠바메","en":"Tsubame","dakSlug":"Tsubame"},{"ko":"카밀로","en":"Camilo","dakSlug":"Camilo"},{"ko":"카티야","en":"Katja","dakSlug":"Katja"},{"ko":"칼라","en":"Karla","dakSlug":"Karla"},{"ko":"캐시","en":"Cathy","dakSlug":"Cathy"},{"ko":"케네스","en":"Kenneth","dakSlug":"Kenneth"},{"ko":"코렐라인","en":"Coraline","dakSlug":"Coraline","aliases":["Correlline"]},{"ko":"크레이버","en":"Craver","dakSlug":"Craver"},{"ko":"클로에","en":"Chloe","dakSlug":"Chloe"},{"ko":"키아라","en":"Chiara","dakSlug":"Chiara"},{"ko":"타지아","en":"Tazia","dakSlug":"Tazia"},{"ko":"테오도르","en":"Theodore","dakSlug":"Theodore"},{"ko":"펜리르","en":"Fenrir","dakSlug":"Fenrir"},{"ko":"펠릭스","en":"Felix","dakSlug":"Felix"},{"ko":"프리야","en":"Priya","dakSlug":"Priya"},{"ko":"피오라","en":"Fiora","dakSlug":"Fiora"},{"ko":"피올로","en":"Piolo","dakSlug":"Piolo"},{"ko":"하트","en":"Hart","dakSlug":"Hart"},{"ko":"헤이즈","en":"Haze","dakSlug":"Haze"},{"ko":"헨리","en":"Henry","dakSlug":"Henry"},{"ko":"현우","en":"Hyunwoo","dakSlug":"Hyunwoo"},{"ko":"혜진","en":"Hyejin","dakSlug":"Hyejin"},{"ko":"히스이","en":"Hisui","dakSlug":"Hisui"}];
  let CHARACTER_LIST = BASE_CHARACTER_LIST.map((c) => Object.assign({}, c));
  const DYNAMIC_ROSTER_KEY = 'dak_dynamic_roster_v1';
  const ANALYSIS_CACHE_KEY = 'dak_analysis_cache_v1';
  const ANALYSIS_CACHE_PREFIX = 'dak_cache_v1_';
  const REFRESH_EPOCH_PREFIX = 'dak_epoch_v1_';
  const DYNAMIC_ROSTER_TTL_MS = 24 * 60 * 60 * 1000;
  const ANALYSIS_CACHE_TTL_MS = 3 * 60 * 1000;
  const memoryAnalysisCache = new Map();
  const rawAnalysisPoolCache = new Map();
  let dynamicRosterSyncedAt = 0;
  let dynamicRosterInFlight = null;
  const CHOSUNG_LIST = ['ㄱ','ㄲ','ㄴ','ㄷ','ㄸ','ㄹ','ㅁ','ㅂ','ㅃ','ㅅ','ㅆ','ㅇ','ㅈ','ㅉ','ㅊ','ㅋ','ㅌ','ㅍ','ㅎ'];
  const JONGSEONG_SPLIT = {
    1:'ㄱ',2:'ㄲ',3:'ㄱㅅ',4:'ㄴ',5:'ㄴㅈ',6:'ㄴㅎ',7:'ㄷ',
    8:'ㄹ',9:'ㄹㄱ',10:'ㄹㅁ',11:'ㄹㅂ',12:'ㄹㅅ',13:'ㄹㅌ',14:'ㄹㅍ',15:'ㄹㅎ',
    16:'ㅁ',17:'ㅂ',18:'ㅂㅅ',19:'ㅅ',20:'ㅆ',21:'ㅇ',22:'ㅈ',
    23:'ㅊ',24:'ㅋ',25:'ㅌ',26:'ㅍ',27:'ㅎ'
  };
  const JAMO_SET = new Set(CHOSUNG_LIST);

  function splitCamelCaseWords(str) {
    return String(str || '')
      .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function mergeDynamicCharacters(entries) {
    if (!Array.isArray(entries) || entries.length === 0) return false;
    let changed = false;
    const bySlug = new Map();
    for (const c of CHARACTER_LIST) {
      bySlug.set(compactCharText(c.dakSlug), c);
    }
    for (const raw of entries) {
      if (!raw || !raw.dakSlug) continue;
      const slug = String(raw.dakSlug).trim();
      if (!slug || /^(routes|tier|stats|ranking|items|all)$/i.test(slug)) continue;
      const key = compactCharText(slug);
      const koVal = String(raw.ko || '').trim();
      const enVal = String(raw.en || '').trim() || splitCamelCaseWords(slug);
      const existing = bySlug.get(key);
      if (existing) {
        if (koVal && !/[가-힣]/.test(existing.ko) && /[가-힣]/.test(koVal)) {
          existing.ko = koVal;
          changed = true;
        }
        if (koVal && koVal !== existing.ko && !(existing.aliases || []).includes(koVal)) {
          existing.aliases = (existing.aliases || []).concat([koVal]);
          changed = true;
        }
        if (enVal && enVal !== existing.en && !(existing.aliases || []).includes(enVal)) {
          existing.aliases = (existing.aliases || []).concat([enVal]);
          changed = true;
        }
      } else {
        const created = {
          ko: koVal || enVal || slug,
          en: enVal || slug,
          dakSlug: slug,
          aliases: []
        };
        if (enVal && compactCharText(enVal) !== compactCharText(slug)) {
          created.aliases.push(slug);
        }
        CHARACTER_LIST.push(created);
        bySlug.set(key, created);
        changed = true;
      }
    }
    return changed;
  }

  function extractDynamicCharactersFromDoc(doc, pageUrl) {
    if (!doc || !doc.querySelectorAll) return [];
    const found = new Map();
    const upsert = (slugRaw, koRaw, enRaw) => {
      const slug = String(slugRaw || '').trim();
      if (!slug || slug.length < 2 || !/^[A-Za-z][A-Za-z0-9_-]*$/.test(slug)) return;
      if (/^(routes|tier|stats|ranking|items|cobalt|rank|normal|all)$/i.test(slug)) return;
      const key = compactCharText(slug);
      const prev = found.get(key) || { dakSlug: slug, ko: '', en: splitCamelCaseWords(slug) };
      const koClean = String(koRaw || '').replace(/[\d.]+%/g, '').replace(/\s+/g, ' ').trim();
      const enClean = String(enRaw || '').replace(/\s+/g, ' ').trim();
      if (koClean && /[가-힣]/.test(koClean) && koClean.length <= 18 && !/^(랭크|코발트|일반|전체|루트|통계|개요|소개)$/.test(koClean)) {
        if (!prev.ko || !/[가-힣]/.test(prev.ko)) prev.ko = koClean;
      }
      if (enClean && /^[A-Za-z0-9\s&.'-]+$/.test(enClean) && enClean.length <= 28) {
        prev.en = enClean;
      }
      found.set(key, prev);
    };

    const charLinks = Array.from(doc.querySelectorAll('a[href*="/er/characters/"]'));
    for (const a of charLinks) {
      const href = a.getAttribute('href') || '';
      const m = href.match(/\/er\/characters\/([^/?#]+)/i);
      if (!m || !m[1]) continue;
      const slug = decodeURIComponent(m[1]).trim();
      const nameNode = a.querySelector && (a.querySelector('.character-name') || a.querySelector('span') || a.querySelector('p'));
      const imgNode = a.querySelector && a.querySelector('img[alt]');
      const textCand = (
        (nameNode && nameNode.textContent) ||
        (imgNode && imgNode.getAttribute('alt')) ||
        a.textContent ||
        ''
      ).replace(/[\d.]+%/g, '').replace(/\s+/g, ' ').trim();
      if (/[가-힣]/.test(textCand)) {
        upsert(slug, textCand, '');
      } else if (/^[A-Za-z\s&.'-]+$/.test(textCand)) {
        upsert(slug, '', textCand);
      } else {
        upsert(slug, '', '');
      }
    }

    const portraitImgs = Array.from(doc.querySelectorAll('img[src*="Char"], img[src*="character"]'));
    for (const img of portraitImgs) {
      const src = img.getAttribute('src') || '';
      const sm = src.match(/Char(?:Profile|acter)_([A-Za-z0-9]+)(?:_|\.)/i);
      if (!sm || !sm[1]) continue;
      const alt = (img.getAttribute('alt') || img.getAttribute('title') || '').trim();
      upsert(sm[1], /[가-힣]/.test(alt) ? alt : '', /^[A-Za-z\s&.'-]+$/.test(alt) ? alt : '');
    }

    if (pageUrl) {
      const pm = String(pageUrl).match(/\/er\/characters\/([^/?#]+)/i);
      if (pm && pm[1]) {
        const slug = decodeURIComponent(pm[1]).trim();
        const heading = doc.querySelector && (doc.querySelector('h1') || doc.querySelector('h2'));
        const hText = heading ? (heading.textContent || '').replace(/\s+/g, ' ').trim() : '';
        if (/[가-힣]/.test(hText) && hText.length <= 20) {
          const cleanKo = hText.replace(/^(?:단검|쌍검|양손검|도끼|글러브|톤파|방망이|채찍|투척|암기|활|석궁|권총|돌격\s*소총|저격총|망치|창|쌍절곤|레이피어|기타|카메라|아르카나|VF의수)\s+/, '').trim();
          upsert(slug, cleanKo || hText, '');
        }
      }
    }

    const nextScript = doc.querySelector && doc.querySelector('script#__NEXT_DATA__');
    if (nextScript && nextScript.textContent) {
      try {
        const json = JSON.parse(nextScript.textContent);
        const stack = [json];
        let visited = 0;
        while (stack.length > 0 && visited < 4000) {
          visited++;
          const node = stack.pop();
          if (!node || typeof node !== 'object') continue;
          if (Array.isArray(node)) {
            for (const it of node) stack.push(it);
            continue;
          }
          const slug = node.key || node.slug || node.englishName || node.enName || (typeof node.code === 'string' && /^[A-Za-z][A-Za-z0-9]+$/.test(node.code) ? node.code : '');
          const koName = node.koName || node.nameKo || node.koreanName || (typeof node.name === 'string' && /[가-힣]/.test(node.name) ? node.name : '');
          const enName = node.enName || node.nameEn || node.englishName || (typeof node.name === 'string' && /^[A-Za-z\s&.'-]+$/.test(node.name) ? node.name : '');
          if (slug && (koName || enName) && (node.characterCode !== undefined || node.weapons !== undefined || node.weaponTypes !== undefined || node.koName || node.nameKo)) {
            upsert(slug, koName, enName);
          }
          for (const k of Object.keys(node)) {
            if (node[k] && typeof node[k] === 'object') stack.push(node[k]);
          }
        }
      } catch (_e) {}
    }

    const list = Array.from(found.values());
    mergeDynamicCharacters(list);
    return list;
  }

  async function loadDynamicRosterFromStorage() {
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) return;
    try {
      const stored = await chrome.storage.local.get(DYNAMIC_ROSTER_KEY);
      const pack = stored && stored[DYNAMIC_ROSTER_KEY];
      if (pack && Array.isArray(pack.entries)) {
        mergeDynamicCharacters(pack.entries);
        dynamicRosterSyncedAt = pack.syncedAt || 0;
      }
    } catch (_e) {}
  }

  async function saveDynamicRosterToStorage(entries) {
    if (!Array.isArray(entries) || entries.length === 0) return;
    if (typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) return;
    try {
      const baseSlugs = new Set(BASE_CHARACTER_LIST.map((c) => compactCharText(c.dakSlug)));
      const extras = CHARACTER_LIST.filter((c) => !baseSlugs.has(compactCharText(c.dakSlug)) || (c.aliases && c.aliases.length > 0));
      await chrome.storage.local.set({
        [DYNAMIC_ROSTER_KEY]: { syncedAt: Date.now(), entries: extras.slice(0, 60) }
      });
      dynamicRosterSyncedAt = Date.now();
    } catch (_e) {}
  }

  async function refreshDynamicRosterFromDak(force) {
    if (!force && dynamicRosterSyncedAt && Date.now() - dynamicRosterSyncedAt < DYNAMIC_ROSTER_TTL_MS) {
      return false;
    }
    if (dynamicRosterInFlight) return dynamicRosterInFlight;
    dynamicRosterInFlight = (async () => {
      try {
        const doc = await fetchDoc('https://dak.gg/er/characters');
        if (!doc) return false;
        const found = extractDynamicCharactersFromDoc(doc, 'https://dak.gg/er/characters');
        if (found.length > 0) {
          await saveDynamicRosterToStorage(found);
          return true;
        }
      } catch (_e) {}
      return false;
    })();
    try {
      return await dynamicRosterInFlight;
    } finally {
      dynamicRosterInFlight = null;
    }
  }

  function compactCharText(input) {
    return String(input || '').toLowerCase().replace(/[\s&·\-_.,]+/g, '');
  }

  function extractHangulChosung(input) {
    let out = '';
    const str = String(input || '');
    for (let i = 0; i < str.length; i++) {
      const ch = str[i];
      const code = ch.charCodeAt(0);
      if (code >= 0xac00 && code <= 0xd7a3) {
        out += CHOSUNG_LIST[Math.floor((code - 0xac00) / 588)];
      } else if (JAMO_SET.has(ch)) {
        out += ch;
      } else if (!/[\s&·\-_.,]/.test(ch)) {
        out += ch.toLowerCase();
      }
    }
    return out;
  }

  function splitTrailingJongseong(compactQuery) {
    const variants = [compactQuery];
    if (!compactQuery) return variants;
    const lastCode = compactQuery.charCodeAt(compactQuery.length - 1);
    if (lastCode >= 0xac00 && lastCode <= 0xd7a3) {
      const offset = lastCode - 0xac00;
      const jongIndex = offset % 28;
      if (jongIndex > 0 && JONGSEONG_SPLIT[jongIndex]) {
        const baseChar = String.fromCharCode(lastCode - jongIndex);
        variants.push(compactQuery.slice(0, -1) + baseChar + JONGSEONG_SPLIT[jongIndex]);
      }
    }
    return variants;
  }

  function matchesMixedHangulPrefix(queryVariant, candidateCompact) {
    if (!queryVariant || queryVariant.length > candidateCompact.length) return false;
    for (let i = 0; i < queryVariant.length; i++) {
      const qc = queryVariant[i];
      const cc = candidateCompact[i];
      if (qc === cc) continue;
      if (JAMO_SET.has(qc)) {
        const cCode = cc.charCodeAt(0);
        if (cCode >= 0xac00 && cCode <= 0xd7a3) {
          const chosung = CHOSUNG_LIST[Math.floor((cCode - 0xac00) / 588)];
          if (chosung === qc) continue;
        }
      }
      return false;
    }
    return true;
  }

  function extractEnglishInitials(enName) {
    return splitCamelCaseWords(enName).split(/[\s&'\-]+/).filter(Boolean).map((p) => p[0].toLowerCase()).join('');
  }

  function scoreCharacterMatch(entry, rawQuery) {
    const trimmed = String(rawQuery || '').trim();
    if (!trimmed) return { score: 0 };
    const qCompact = compactCharText(trimmed);
    if (!qCompact) return { score: 0 };
    const qVariants = splitTrailingJongseong(qCompact);
    const qChosung = extractHangulChosung(trimmed);
    const koCompact = compactCharText(entry.ko);
    const enCompact = compactCharText(entry.en);
    const slugCompact = compactCharText(entry.dakSlug);
    const enInitials = extractEnglishInitials(entry.en || entry.dakSlug);
    const slugInitials = extractEnglishInitials(entry.dakSlug);
    const aliases = entry.aliases || [];
    let bestScore = 0;
    let matchedAlias = '';

    if (qCompact === koCompact || qCompact === enCompact || qCompact === slugCompact) {
      return { score: 1000 };
    }
    for (const alias of aliases) {
      if (qCompact === compactCharText(alias)) return { score: 980, matchedAlias: alias };
    }
    if (qChosung && qChosung === extractHangulChosung(entry.ko)) {
      bestScore = Math.max(bestScore, 920);
    }
    for (const alias of aliases) {
      const aliasCho = extractHangulChosung(alias);
      if (qChosung && aliasCho && qChosung === aliasCho && 910 > bestScore) {
        bestScore = 910;
        matchedAlias = alias;
      }
    }
    const enWords = splitCamelCaseWords(entry.en || entry.dakSlug).toLowerCase().split(/[\s&'\-]+/).filter(Boolean);
    if (koCompact.startsWith(qCompact) || enCompact.startsWith(qCompact) || slugCompact.startsWith(qCompact)) {
      bestScore = Math.max(bestScore, 820);
    } else if (/^[a-z]+$/.test(qCompact) && enWords.some((w) => w.startsWith(qCompact))) {
      bestScore = Math.max(bestScore, qCompact.length >= 2 ? 790 : 730);
    }
    for (const alias of aliases) {
      if (compactCharText(alias).startsWith(qCompact) && 800 > bestScore) {
        bestScore = 800;
        matchedAlias = alias;
      }
    }
    if ((enInitials || slugInitials) && /^[a-z]+$/.test(qCompact) && (enInitials.startsWith(qCompact) || slugInitials.startsWith(qCompact))) {
      bestScore = Math.max(bestScore, qCompact.length >= 2 ? 780 : 740);
    }
    for (const qVar of qVariants) {
      if (matchesMixedHangulPrefix(qVar, koCompact)) {
        bestScore = Math.max(bestScore, 760);
      }
      for (const alias of aliases) {
        if (matchesMixedHangulPrefix(qVar, compactCharText(alias)) && 750 > bestScore) {
          bestScore = 750;
          matchedAlias = alias;
        }
      }
    }
    if (qChosung) {
      if (extractHangulChosung(entry.ko).startsWith(qChosung)) {
        bestScore = Math.max(bestScore, 680);
      }
      for (const alias of aliases) {
        if (extractHangulChosung(alias).startsWith(qChosung) && 670 > bestScore) {
          bestScore = 670;
          matchedAlias = alias;
        }
      }
    }
    const isEnAlpha = /^[a-z]+$/.test(qCompact);
    if (
      koCompact.includes(qCompact) ||
      ((!isEnAlpha || qCompact.length >= 3) && (enCompact.includes(qCompact) || slugCompact.includes(qCompact)))
    ) {
      bestScore = Math.max(bestScore, 540);
    }
    for (const alias of aliases) {
      if (compactCharText(alias).includes(qCompact) && 520 > bestScore) {
        bestScore = 520;
        matchedAlias = alias;
      }
    }
    if (qChosung && qChosung.length >= 2 && extractHangulChosung(entry.ko).includes(qChosung)) {
      bestScore = Math.max(bestScore, 460);
    }
    return { score: bestScore, matchedAlias };
  }

  function searchCharacters(query, limit) {
    const maxLen = limit || 8;
    const trimmed = String(query || '').trim();
    if (!trimmed) {
      return CHARACTER_LIST.slice(0, maxLen).map((c) => Object.assign({}, c, { score: 1 }));
    }
    if (/^https?:\/\//i.test(trimmed) || trimmed.startsWith('dak.gg/')) {
      return [];
    }
    const out = [];
    for (const entry of CHARACTER_LIST) {
      const m = scoreCharacterMatch(entry, trimmed);
      if (m.score > 0) {
        out.push(Object.assign({}, entry, { score: m.score, matchedAlias: m.matchedAlias }));
      }
    }
    out.sort((a, b) => (b.score !== a.score ? b.score - a.score : a.ko.localeCompare(b.ko, 'ko')));
    return out.slice(0, maxLen);
  }

  function findCharacterEntry(raw) {
    const qCompact = compactCharText(raw);
    if (!qCompact) return null;
    for (const entry of CHARACTER_LIST) {
      if (
        compactCharText(entry.ko) === qCompact ||
        compactCharText(entry.en) === qCompact ||
        compactCharText(entry.dakSlug) === qCompact ||
        (entry.aliases || []).some((a) => compactCharText(a) === qCompact)
      ) {
        return entry;
      }
    }
    const matches = searchCharacters(raw, 1);
    if (matches.length > 0 && matches[0].score >= 650) {
      return matches[0];
    }
    return null;
  }

  function normalizeChar(raw) {
    const t = String(raw || '').trim();
    if (!t) return '';
    const matched = findCharacterEntry(t);
    if (matched) return matched.dakSlug;
    return t.charAt(0).toUpperCase() + t.slice(1);
  }

  function extractCharacterFromInputOrUrl(rawUrlOrName, doc) {
    const raw = String(rawUrlOrName || '').trim();
    if (raw) {
      try {
        const parsed = /^https?:\/\//i.test(raw) ? new URL(raw) : (raw.startsWith('dak.gg/') ? new URL('https://' + raw) : null);
        if (parsed) {
          const charMatch = parsed.pathname.match(/\/er\/characters\/([^/?#]+)/i);
          if (charMatch && charMatch[1]) {
            return normalizeChar(decodeURIComponent(charMatch[1]));
          }
          const qChar = parsed.searchParams.get('character');
          if (qChar) {
            return normalizeChar(qChar);
          }
        }
      } catch (_e) {}

      if (!raw.includes('/') && !raw.includes('.')) {
        return normalizeChar(raw);
      }
    }

    if (doc) {
      const charAnchor = doc.querySelector('a[href*="/er/characters/"]');
      if (charAnchor) {
        const m = (charAnchor.getAttribute('href') || '').match(/\/er\/characters\/([^/?#]+)/i);
        if (m && m[1]) return normalizeChar(decodeURIComponent(m[1]));
      }
    }
    return '';
  }

  function extractWeaponFromUrl(rawUrl) {
    const raw = String(rawUrl || '').trim();
    if (!raw) return '';
    try {
      const parsed = /^https?:\/\//i.test(raw) ? new URL(raw) : (raw.startsWith('dak.gg/') ? new URL('https://' + raw) : null);
      if (parsed) {
        const wt = parsed.searchParams.get('weaponType');
        if (wt && wt.toUpperCase() !== 'ALL') return wt.trim();
      }
    } catch (_e) {}
    return '';
  }

  function extractTierFromUrl(rawUrl) {
    const raw = String(rawUrl || '').trim();
    if (!raw) return '';
    try {
      const parsed = /^https?:\/\//i.test(raw) ? new URL(raw) : (raw.startsWith('dak.gg/') ? new URL('https://' + raw) : null);
      if (parsed) {
        return (parsed.searchParams.get('tier') || '').trim().toLowerCase();
      }
    } catch (_e) {}
    return '';
  }

  const WEAPON_CODE_TO_KO = {
    gloves: '글러브',
    glove: '글러브',
    tonfa: '톤파',
    bat: '방망이',
    whip: '채찍',
    throw: '투척',
    highanglefire: '투척',
    directfire: '암기',
    shuriken: '암기',
    bow: '활',
    crossbow: '석궁',
    pistol: '권총',
    assaultrifle: '돌격 소총',
    sniperrifle: '저격총',
    hammer: '망치',
    axe: '도끼',
    onehandsword: '단검',
    dagger: '단검',
    '한손검': '단검',
    twohandsword: '양손검',
    dualsword: '쌍검',
    polearm: '창',
    spear: '창',
    nunchaku: '쌍절곤',
    rapier: '레이피어',
    guitar: '기타',
    camera: '카메라',
    arcana: '아르카나',
    vfprosthetic: 'VF의수',
    vf: 'VF의수'
  };

  const WEAPON_ALIAS_CODES = {
    '단검': ['OneHandSword', 'Dagger'],
    '쌍검': ['DualSword'],
    '투척': ['Throw', 'HighAngleFire'],
    '암기': ['DirectFire', 'Shuriken'],
    '글러브': ['Glove', 'Gloves'],
    '창': ['Spear', 'Polearm'],
    'vf의수': ['VFProsthetic', 'VF']
  };

  const KO_TO_WEAPON_CODE = {
    '단검': 'OneHandSword',
    '쌍검': 'DualSword',
    '양손검': 'TwoHandSword',
    '도끼': 'Axe',
    '글러브': 'Glove',
    '톤파': 'Tonfa',
    '방망이': 'Bat',
    '채찍': 'Whip',
    '투척': 'Throw',
    '암기': 'DirectFire',
    '활': 'Bow',
    '석궁': 'Crossbow',
    '권총': 'Pistol',
    '돌격 소총': 'AssaultRifle',
    '돌격소총': 'AssaultRifle',
    '저격총': 'SniperRifle',
    '망치': 'Hammer',
    '창': 'Spear',
    '쌍절곤': 'Nunchaku',
    '레이피어': 'Rapier',
    '기타': 'Guitar',
    '카메라': 'Camera',
    '아르카나': 'Arcana',
    'vf의수': 'VFProsthetic',
    'VF의수': 'VFProsthetic'
  };

  const KO_TO_CHARS_WEAPON_CODE = Object.assign({}, KO_TO_WEAPON_CODE, {
    '투척': 'HighAngleFire',
    '단검': 'Dagger'
  });

  const WEAPON_TOKEN_ENTRIES = Object.keys(WEAPON_CODE_TO_KO).sort((a, b) => b.length - a.length);

  function inferWeaponFromImg(img) {
    if (!img || !img.getAttribute) return '';
    const altVal = (img.getAttribute('alt') || img.getAttribute('title') || '').trim();
    if (altVal && WEAPON_CODE_TO_KO[normalizeWeaponKey(altVal)] !== undefined) {
      return getWeaponDisplayLabel(altVal);
    }
    const srcVal = (img.getAttribute('src') || img.getAttribute('data-src') || '').toLowerCase();
    if (!srcVal) return '';
    const m = srcVal.match(/(?:weapon|mastery)(?:icon|type)?[_-]?([a-z0-9]+)/i);
    if (m && m[1]) {
      const k = m[1].toLowerCase().replace(/[_-]+/g, '');
      if (WEAPON_CODE_TO_KO[k] !== undefined) return WEAPON_CODE_TO_KO[k];
    }
    const compactSrc = srcVal.replace(/[^a-z0-9]/g, '');
    if (compactSrc.includes('weapon') || compactSrc.includes('mastery')) {
      for (const tok of WEAPON_TOKEN_ENTRIES) {
        if (tok.length >= 3 && /^[a-z]+$/.test(tok) && compactSrc.includes(tok)) {
          return WEAPON_CODE_TO_KO[tok];
        }
      }
    }
    return '';
  }

  function extractWeaponFromNextObj(node) {
    if (!node || typeof node !== 'object') return '';
    const candidates = [
      node.weaponType,
      node.weapon,
      node.weaponCode,
      node.mastery,
      node.masteryType,
      node.weaponGroup,
      node.mainWeapon,
      node.characterWeapon
    ];
    for (const c of candidates) {
      const str = typeof c === 'string'
        ? c
        : (c && typeof c === 'object' ? (c.code || c.type || c.weaponType || c.name || '') : '');
      if (str && String(str).toUpperCase() !== 'ALL') {
        const mapped = getWeaponDisplayLabel(String(str));
        if (WEAPON_CODE_TO_KO[normalizeWeaponKey(mapped)] !== undefined) return mapped;
      }
    }
    return '';
  }

  const NON_WEAPON_LABELS = new Set([
    '랭크', '코발트', '일반', '솔로', '듀오', '스쿼드', '론울프',
    '개요', '소개', '소개/스킬', '요약', '아이템', '루트', '특성', '전술 스킬', '전술스킬', '스킬', '통계', '장인', '랭킹', '전적', '커뮤니티',
    '추천', '최신', '인기', '통합', '이전', '다음', '처음', '마지막',
    'rank', 'cobalt', 'normal', 'solo', 'duo', 'squad', 'lonewolf', 'lone wolf',
    'overview', 'intro', 'summary', 'items', 'routes', 'traits', 'skills', 'builds', 'guide', 'counters', 'matchups', 'prev', 'next', 'all', '전체',
    '메테오라이트', '메테오+', '미스릴', '데미갓', '이터니티', '다이아', '다이아몬드', '플래티넘', '골드', '실버', '브론즈', '아이언',
    'in1000', 'in 1000', 'meteorite', 'meteorite+', 'meteorite_plus', 'mithril', 'demigod', 'eternity', 'diamond'
  ]);

  function isBlacklistedWeaponLabel(label) {
    const clean = String(label || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (!clean) return true;
    if (/^\d+$/.test(clean) || /^[<>«»·…+\-\s]+$/.test(clean) || /^page\s*\d+$/i.test(clean)) return true;
    return NON_WEAPON_LABELS.has(clean) || NON_WEAPON_LABELS.has(clean.replace(/\s+/g, ''));
  }

  function getWeaponDisplayLabel(raw) {
    const t = String(raw || '').trim();
    if (!t || t.toUpperCase() === 'ALL') return '전체';
    const compact = t.toLowerCase().replace(/[\s_-]+/g, '');
    return WEAPON_CODE_TO_KO[compact] || t;
  }

  function normalizeWeaponKey(raw) {
    const t = String(raw || '').trim();
    if (!t || t.toUpperCase() === 'ALL') return 'ALL';
    const ko = getWeaponDisplayLabel(t);
    return ko.toLowerCase().replace(/[\s_-]+/g, '');
  }

  function extractWeaponOptions(doc) {
    if (!doc || !doc.querySelectorAll) return [];
    const byNormKey = new Map();
    const upsert = (opt) => {
      if (!opt || !opt.code || opt.code.toUpperCase() === 'ALL') return;
      const mappedFromCode = getWeaponDisplayLabel(opt.code);
      const hasKnownCode = mappedFromCode !== opt.code && mappedFromCode !== '전체';
      const rawLabel = String(opt.label || '').replace(/\s+/g, ' ').trim();
      if (!hasKnownCode && !opt.isWeaponBtn && isBlacklistedWeaponLabel(rawLabel)) return;

      const labelKo = getWeaponDisplayLabel(rawLabel);
      let displayLabel = hasKnownCode
        ? mappedFromCode
        : (labelKo !== rawLabel && !isBlacklistedWeaponLabel(labelKo) ? labelKo : rawLabel);
      if (!hasKnownCode && isBlacklistedWeaponLabel(displayLabel)) return;

      const normKey = normalizeWeaponKey(hasKnownCode ? mappedFromCode : (displayLabel || opt.code));
      if (!normKey || normKey === 'all') return;
      const prev = byNormKey.get(normKey);
      if (!prev) {
        byNormKey.set(normKey, {
          code: opt.code,
          label: displayLabel || mappedFromCode || opt.code,
          active: Boolean(opt.active),
          pickPct: opt.pickPct != null && !Number.isNaN(opt.pickPct) ? opt.pickPct : null,
          routesCode: opt.isRoutesLink ? opt.code : undefined,
          charsCode: !opt.isRoutesLink ? opt.code : undefined
        });
      } else {
        if (opt.active) prev.active = true;
        if (opt.pickPct != null && !Number.isNaN(opt.pickPct) && (prev.pickPct == null || opt.pickPct > prev.pickPct)) {
          prev.pickPct = opt.pickPct;
        }
        if (opt.isRoutesLink && opt.code) {
          prev.routesCode = opt.code;
        } else if (!opt.isRoutesLink && opt.code && !prev.charsCode) {
          prev.charsCode = opt.code;
        }
        if (displayLabel && prev.label === prev.code && displayLabel !== opt.code) {
          prev.label = displayLabel;
        }
      }
    };

    const allAnchors = Array.from(doc.querySelectorAll('a[href*="weaponType="]'));
    const sortedAnchors = allAnchors.slice().sort((a, b) => {
      const aIsWeapon = ((a.className || '').includes('weapon') || Boolean(a.querySelector && a.querySelector('.weapon-info'))) ? 1 : 0;
      const bIsWeapon = ((b.className || '').includes('weapon') || Boolean(b.querySelector && b.querySelector('.weapon-info'))) ? 1 : 0;
      return bIsWeapon - aIsWeapon;
    });

    for (const a of sortedAnchors) {
      const href = a.getAttribute('href') || '';
      if (/matchingMode=(?:COBALT|NORMAL|LONE_WOLF)/i.test(href)) continue;
      if (/[?&]page=(?:[2-9]|\d{2,})\b/i.test(href)) continue;
      if (a.closest && a.closest('[class*="pagination" i], nav[aria-label*="page" i], nav[aria-label*="페이지" i], .paging')) continue;
      const m = href.match(/[?&]weaponType=([^&#]+)/i);
      if (!m || !m[1]) continue;
      const code = decodeURIComponent(m[1]).trim();
      if (!code || code.toUpperCase() === 'ALL') continue;

      const nameEl = a.querySelector('.weapon-info-name') || a.querySelector('.ellipsis');
      const statsEl = a.querySelector('.weapon-info-stats');
      const imgEl = a.querySelector('img[alt]');
      const rawText = (a.textContent || '')
        .replace(/[\d.]+%/g, '')
        .replace(/\(\s*[\d,]+\s*\)/g, '')
        .replace(/\b[\d,]+\b/g, '')
        .replace(/\s+/g, ' ')
        .trim();
      const isRoutesLink = href.includes('/er/routes');
      const isWeaponBtn = (a.className || '').includes('weapon') || Boolean(a.querySelector && a.querySelector('.weapon-info'));
      if (!isWeaponBtn && !isRoutesLink && /\/er\/characters\//i.test(href)) continue;
      if (!isWeaponBtn && !nameEl && !imgEl && isBlacklistedWeaponLabel(rawText)) continue;

      const label = (
        (nameEl && nameEl.textContent) ||
        (imgEl && imgEl.getAttribute('alt')) ||
        (!isBlacklistedWeaponLabel(rawText) ? rawText : '') ||
        code
      ).replace(/\s+/g, ' ').trim();

      if (isBlacklistedWeaponLabel(label)) continue;
      const normCodeKo = getWeaponDisplayLabel(code);
      const normLabelKo = getWeaponDisplayLabel(label);
      const hasKnownRouteCode = isRoutesLink && normCodeKo !== code;
      if (!isWeaponBtn && !nameEl && !hasKnownRouteCode && normCodeKo !== code && normLabelKo !== normCodeKo) {
        continue;
      }

      let pickPct = null;
      if (statsEl && statsEl.textContent) {
        const pm = statsEl.textContent.match(/([\d.]+)\s*%/);
        if (pm) pickPct = Number(pm[1]);
      }

      const cls = a.className || '';
      const active =
        Boolean(a.querySelector('.weapon-info.selected, .selected')) ||
        cls.includes('FFF3DA') ||
        cls.includes('font-bold');

      upsert({
        code,
        label,
        active,
        pickPct,
        isWeaponBtn,
        isRoutesLink
      });
    }

    // Standalone .weapon-info nodes (e.g., active tab rendered without weaponType= in href)
    const infoNodes = Array.from(doc.querySelectorAll('.weapon-info'));
    for (const info of infoNodes) {
      const nameEl = info.querySelector('.weapon-info-name');
      const statsEl = info.querySelector('.weapon-info-stats');
      const label = nameEl ? (nameEl.textContent || '').replace(/\s+/g, ' ').trim() : '';
      if (!label || isBlacklistedWeaponLabel(label)) continue;
      const parentAnchor = info.closest ? info.closest('a[href*="weaponType="]') : null;
      let code = '';
      if (parentAnchor) {
        const pm = (parentAnchor.getAttribute('href') || '').match(/[?&]weaponType=([^&#]+)/i);
        if (pm && pm[1]) code = decodeURIComponent(pm[1]).trim();
      }
      if (!code) {
        code = KO_TO_CHARS_WEAPON_CODE[label] || KO_TO_WEAPON_CODE[label] || KO_TO_WEAPON_CODE[label.toLowerCase()] || label;
      }
      let pickPct = null;
      if (statsEl && statsEl.textContent) {
        const sm = statsEl.textContent.match(/([\d.]+)\s*%/);
        if (sm) pickPct = Number(sm[1]);
      }
      const cls = info.className || '';
      const active = /\bselected\b/i.test(cls);
      upsert({ code, label, active, pickPct, isWeaponBtn: true, isRoutesLink: false });
    }

    // __NEXT_DATA__ weapon summary fallback
    const nextScript = doc.querySelector && doc.querySelector('script#__NEXT_DATA__');
    if (nextScript && nextScript.textContent) {
      try {
        const json = JSON.parse(nextScript.textContent);
        const stack = [json];
        let steps = 0;
        while (stack.length > 0 && steps < 1500) {
          steps++;
          const node = stack.pop();
          if (!node || typeof node !== 'object') continue;
          if (Array.isArray(node)) {
            for (const item of node) {
              if (item && typeof item === 'object' && (item.weaponType || item.weapon) && (item.pickRate !== undefined || item.useRate !== undefined || item.label || item.name)) {
                const rawW = String(item.weaponType || item.weapon || '').trim();
                const ko = getWeaponDisplayLabel(rawW);
                if (rawW && rawW.toUpperCase() !== 'ALL' && WEAPON_CODE_TO_KO[normalizeWeaponKey(ko)] !== undefined) {
                  const pr = typeof item.pickRate === 'number' ? item.pickRate : (typeof item.useRate === 'number' ? item.useRate : null);
                  upsert({
                    code: rawW,
                    label: ko,
                    active: Boolean(item.selected || item.active),
                    pickPct: pr != null ? (pr > 0 && pr <= 1 ? Math.round(pr * 1000) / 10 : Math.round(pr * 10) / 10) : null,
                    isWeaponBtn: true,
                    isRoutesLink: Boolean(doc.querySelector('a[href*="/er/routes?"]'))
                  });
                }
              } else {
                stack.push(item);
              }
            }
            continue;
          }
          for (const k of Object.keys(node)) stack.push(node[k]);
        }
      } catch (_e) {}
    }

    const options = Array.from(byNormKey.values());
    if (options.some((o) => typeof o.pickPct === 'number' && !Number.isNaN(o.pickPct))) {
      options.sort((a, b) => (b.pickPct != null ? b.pickPct : -1) - (a.pickPct != null ? a.pickPct : -1));
    }
    return options;
  }

  function mergeWeaponOptions(lists) {
    const byNormKey = new Map();
    for (const list of lists) {
      if (!Array.isArray(list)) continue;
      for (const opt of list) {
        if (!opt || !opt.code) continue;
        const mappedFromCode = getWeaponDisplayLabel(opt.code);
        const hasKnownCode = mappedFromCode !== opt.code && mappedFromCode !== '전체';
        const label = hasKnownCode
          ? mappedFromCode
          : ((opt.label && !isBlacklistedWeaponLabel(opt.label)) ? opt.label : opt.code);
        if (isBlacklistedWeaponLabel(label)) continue;
        const normKey = normalizeWeaponKey(hasKnownCode ? mappedFromCode : (label || opt.code));
        if (!normKey || normKey === 'all') continue;
        const prev = byNormKey.get(normKey);
        if (!prev) {
          byNormKey.set(normKey, Object.assign({}, opt, { label }));
        } else {
          if (opt.active) prev.active = true;
          if (opt.pickPct != null && (prev.pickPct == null || opt.pickPct > prev.pickPct)) {
            prev.pickPct = opt.pickPct;
          }
          if (opt.routesCode && !prev.routesCode) {
            prev.routesCode = opt.routesCode;
          }
          if (opt.charsCode && !prev.charsCode) {
            prev.charsCode = opt.charsCode;
          }
          if (prev.label === prev.code && label !== opt.code) {
            prev.label = label;
          }
          if (!prev.code || (prev.code === prev.label && opt.code !== opt.label)) {
            prev.code = opt.code;
          }
        }
      }
    }
    const merged = Array.from(byNormKey.values());
    if (merged.some((o) => typeof o.pickPct === 'number' && !Number.isNaN(o.pickPct))) {
      merged.sort((a, b) => (b.pickPct != null ? b.pickPct : -1) - (a.pickPct != null ? a.pickPct : -1));
    }
    return merged;
  }

  function parseVersion(ver) {
    const m = String(ver || '').match(/(\d+)\.(\d+)/);
    return m ? [Number(m[1]), Number(m[2])] : [0, 0];
  }

  function formatVersion(ver) {
    const [maj, min] = parseVersion(ver);
    if (maj === 0 && min === 0) {
      const s = String(ver || '').trim();
      return s ? (s.startsWith('v') ? s : 'v' + s) : 'v13.3';
    }
    return 'v' + maj + '.' + min;
  }

  function compareVersions(a, b) {
    const [am, an] = parseVersion(a);
    const [bm, bn] = parseVersion(b);
    return am !== bm ? am - bm : an - bn;
  }

  function isPrevMinor(ver, latest) {
    const [cm, cn] = parseVersion(ver);
    const [lm, ln] = parseVersion(latest);
    return cm === lm && cn === ln - 1;
  }

  function parseRecommendationSpans(doc) {
    if (!doc) return [];
    const spans = Array.from(doc.querySelectorAll('span'));
    const counts = [];
    for (const sp of spans) {
      const cls = (sp.className || '').toLowerCase();
      if (cls.includes('5393ca')) {
        const val = Number((sp.textContent || '').replace(/,/g, '').trim());
        if (!Number.isNaN(val) && val > 0) counts.push(val);
      }
    }
    return counts;
  }

  function extractCardsFromDoc(doc, cardMap, filterWeaponKey) {
    if (!doc || !doc.querySelectorAll) return;
    const links = Array.from(doc.querySelectorAll('a[href*="/er/routes/"]'));
    for (const a of links) {
      const m = (a.getAttribute('href') || '').match(/\/er\/routes\/(\d+)/);
      if (!m) continue;
      const id = Number(m[1]);
      if (!id) continue;

      let cardEl = a;
      for (let i = 0; i < 8 && cardEl && cardEl.parentElement; i++) {
        const parent = cardEl.parentElement;
        const pTag = (parent.tagName || '').toUpperCase();
        if (['BODY', 'HTML', 'MAIN', 'SECTION', 'TABLE', 'TBODY', 'UL', 'OL'].includes(pTag)) {
          break;
        }
        const distinctIdsInParent = new Set(
          Array.from(parent.querySelectorAll('a[href*="/er/routes/"]'))
            .map((lk) => (lk.getAttribute('href') || '').match(/\/er\/routes\/(\d+)/))
            .filter(Boolean)
            .map((mm) => mm[1])
        );
        if (distinctIdsInParent.size > 1) {
          break;
        }
        if ((parent.textContent || '').length > 950) {
          break;
        }
        if (parent.querySelectorAll && parent.querySelectorAll('a[href*="/er/characters/"]').length > 2) {
          break;
        }
        cardEl = parent;
        if (pTag === 'TR' || pTag === 'LI' || pTag === 'ARTICLE') {
          break;
        }
      }

      // Check if card DOM exposes a weapon type badge or image alt/src matching a known weapon
      let domWeapon = '';
      if (cardEl && cardEl.querySelector) {
        const wtLink = cardEl.querySelector('a[href*="weaponType="]');
        if (wtLink) {
          const wm = (wtLink.getAttribute('href') || '').match(/[?&]weaponType=([^&#]+)/i);
          if (wm && wm[1]) domWeapon = getWeaponDisplayLabel(decodeURIComponent(wm[1]));
        }
        if (!domWeapon) {
          const weaponImgs = Array.from(cardEl.querySelectorAll('img'));
          for (const wi of weaponImgs) {
            const inferred = inferWeaponFromImg(wi);
            if (inferred) {
              domWeapon = inferred;
              break;
            }
          }
        }
      }
      if (domWeapon) cardMap.__seenWeapons = (cardMap.__seenWeapons || new Set()).add(normalizeWeaponKey(domWeapon));
      if (filterWeaponKey && filterWeaponKey !== 'ALL' && domWeapon && normalizeWeaponKey(domWeapon) !== filterWeaponKey) {
        cardMap.__sawDifferentWeapon = true;
        continue;
      }

      const prev = cardMap.get(id) || { id };
      if (domWeapon && !prev.weaponType) prev.weaponType = domWeapon;
      let cleanTitle = '';
      const headingChild = a.querySelector('h2, h3, h4, strong, p');
      if (headingChild && headingChild.textContent) {
        cleanTitle = headingChild.textContent.replace(/#\d+\s*/, '').trim();
      }
      if (!cleanTitle) {
        cleanTitle = (a.textContent || '')
          .replace(/#\d+\s*/, '')
          .replace(/\d{4}-\d{2}-\d{2}[\s\S]*$/, '')
          .replace(/\s+/g, ' ')
          .trim();
      }
      if (cleanTitle && !prev.title) prev.title = cleanTitle;

      if (cardEl && cardEl.querySelector) {
        const cardText = cardEl.textContent || '';
        const dateEl = cardEl.querySelector('div.date');
        if (dateEl) {
          const dm = (dateEl.textContent || '').match(/(\d{4}-\d{2}-\d{2})/);
          if (dm) prev.updatedAt = dm[1];
          const verEl = dateEl.querySelector('span.version') || cardEl.querySelector('span.version');
          if (verEl) {
            const vm = (verEl.textContent || '').match(/(v?\d+\.\d+(?:\.\d+)?)/);
            if (vm) prev.version = formatVersion(vm[1]);
          }
        }
        if (!prev.updatedAt || !prev.version) {
          const inlineDateVer = cardText.match(/(\d{4}-\d{2}-\d{2})\s*\(?(v?\d+\.\d+(?:\.\d+)?)\)?/i);
          if (inlineDateVer) {
            if (!prev.updatedAt) prev.updatedAt = inlineDateVer[1];
            if (!prev.version) prev.version = formatVersion(inlineDateVer[2]);
          }
        }
        const recSpan = Array.from(cardEl.querySelectorAll('span')).find((sp) => {
          return (sp.className || '').toLowerCase().includes('5393ca');
        });
        if (recSpan) {
          const cnt = Number((recSpan.textContent || '').replace(/,/g, '').trim());
          if (!Number.isNaN(cnt) && cnt > 0) prev.listRecommendations = cnt;
        }
        let badgeNum = 0;
        const badgeNodes = Array.from(cardEl.querySelectorAll('div, span, p, b, strong'));
        for (const bn of badgeNodes) {
          const bt = (bn.textContent || '').replace(/\s+/g, ' ').trim();
          const bm = bt.match(/^([1-6])\s*루트$/);
          if (bm) {
            badgeNum = Number(bm[1]);
            break;
          }
        }
        if (!badgeNum) {
          const routeBadge = cardText.match(/(?:^|\s)([1-6])\s*루트(?![가-힣0-9])/);
          if (routeBadge) badgeNum = Number(routeBadge[1]);
        }
        if (badgeNum) {
          prev.zoneCount = Math.max(prev.zoneCount || 0, badgeNum);
        }
        if (!prev.zones || prev.zones.length < 2) {
          const zoneEls = Array.from(cardEl.querySelectorAll('div, span, p')).filter((el) => {
            const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
            return t.length > 0 && t.length < 90 && /[1-6]\s*루트/.test(t);
          });
          for (const ze of zoneEls) {
            const pTextLen = ze.parentElement ? (ze.parentElement.textContent || '').length : 999;
            const scopeEl = ze.parentElement && pTextLen < 220 ? ze.parentElement : ze;
            const rawStr = (scopeEl.textContent || '').replace(/\s+/g, ' ').trim();
            const afterBadge = rawStr.split(/[1-6]\s*루트/).slice(1).join(' ').trim() || rawStr;
            const parsedZones = extractZoneChainFromText(afterBadge);
            if (parsedZones.length > (prev.zones ? prev.zones.length : 0)) {
              prev.zones = parsedZones;
              prev.zoneCount = Math.max(prev.zoneCount || 0, parsedZones.length);
              if (parsedZones.length >= 2) break;
            }
            if (ze.nextElementSibling) {
              const sibZones = extractZoneChainFromText(ze.nextElementSibling.textContent || '');
              if (sibZones.length > (prev.zones ? prev.zones.length : 0)) {
                prev.zones = sibZones;
                prev.zoneCount = Math.max(prev.zoneCount || 0, sibZones.length);
                if (sibZones.length >= 2) break;
              }
            }
          }
          if ((!prev.zones || prev.zones.length < 2) && badgeNum > 0) {
            const fallbackCardZones = extractZoneChainFromText(cardText.split(/[1-6]\s*루트/).slice(1).join(' ').slice(0, 120));
            if (fallbackCardZones.length > (prev.zones ? prev.zones.length : 0)) {
              prev.zones = fallbackCardZones;
              prev.zoneCount = Math.max(prev.zoneCount || 0, fallbackCardZones.length);
            }
          }
        }
        const winCardMatch =
          cardText.match(/승률\s*:?\s*([\d.]+)\s*%/i) ||
          cardText.match(/([\d.]+)%\s*승률/);
        if (winCardMatch && !prev.listWinRatePct) {
          prev.listWinRatePct = Number(winCardMatch[1]);
        }
        const pickCardMatch =
          cardText.match(/픽률\s*:?\s*([\d.]+)\s*%/i) ||
          cardText.match(/([\d.]+)%\s*픽률/);
        if (pickCardMatch && !prev.pickRatePct) {
          prev.pickRatePct = Number(pickCardMatch[1]);
        }
        const top3CardMatch =
          cardText.match(/TOP\s*3\s*(?:비율|확률|율)?\s*:?\s*([\d.]+)\s*%/i) ||
          cardText.match(/([\d.]+)\s*%\s*TOP\s*3/i);
        if (top3CardMatch && !prev.top3RatePct) {
          const val = Number(top3CardMatch[1]);
          if (!Number.isNaN(val) && val > 0 && val <= 100) prev.top3RatePct = val;
        }
        const avgRankMatch =
          cardText.match(/평균\s*순위\s*:?\s*#?([\d.]+)\s*위?/i) ||
          cardText.match(/Avg\.?\s*Rank\s*:?\s*#?([\d.]+)/i);
        if (avgRankMatch && !prev.avgRank) {
          const val = Number(avgRankMatch[1]);
          if (!Number.isNaN(val) && val >= 1 && val <= 8) prev.avgRank = val;
        }
        if ((prev.top3RatePct == null || prev.avgRank == null) && cardEl.tagName && cardEl.tagName.toLowerCase() === 'tr') {
          const cells = Array.from(cardEl.querySelectorAll('td')).map((td) => (td.textContent || '').replace(/\s+/g, ' ').trim());
          const pctNums = [];
          let rankGuess = null;
          for (const cellText of cells) {
            const pm = cellText.match(/^([\d.]+)%$/);
            if (pm) pctNums.push(Number(pm[1]));
            const rm = cellText.match(/^#?([1-8](?:\.\d+)?)$/);
            if (rm && !cellText.includes('%') && rankGuess === null) rankGuess = Number(rm[1]);
          }
          if (rankGuess !== null && prev.avgRank == null && rankGuess >= 1 && rankGuess <= 8) {
            prev.avgRank = rankGuess;
          }
          if (pctNums.length >= 2 && prev.top3RatePct == null) {
            const top3Cand = pctNums.find((n) => n >= 20 && n <= 90);
            if (top3Cand != null) prev.top3RatePct = top3Cand;
          }
        }
        if (!prev.listCoreItems || prev.listCoreItems.length === 0) {
          const allCardImgs = Array.from(cardEl.querySelectorAll('img')).map((img) => ({
            src: normalizeImgUrl(img.getAttribute('src') || img.getAttribute('data-src') || ''),
            name: (img.getAttribute('alt') || img.getAttribute('title') || '').trim(),
            grade: detectItemGrade(img),
            w: img.getAttribute('width') ? Number(img.getAttribute('width')) : 0
          })).filter((it) => it.src);

          const itemImgs = allCardImgs.filter((it) => it.src.includes('ItemIcon_') || it.src.includes('/item/') || it.src.includes('/items/'));
          if (itemImgs.length >= 5) {
            prev.listCoreItems = itemImgs.slice(0, 5);
          }
          const vSkillImg = allCardImgs.find((it) => it.src.includes('VSkillIcon_'));
          if (vSkillImg && !prev.listTacticalSkill) {
            prev.listTacticalSkill = { name: vSkillImg.name || '전술 스킬', src: vSkillImg.src };
          }
          const mainTraitImg = allCardImgs.find((it) =>
            (it.src.includes('Trait') || it.src.includes('trait')) &&
            !it.src.includes('TraitGroup') &&
            !it.src.includes('emblem') &&
            !it.src.includes('SkillIcon_')
          );
          if (mainTraitImg && !prev.listMainTrait) {
            prev.listMainTrait = { name: mainTraitImg.name || '주특성', src: mainTraitImg.src };
          }
        }
      }
      cardMap.set(id, prev);
    }

    const nextScript = doc.querySelector('script#__NEXT_DATA__');
    if (nextScript && nextScript.textContent) {
      try {
        const json = JSON.parse(nextScript.textContent);
        const stack = [json];
        while (stack.length > 0) {
          const node = stack.pop();
          if (!node || typeof node !== 'object') continue;
          if (Array.isArray(node)) {
            for (const item of node) stack.push(item);
            continue;
          }
          const recVal =
            typeof node.recommendCount === 'number' ? node.recommendCount :
            typeof node.likeCount === 'number' ? node.likeCount :
            typeof node.recommends === 'number' ? node.recommends :
            typeof node.likes === 'number' ? node.likes :
            typeof node.seasonRecommendCount === 'number' ? node.seasonRecommendCount :
            typeof node.bookmarkCount === 'number' ? node.bookmarkCount :
            typeof node.useCount === 'number' ? node.useCount :
            typeof node.voteCount === 'number' ? node.voteCount : undefined;
          const looksLikeRoute =
            typeof node.id === 'number' &&
            node.id > 10 &&
            (recVal !== undefined ||
              node.winRate !== undefined ||
              node.top3Rate !== undefined ||
              node.avgRank !== undefined ||
              node.averageRank !== undefined ||
              node.paths !== undefined ||
              (typeof node.title === 'string' && (node.characterCode !== undefined || node.weaponType !== undefined || node.desc !== undefined)));
          if (looksLikeRoute) {
            const nodeWeaponLabel = extractWeaponFromNextObj(node);
            if (nodeWeaponLabel) cardMap.__seenWeapons = (cardMap.__seenWeapons || new Set()).add(normalizeWeaponKey(nodeWeaponLabel));
            if (filterWeaponKey && filterWeaponKey !== 'ALL' && nodeWeaponLabel && normalizeWeaponKey(nodeWeaponLabel) !== filterWeaponKey) {
              // Drop routes belonging to a different weapon in __NEXT_DATA__, even if previously inferred from DOM
              cardMap.__sawDifferentWeapon = true;
              cardMap.delete(node.id);
              continue;
            }
            const prev = cardMap.get(node.id) || { id: node.id };
            if (nodeWeaponLabel && !prev.weaponType) prev.weaponType = nodeWeaponLabel;
            if (node.title && !prev.title) prev.title = String(node.title);
            if (node.version && !prev.version) {
              prev.version = formatVersion(node.version);
            }
            const rawNodeDate = node.updatedAt || node.updateDate || node.modifiedAt;
            if (rawNodeDate && !prev.updatedAt) prev.updatedAt = String(rawNodeDate).slice(0, 10);
            if (recVal !== undefined && !prev.listRecommendations) prev.listRecommendations = recVal;
            const rawPick =
              typeof node.pickRate === 'number' ? node.pickRate :
              typeof node.pickRatio === 'number' ? node.pickRatio :
              typeof node.pickPercent === 'number' ? node.pickPercent : undefined;
            if (rawPick !== undefined && !prev.pickRatePct) {
              prev.pickRatePct = rawPick > 0 && rawPick <= 1 ? Math.round(rawPick * 1000) / 10 : Math.round(rawPick * 10) / 10;
            }
            if (typeof node.winRate === 'number' && !prev.listWinRatePct) {
              prev.listWinRatePct = node.winRate > 0 && node.winRate <= 1 ? Math.round(node.winRate * 10000) / 100 : node.winRate;
            }
            const rawTop3 =
              typeof node.top3Rate === 'number' ? node.top3Rate :
              typeof node.top3Percent === 'number' ? node.top3Percent :
              typeof node.top3 === 'number' ? node.top3 :
              typeof node.top3Ratio === 'number' ? node.top3Ratio : undefined;
            if (rawTop3 !== undefined && !prev.top3RatePct) {
              prev.top3RatePct = rawTop3 > 0 && rawTop3 <= 1 ? Math.round(rawTop3 * 1000) / 10 : rawTop3;
            }
            const rawAvgRank =
              typeof node.avgRank === 'number' ? node.avgRank :
              typeof node.averageRank === 'number' ? node.averageRank :
              typeof node.avgPlacement === 'number' ? node.avgPlacement :
              typeof node.rankAvg === 'number' ? node.rankAvg : undefined;
            if (rawAvgRank !== undefined && rawAvgRank >= 1 && rawAvgRank <= 8 && !prev.avgRank) {
              prev.avgRank = Math.round(rawAvgRank * 100) / 100;
            }
            const rawPathsArr = Array.isArray(node.paths) ? node.paths
              : (Array.isArray(node.routePaths) ? node.routePaths
              : (Array.isArray(node.areas) ? node.areas
              : (Array.isArray(node.areaNames) ? node.areaNames : null)));
            if (rawPathsArr && rawPathsArr.length > 0) {
              prev.zoneCount = Math.max(prev.zoneCount || 0, rawPathsArr.length);
              const namedPaths = rawPathsArr.map(normalizeZoneName).filter(Boolean);
              if (namedPaths.length > (prev.zones ? prev.zones.length : 0)) {
                prev.zones = namedPaths;
              }
            }
            if (typeof (node.desc || node.description) === 'string' && !prev.listDescription) {
              prev.listDescription = String(node.desc || node.description).trim();
            }
            cardMap.set(node.id, prev);
          }
          for (const key of Object.keys(node)) stack.push(node[key]);
        }
      } catch (_e) {}
    }
  }

  function extractDetailDroneCount(detailDoc) {
    const candidates = Array.from(detailDoc.querySelectorAll('div, h3, h4, p, span'));
    const header = candidates.find((el) => {
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      return t === '원격 드론 호출 재료' || (el.children.length <= 2 && t.indexOf('원격 드론 호출 재료') !== -1 && t.length < 30);
    });
    if (!header) return 0;
    let scope = header.nextElementSibling;
    if (!scope || scope.querySelectorAll('img').length === 0) {
      let p = header.parentElement;
      while (p && p.parentElement && !(p.parentElement.textContent || '').includes('탐색 재료') && !(p.parentElement.textContent || '').includes('채집')) {
        if (p.querySelectorAll('img').length > 0) {
          scope = p;
          break;
        }
        p = p.parentElement;
      }
      if (!scope && p && !(p.textContent || '').includes('탐색 재료')) {
        scope = p;
      }
    }
    if (!scope) return 0;
    const imgs = Array.from(scope.querySelectorAll('img')).filter((img) => {
      if (header.contains(img)) return false;
      const src = (img.getAttribute('src') || '').toLowerCase();
      if (src.includes('info') || src.includes('alert') || src.includes('exclam')) return false;
      return true;
    });
    return imgs.length;
  }

  const LUMIA_ZONES = [
    '고급 주택가', '모래사장', '양궁장', '경찰서', '소방서', '주유소', '골목길', '번화가',
    '병원', '학교', '묘지', '공장', '호텔', '성당', '연못', '창고', '항구', '연구소',
    '개울', '숲', '절'
  ];
  const EN_TO_KO_ZONE = {
    uptown: '고급 주택가',
    beach: '모래사장',
    archery: '양궁장',
    'archery range': '양궁장',
    'police station': '경찰서',
    'fire station': '소방서',
    'gas station': '주유소',
    alley: '골목길',
    avenue: '번화가',
    hospital: '병원',
    school: '학교',
    cemetery: '묘지',
    factory: '공장',
    hotel: '호텔',
    chapel: '성당',
    pond: '연못',
    warehouse: '창고',
    dock: '항구',
    'research center': '연구소',
    stream: '개울',
    forest: '숲',
    temple: '절'
  };

  function normalizeZoneName(raw) {
    if (raw == null) return '';
    if (typeof raw === 'object') {
      raw = raw.name || raw.areaName || raw.koName || raw.label || '';
    }
    const s = String(raw).replace(/^[1-6]\s*[.)·]?\s*/, '').replace(/\s+/g, ' ').trim();
    if (!s || /^\d+$/.test(s)) return '';
    if (LUMIA_ZONES.includes(s)) return s;
    const compactS = s.replace(/\s+/g, '');
    const koSpaceMatch = LUMIA_ZONES.find((z) => z.replace(/\s+/g, '') === compactS);
    if (koSpaceMatch) return koSpaceMatch;
    const en = EN_TO_KO_ZONE[s.toLowerCase()];
    return en || '';
  }

  function extractZoneChainFromText(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    const found = [];
    const pushZone = (z) => {
      const norm = normalizeZoneName(z);
      if (norm && !found.includes(norm)) found.push(norm);
    };
    const zonePatterns = LUMIA_ZONES.map((z) => (z === '고급 주택가' ? '고급\\s*주택가' : z));
    const tokenRe = new RegExp('(?:[1-6]\\s*[.)·]?\\s*)?(' + zonePatterns.join('|') + ')', 'g');
    const enKeys = Object.keys(EN_TO_KO_ZONE).sort((a, b) => b.length - a.length);
    const enRe = new RegExp('\\b(' + enKeys.join('|') + ')\\b', 'gi');

    const arrowParts = clean.split(/\s*[>→›]\s*/);
    if (arrowParts.length >= 2) {
      for (const part of arrowParts) {
        const direct = normalizeZoneName(part);
        if (direct) {
          pushZone(direct);
          continue;
        }
        let matchedInPart = false;
        tokenRe.lastIndex = 0;
        let pm;
        while ((pm = tokenRe.exec(part)) !== null) {
          pushZone(pm[1]);
          matchedInPart = true;
        }
        if (!matchedInPart) {
          enRe.lastIndex = 0;
          let em;
          while ((em = enRe.exec(part)) !== null) {
            pushZone(em[1]);
          }
        }
      }
      if (found.length >= 2) return found.slice(0, 6);
    }

    tokenRe.lastIndex = 0;
    let m;
    while ((m = tokenRe.exec(clean)) !== null) {
      pushZone(m[1]);
      if (found.length >= 6) break;
    }
    if (found.length === 0) {
      enRe.lastIndex = 0;
      let em;
      while ((em = enRe.exec(clean)) !== null) {
        pushZone(em[1]);
        if (found.length >= 6) break;
      }
    }
    return found;
  }

  function extractDetailZonesFromContainer(box) {
    if (!box) return [];
    const results = [];
    const raw = (box.textContent || '').replace(/이동\s*경로|루트\s*경로|루트\s*동선/g, ' ').trim();
    const byText = extractZoneChainFromText(raw);
    if (byText.length > 0) results.push(byText);

    if (box.querySelectorAll) {
      const compactZones = [];
      const els = Array.from(box.querySelectorAll('div, span, p, li, strong, b, a'));
      for (const el of els) {
        if (el.children && el.children.length > 2) continue;
        const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (!t || t.length > 42) continue;
        const z = normalizeZoneName(t);
        if (z && !compactZones.includes(z)) compactZones.push(z);
        if (compactZones.length >= 6) break;
      }
      if (compactZones.length > 0) results.push(compactZones);
    }
    let best = [];
    for (const arr of results) {
      if (arr.length > best.length) best = arr;
    }
    return best;
  }

  function extractDetailZones(detailDoc, fallbackZones) {
    const candidates = [];

    if (detailDoc && detailDoc.querySelectorAll) {
      const headings = Array.from(detailDoc.querySelectorAll('div, h2, h3, h4, p, span, th'));
      const zoneHeaders = headings.filter((el) => {
        const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        return t === '이동 경로' || t === '이동경로' || t === '루트 경로' || t === '루트 동선';
      });
      for (const zoneHeader of zoneHeaders) {
        const boxes = [
          zoneHeader.nextElementSibling,
          zoneHeader.parentElement && zoneHeader.parentElement.nextElementSibling,
          zoneHeader.parentElement,
          zoneHeader.parentElement && zoneHeader.parentElement.parentElement && (zoneHeader.parentElement.parentElement.textContent || '').length < 2200
            ? zoneHeader.parentElement.parentElement
            : null
        ];
        for (const box of boxes) {
          if (!box || !box.textContent) continue;
          const extracted = extractDetailZonesFromContainer(box);
          if (extracted.length > 0) candidates.push(extracted);
        }
      }

      // Numbered route step badges anywhere on the page (e.g., "1 성당", "2 번화가")
      const stepZones = [];
      const stepEls = Array.from(detailDoc.querySelectorAll('div, span, p, li, strong'));
      for (const el of stepEls) {
        if (el.children && el.children.length > 2) continue;
        const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        if (!/^[1-6]\s*[.)·]?\s*[가-힣A-Za-z]/.test(t) || t.length > 35) continue;
        const z = normalizeZoneName(t);
        if (z && !stepZones.includes(z)) stepZones.push(z);
        if (stepZones.length >= 6) break;
      }
      if (stepZones.length > 0) candidates.push(stepZones);
    }

    const detailNextScript = detailDoc && detailDoc.querySelector && detailDoc.querySelector('script#__NEXT_DATA__');
    if (detailNextScript && detailNextScript.textContent) {
      try {
        const dn = JSON.parse(detailNextScript.textContent);
        const rObj = dn && dn.props && dn.props.pageProps && (dn.props.pageProps.route || (dn.props.pageProps.data && dn.props.pageProps.data.route));
        const checkArr = (arr) => {
          if (!Array.isArray(arr)) return;
          const named = arr.map(normalizeZoneName).filter(Boolean);
          if (named.length > 0) candidates.push(named);
        };
        if (rObj) {
          checkArr(rObj.paths);
          checkArr(rObj.routePaths);
          checkArr(rObj.areas);
          checkArr(rObj.areaNames);
        }
        const stack = [dn && dn.props ? dn.props : dn];
        let guard = 0;
        while (stack.length > 0 && guard++ < 400) {
          const n = stack.pop();
          if (!n || typeof n !== 'object') continue;
          if (Array.isArray(n)) { for (const x of n) stack.push(x); continue; }
          checkArr(n.paths);
          checkArr(n.routePaths);
          checkArr(n.areaNames);
          for (const k of Object.keys(n)) stack.push(n[k]);
        }
      } catch (_e) {}
    }

    let bestDetail = [];
    for (const cand of candidates) {
      if (cand.length > bestDetail.length) bestDetail = cand;
    }
    const cleanFallback = Array.isArray(fallbackZones)
      ? fallbackZones.map(normalizeZoneName).filter(Boolean)
      : [];
    if (bestDetail.length >= cleanFallback.length && bestDetail.length > 0) {
      return bestDetail.slice(0, 6);
    }
    return cleanFallback.slice(0, 6);
  }

  function extractDetailZoneCount(detailDoc, fallbackZoneCount, zones) {
    const parsedLen = Array.isArray(zones) && zones.length >= 1 && zones.length <= 6 ? zones.length : 0;
    const baseCount = fallbackZoneCount && fallbackZoneCount >= 1 && fallbackZoneCount <= 6 ? fallbackZoneCount : 0;
    let stepCount = 0;
    let badgeCount = 0;
    if (detailDoc && detailDoc.querySelectorAll) {
      const headings = Array.from(detailDoc.querySelectorAll('div, h3, h4, p, span, th'));
      const zoneHeader = headings.find((el) => {
        const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        return t === '이동 경로' || t === '이동경로' || t === '루트 경로' || t === '루트 동선';
      });
      if (zoneHeader) {
        const container = zoneHeader.nextElementSibling || zoneHeader.parentElement;
        if (container && container.textContent) {
          const stepMatches = container.textContent.match(/[1-6]\s*[가-힣A-Za-z]+/g);
          if (stepMatches && stepMatches.length > 0) {
            const uniqueNums = new Set(stepMatches.map((m) => m.charAt(0)));
            if (uniqueNums.size >= 1 && uniqueNums.size <= 6) stepCount = uniqueNums.size;
          }
        }
      }
      for (const el of headings) {
        if (el.children && el.children.length > 1) continue;
        const bt = (el.textContent || '').replace(/\s+/g, ' ').trim();
        const bm = bt.match(/^([1-6])\s*루트$/);
        if (bm) {
          badgeCount = Math.max(badgeCount, Number(bm[1]));
        }
      }
    }
    const maxFound = Math.max(parsedLen, baseCount, stepCount, badgeCount);
    return maxFound >= 1 ? maxFound : 2;
  }

  function normalizeImgUrl(src) {
    const s = String(src || '').trim();
    if (!s || s.startsWith('data:image/svg')) return '';
    if (s.startsWith('//')) return 'https:' + s;
    if (s.startsWith('/')) return 'https://dak.gg' + s;
    return s;
  }

  function detectItemGrade(img) {
    let cur = img;
    for (let i = 0; i < 4 && cur; i++) {
      const cls = String(cur.className || '').toLowerCase();
      const st = String(cur.getAttribute && cur.getAttribute('style') || '').toLowerCase();
      let bgStyle = '';
      try {
        if (img.ownerDocument && img.ownerDocument.defaultView && cur.nodeType === 1) {
          bgStyle = String(img.ownerDocument.defaultView.getComputedStyle(cur).backgroundImage || '').toLowerCase();
        }
      } catch (_e) {}
      const combined = cls + ' ' + st + ' ' + bgStyle;
      if (combined.includes('itemgradebg-06') || combined.includes('mythic') || combined.includes('ef4444') || combined.includes('ff4d4d')) return 'mythic';
      if (combined.includes('itemgradebg-05') || combined.includes('legend') || combined.includes('gold') || combined.includes('amber') || combined.includes('yellow') || combined.includes('b689') || combined.includes('a77c') || combined.includes('c598')) return 'legend';
      if (combined.includes('itemgradebg-04') || combined.includes('epic') || combined.includes('purple') || combined.includes('673d') || combined.includes('7c4d') || combined.includes('5d36')) return 'epic';
      cur = cur.parentElement;
    }
    return '';
  }

  function extractStyleClassHints(doc, extraDoc) {
    const dimmed = new Set();
    const golden = new Set();
    const inspectCssText = (cssText) => {
      if (!cssText) return;
      const rules = cssText.split('}');
      for (const rule of rules) {
        const bIdx = rule.indexOf('{');
        if (bIdx === -1) continue;
        const sel = rule.slice(0, bIdx);
        const decl = rule.slice(bIdx + 1).toLowerCase();
        const matches = Array.from(sel.matchAll(/\.([a-zA-Z0-9_-]+)/g)).map((m) => m[1]);
        if (matches.length === 0) continue;
        if (decl.includes('grayscale') || decl.includes('saturate(0') || /opacity\s*:\s*0\.[0-6]/.test(decl)) {
          for (const c of matches) dimmed.add(c);
        }
        if (/(#eab308|#f59e0b|#fbbf24|#ffd|#d97706|gold|amber|rgb\(\s*2(?:3[4-9]|4\d|5[0-5])\s*,\s*1[5-9]\d)/.test(decl)) {
          for (const c of matches) golden.add(c);
        }
      }
    };
    const scanDocStyles = (d) => {
      if (!d || !d.querySelectorAll) return;
      const styles = Array.from(d.querySelectorAll('style'));
      for (const st of styles) inspectCssText(st.textContent || '');
      try {
        if (d.styleSheets) {
          for (const sheet of Array.from(d.styleSheets)) {
            try {
              const cssRules = sheet.cssRules;
              if (!cssRules) continue;
              for (const r of Array.from(cssRules)) {
                if (r && r.cssText) inspectCssText(r.cssText);
              }
            } catch (_e) {}
          }
        }
      } catch (_e) {}
    };
    scanDocStyles(doc);
    if (extraDoc && extraDoc !== doc) scanDocStyles(extraDoc);
    return { dimmed, golden };
  }

  function findLeafHeading(doc, exactText) {
    const candidates = Array.from(doc.querySelectorAll('h2, h3, h4, h5, strong, p, span, div'));
    const exact = candidates.filter((el) => {
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      return t === exactText && el.children.length <= 2;
    });
    if (exact.length > 0) return exact[0];
    return candidates.find((el) => {
      const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
      return el.children.length <= 2 && t.indexOf(exactText) !== -1 && t.length < exactText.length + 12;
    }) || null;
  }

  function findSectionContainer(doc, headingTexts, minImgs) {
    const candidates = Array.from(doc.querySelectorAll('h2, h3, h4, h5, strong, p, span, div'));
    for (const headingText of headingTexts) {
      const matchingHeadings = candidates.filter((el) => {
        const t = (el.textContent || '').replace(/\s+/g, ' ').trim();
        return el.children.length <= 2 && (t === headingText || (t.indexOf(headingText) !== -1 && t.length < headingText.length + 12));
      });
      for (const h of matchingHeadings) {
        const boxes = [
          h.nextElementSibling,
          h.parentElement && h.parentElement.nextElementSibling,
          h.parentElement && h.parentElement.parentElement && h.parentElement.parentElement.nextElementSibling,
          h.parentElement
        ];
        for (const box of boxes) {
          if (!box || box === doc.body) continue;
          const imgs = Array.from(box.querySelectorAll('img')).filter((img) => !h.contains(img));
          if (imgs.length >= (minImgs || 1)) {
            return { heading: h, container: box };
          }
        }
      }
    }
    return null;
  }

  function extractCoreItemsFromNextData(doc, assetVer) {
    const script = doc && doc.querySelector && doc.querySelector('script#__NEXT_DATA__');
    if (!script || !script.textContent) return [];
    try {
      const json = JSON.parse(script.textContent);
      const stack = [json];
      const targetKeys = ['equipments', 'equipment', 'itemCodes', 'coreItems', 'equipmentCodes', 'items'];
      while (stack.length > 0) {
        const node = stack.pop();
        if (!node || typeof node !== 'object') continue;
        if (Array.isArray(node)) { for (const it of node) stack.push(it); continue; }
        for (const k of targetKeys) {
          const arr = node[k];
          if (Array.isArray(arr) && arr.length >= 5) {
            const mapped = arr.slice(0, 5).map((entry, idx) => {
              const code = typeof entry === 'number' ? entry : (entry && (entry.code || entry.itemCode || entry.id));
              if (!code || (typeof code !== 'number' && !/^\d+$/.test(String(code)))) return null;
              return {
                name: (entry && entry.name) || '',
                src: 'https://cdn.dak.gg/assets/er/game-assets/' + assetVer + '/ItemIcon_' + code + '.png',
                grade: idx === 0 ? 'weapon' : 'epic'
              };
            }).filter(Boolean);
            if (mapped.length >= 5) return mapped;
          }
        }
        for (const k of Object.keys(node)) stack.push(node[k]);
      }
    } catch (_e) {}
    return [];
  }

  function extractCoreItems(doc, meta) {
    const found = findSectionContainer(doc, ['아이템 목록', '초반 아이템', '장비', '아이템'], 5);
    if (found) {
      const rawItems = Array.from(found.container.querySelectorAll('img'))
        .filter((img) => !found.heading.contains(img))
        .map((img, idx) => ({
          src: normalizeImgUrl(img.getAttribute('src') || img.getAttribute('data-src') || ''),
          name: (img.getAttribute('alt') || img.getAttribute('title') || '').trim(),
          grade: idx === 0 ? 'weapon' : (detectItemGrade(img) || 'epic')
        }))
        .filter((it) =>
          it.src &&
          (!it.src.includes('.svg') || it.src.includes('ItemIcon')) &&
          !it.src.includes('info') &&
          !it.src.includes('alert') &&
          !it.src.includes('VSkillIcon_') &&
          !it.src.includes('Trait') &&
          !it.src.includes('CharSkill')
        );
      const itemIconOnly = rawItems.filter((it) => it.src.includes('ItemIcon_') || it.src.includes('/item/'));
      const chosen = itemIconOnly.length >= 5 ? itemIconOnly : rawItems;
      if (chosen.length >= 5) {
        return chosen.slice(0, 5).map((it, idx) => Object.assign({}, it, { grade: idx === 0 ? 'weapon' : (it.grade || 'epic') }));
      }
    }
    if (meta && Array.isArray(meta.listCoreItems) && meta.listCoreItems.length >= 5) {
      return meta.listCoreItems.slice(0, 5).map((it, idx) => ({
        src: it.src,
        name: it.name || '',
        grade: idx === 0 ? 'weapon' : (it.grade || 'epic')
      }));
    }
    const assetVer = detectAssetVersion(doc, meta && meta.version);
    const fromNext = extractCoreItemsFromNextData(doc, assetVer);
    if (fromNext.length >= 5) return fromNext;
    if (meta && Array.isArray(meta.listCoreItems) && meta.listCoreItems.length > 0) {
      return meta.listCoreItems.slice(0, 5).map((it, idx) => ({
        src: it.src,
        name: it.name || '',
        grade: idx === 0 ? 'weapon' : (it.grade || 'epic')
      }));
    }
    return [];
  }

  function collectTraitCodeSetFromNextData(doc) {
    const set = new Set();
    const script = doc.querySelector('script#__NEXT_DATA__');
    if (!script || !script.textContent) return set;
    try {
      const json = JSON.parse(script.textContent);
      const scanKeys = [
        'traitFirstCore', 'traitFirstSub', 'traitSecondSub',
        'traits', 'traitCodes', 'traitIds', 'mainTraits', 'subTraits', 'coreTrait', 'mainTrait'
      ];
      const stack = [json];
      while (stack.length > 0) {
        const node = stack.pop();
        if (!node || typeof node !== 'object') continue;
        if (Array.isArray(node)) {
          for (const it of node) stack.push(it);
          continue;
        }
        for (const k of scanKeys) {
          if (node[k] === undefined) continue;
          const v = node[k];
          if (Array.isArray(v)) {
            for (const item of v) {
              if (typeof item === 'number' || typeof item === 'string') set.add(String(item));
              else if (item && typeof item === 'object' && (item.id || item.code)) set.add(String(item.id || item.code));
            }
          } else if (typeof v === 'number' || typeof v === 'string') {
            set.add(String(v));
          } else if (v && typeof v === 'object' && (v.id || v.code)) {
            set.add(String(v.id || v.code));
          }
        }
        for (const key of Object.keys(node)) {
          stack.push(node[key]);
        }
      }
    } catch (_e) {}
    return set;
  }

  function isTraitImgDimmed(img, container, styleHints) {
    const view = img.ownerDocument && img.ownerDocument.defaultView;
    let cur = img;
    for (let i = 0; i < 4 && cur && cur !== container; i++) {
      const clsStr = String(cur.className || '');
      const cls = clsStr.toLowerCase();
      const st = String(cur.getAttribute && cur.getAttribute('style') || '').toLowerCase();
      if (styleHints && styleHints.dimmed && clsStr) {
        const parts = clsStr.split(/\s+/);
        if (parts.some((p) => styleHints.dimmed.has(p))) return true;
      }
      if (view && cur.nodeType === 1) {
        try {
          const cs = view.getComputedStyle(cur);
          if (cs) {
            const flt = String(cs.filter || '').toLowerCase();
            if (flt.includes('grayscale') || flt.includes('saturate(0')) return true;
            if (cs.opacity && Number(cs.opacity) < 0.72) return true;
          }
        } catch (_e) {}
      }
      if (
        cls.includes('grayscale') ||
        cls.includes('opacity-0') ||
        cls.includes('opacity-20') ||
        cls.includes('opacity-25') ||
        cls.includes('opacity-30') ||
        cls.includes('opacity-40') ||
        cls.includes('opacity-50') ||
        cls.includes('opacity-60') ||
        cls.includes('brightness-50') ||
        cls.includes('brightness-75') ||
        cls.includes('saturate-0') ||
        cls.includes('inactive') ||
        cls.includes('disabled') ||
        st.includes('grayscale') ||
        st.includes('saturate(0')
      ) {
        return true;
      }
      const opMatch = st.match(/opacity\s*:\s*([\d.]+)/);
      if (opMatch && Number(opMatch[1]) < 0.72) return true;
      cur = cur.parentElement;
    }
    const src = String(img.getAttribute('src') || '').toLowerCase();
    return src.includes('_gray') || src.includes('_off') || src.includes('_dim');
  }

  function hasGoldenRing(img, container, styleHints) {
    const view = img.ownerDocument && img.ownerDocument.defaultView;
    let cur = img;
    for (let i = 0; i < 4 && cur && cur !== container; i++) {
      const clsStr = String(cur.className || '');
      const cls = clsStr.toLowerCase();
      const st = String(cur.getAttribute && cur.getAttribute('style') || '').toLowerCase();
      if (styleHints && styleHints.golden && clsStr) {
        const parts = clsStr.split(/\s+/);
        if (parts.some((p) => styleHints.golden.has(p))) return true;
      }
      if (view && cur.nodeType === 1) {
        try {
          const cs = view.getComputedStyle(cur);
          if (cs) {
            const bc = String(cs.borderColor || '') + ' ' + String(cs.outlineColor || '') + ' ' + String(cs.boxShadow || '');
            const m = bc.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/i);
            if (m && Number(m[1]) >= 180 && Number(m[2]) >= 120 && Number(m[3]) <= 100) {
              return true;
            }
          }
        } catch (_e) {}
      }
      const comb = cls + ' ' + st;
      if (
        comb.includes('amber') ||
        comb.includes('yellow') ||
        comb.includes('orange') ||
        comb.includes('gold') ||
        comb.includes('eab308') ||
        comb.includes('f59e0b') ||
        comb.includes('ffd') ||
        comb.includes('active') ||
        comb.includes('selected')
      ) {
        return true;
      }
      cur = cur.parentElement;
    }
    return false;
  }

  function detectAssetVersion(doc, fallbackVer) {
    if (doc && doc.querySelectorAll) {
      const imgs = Array.from(doc.querySelectorAll('img[src*="game-assets/"]'));
      for (const im of imgs) {
        const m = (im.getAttribute('src') || '').match(/game-assets\/(\d+\.\d+\.\d+)\//);
        if (m && m[1]) return m[1];
      }
    }
    if (fallbackVer) {
      const clean = String(fallbackVer).replace(/^v/i, '');
      if (/^\d+\.\d+$/.test(clean)) return clean + '.0';
      if (/^\d+\.\d+\.\d+$/.test(clean)) return clean;
    }
    return '13.3.0';
  }

  function extractActiveTraits(doc, meta, extraStyleDoc) {
    const fallback = [
      { name: '주특성', src: (meta && meta.listMainTrait && meta.listMainTrait.src) || '' },
      { name: '주부특성1', src: '' },
      { name: '주부특성2', src: '' },
      { name: '부부특성1', src: '' },
      { name: '부부특성2', src: '' }
    ];
    const found = findSectionContainer(doc, ['특성'], 5);
    if (!found) return fallback;
    const container = found.container;

    const styleHints = extractStyleClassHints(doc, extraStyleDoc);
    const activeCodeSet = collectTraitCodeSetFromNextData(doc);
    const allImgs = Array.from(container.querySelectorAll('img')).filter((img) => !found.heading.contains(img));
    if (allImgs.length === 0) return fallback;

    const toTraitItem = (img, idx) => ({
      name: (img.getAttribute('alt') || img.getAttribute('title') || ('특성' + (idx + 1))).trim(),
      src: normalizeImgUrl(img.getAttribute('src') || '')
    });

    const isNotEmblem = (t) =>
      t.src &&
      !['파괴', '저항', '지원', '혼돈'].includes(t.name) &&
      !/TraitGroup|emblem|VSkillIcon_|ItemIcon_|CharSkill/i.test(t.src) &&
      !(t.src.includes('SkillIcon_') && !t.src.includes('TraitSkillIcon_'));

    // Priority 1: __NEXT_DATA__ active trait codes match img src filename
    if (activeCodeSet.size >= 5) {
      const codeMatched = allImgs
        .filter((img) => {
          const src = img.getAttribute('src') || '';
          const m = src.match(/(\d{5,8})/);
          return m && activeCodeSet.has(m[1]);
        })
        .map(toTraitItem)
        .filter(isNotEmblem);
      if (codeMatched.length >= 5) return codeMatched.slice(0, 5);
    }

    // Priority 2: golden/highlighted ring on active trait wrappers
    const ringed = allImgs
      .filter((img) => !isTraitImgDimmed(img, container, styleHints) && hasGoldenRing(img, container, styleHints))
      .map(toTraitItem)
      .filter(isNotEmblem);
    if (ringed.length >= 5) {
      return ringed.slice(0, 5);
    }

    // Priority 3: exclude dimmed/grayscale images & skip tree emblems
    const nonDimmed = allImgs
      .filter((img) => !isTraitImgDimmed(img, container, styleHints))
      .map(toTraitItem)
      .filter(isNotEmblem);

    if (nonDimmed.length === 7) {
      return [nonDimmed[1], nonDimmed[2], nonDimmed[3], nonDimmed[5], nonDimmed[6]];
    }
    if (nonDimmed.length >= 5 && nonDimmed.length <= 10) {
      return nonDimmed.slice(0, 5);
    }
    return fallback;
  }

  function extractTacticalSkill(doc, meta) {
    // Priority 1: Exact .tactical-skill-name sibling or VSkillIcon_ asset filename (never character Q/W/E/R skill!)
    const tacNameEl = doc.querySelector('.tactical-skill-name');
    if (tacNameEl) {
      const tacBox = tacNameEl.parentElement;
      const vImg = tacBox && (tacBox.querySelector('img[src*="VSkillIcon_"]') || tacBox.querySelector('img'));
      if (vImg) {
        const src = normalizeImgUrl(vImg.getAttribute('src') || '');
        if (src) {
          return {
            name: (tacNameEl.textContent || '').replace(/\s+/g, ' ').trim() || '전술 스킬',
            src
          };
        }
      }
    }

    const directVSkill = doc.querySelector('img[src*="VSkillIcon_"]');
    if (directVSkill) {
      const src = normalizeImgUrl(directVSkill.getAttribute('src') || '');
      const parentText = directVSkill.parentElement ? (directVSkill.parentElement.textContent || '').replace('전술 스킬', '').replace(/\s+/g, ' ').trim() : '';
      if (src) {
        return {
          name: parentText || (directVSkill.getAttribute('alt') || directVSkill.getAttribute('title')) || '전술 스킬',
          src
        };
      }
    }

    // Priority 2: '전술 스킬' section container excluding character SkillIcon_
    const found = findSectionContainer(doc, ['전술 스킬'], 1);
    if (found) {
      const img = Array.from(found.container.querySelectorAll('img')).find((im) => {
        if (found.heading.contains(im)) return false;
        const src = normalizeImgUrl(im.getAttribute('src') || '');
        if (!src || src.includes('info') || src.includes('alert') || src.includes('exclam')) return false;
        if (src.includes('.svg') && src.includes('ico-')) return false;
        if ((src.includes('SkillIcon_') && !src.includes('VSkillIcon_')) || src.includes('CharSkill')) return false;
        return true;
      });
      const textName = (found.container.textContent || '').replace('전술 스킬', '').replace(/\s+/g, ' ').trim();
      if (img) {
        return {
          name: textName || (img.getAttribute('alt') || img.getAttribute('title')) || '전술 스킬',
          src: normalizeImgUrl(img.getAttribute('src') || '')
        };
      }
    }

    // Priority 3: List card VSkillIcon_ fallback
    if (meta && meta.listTacticalSkill && meta.listTacticalSkill.src && meta.listTacticalSkill.src.includes('VSkillIcon_')) {
      return meta.listTacticalSkill;
    }

    // Priority 4: __NEXT_DATA__ tactical skill code if full VSkill code (>= 1,000,000)
    const nextScript = doc.querySelector('script#__NEXT_DATA__');
    if (nextScript && nextScript.textContent) {
      try {
        const json = JSON.parse(nextScript.textContent);
        const assetVer = detectAssetVersion(doc, meta && meta.version);
        const stack = [json];
        while (stack.length > 0) {
          const node = stack.pop();
          if (!node || typeof node !== 'object') continue;
          if (Array.isArray(node)) { for (const x of node) stack.push(x); continue; }
          const tacObj = node.tacticalSkill && typeof node.tacticalSkill === 'object' ? node.tacticalSkill : null;
          const vCode =
            node.tacticalSkillGroupCode ||
            node.vSkillCode ||
            node.tacticalSkillCode ||
            (tacObj && (tacObj.code || tacObj.id));
          if (typeof vCode === 'number' && vCode >= 1000000) {
            return {
              name: (tacObj && tacObj.name) || '전술 스킬',
              src: 'https://cdn.dak.gg/assets/er/game-assets/' + assetVer + '/VSkillIcon_' + vCode + '.png'
            };
          }
          for (const k of Object.keys(node)) stack.push(node[k]);
        }
      } catch (_e) {}
    }

    return { name: '전술 스킬', src: '' };
  }

  function extractLateItemsFromNextData(doc, assetVer) {
    const script = doc.querySelector('script#__NEXT_DATA__');
    if (!script || !script.textContent) return [];
    try {
      const json = JSON.parse(script.textContent);
      const stack = [json];
      const targetKeys = ['lateEquipments', 'lateItems', 'autoReplaceItems', 'replaceItems', 'replaceEquipments', 'subEquipments'];
      while (stack.length > 0) {
        const node = stack.pop();
        if (!node || typeof node !== 'object') continue;
        if (Array.isArray(node)) { for (const it of node) stack.push(it); continue; }
        for (const k of targetKeys) {
          const arr = node[k];
          if (Array.isArray(arr) && arr.length > 0) {
            const mapped = arr.slice(0, 6).map((entry) => {
              const code = typeof entry === 'number' ? entry : (entry && (entry.code || entry.itemCode || entry.id));
              if (!code || typeof code !== 'number') return null;
              return {
                name: (entry && entry.name) || '',
                src: 'https://cdn.dak.gg/assets/er/game-assets/' + assetVer + '/ItemIcon_' + code + '.png',
                grade: 'legend'
              };
            }).filter(Boolean);
            if (mapped.length > 0) return mapped;
          }
        }
        for (const k of Object.keys(node)) stack.push(node[k]);
      }
    } catch (_e) {}
    return [];
  }

  function extractLateItems(doc, meta) {
    const pickImgsFromNode = (node, excludeEl) => {
      if (!node) return [];
      return Array.from(node.querySelectorAll('img')).filter((img) => {
        if (excludeEl && excludeEl.contains(img)) return false;
        const src = normalizeImgUrl(img.getAttribute('src') || '');
        if (!src || src.includes('refresh') || src.includes('sync') || src.includes('info')) return false;
        if (src.includes('.svg') && !src.includes('ItemIcon')) return false;
        return true;
      });
    };

    let box = null;
    const directAutoReplace = doc.querySelector('.auto-replace, [class*="auto-replace"]');
    if (directAutoReplace) {
      const directImgs = pickImgsFromNode(directAutoReplace, null);
      if (directImgs.length >= 1) box = directImgs;
    }

    if (!box) {
      const foundAuto = findSectionContainer(doc, ['자동 교체', '후반 아이템'], 1);
      if (foundAuto) {
        const innerAuto = foundAuto.container.querySelector('.auto-replace, [class*="auto-replace"]');
        const imgs = pickImgsFromNode(innerAuto || foundAuto.container, foundAuto.heading);
        if (imgs.length >= 1) box = imgs;
      }
    }

    if (box) {
      return box.slice(0, 6).map((img) => {
        const detected = detectItemGrade(img);
        return {
          name: (img.getAttribute('alt') || img.getAttribute('title') || '').trim(),
          src: normalizeImgUrl(img.getAttribute('src') || ''),
          grade: detected === 'mythic' ? 'mythic' : (detected === 'epic' ? 'epic' : 'legend')
        };
      });
    }

    const assetVer = detectAssetVersion(doc, meta && meta.version);
    return extractLateItemsFromNextData(doc, assetVer);
  }

  function extractDetailPayloadFromDoc(detailDoc, meta, extraStyleDoc) {
    const id = meta.id;
    const bodyText = detailDoc.body ? (detailDoc.body.textContent || '') : '';
    const h3s = Array.from(detailDoc.querySelectorAll('h2, h3, h4'));
    const descHeading = h3s.find((h) => (h.textContent || '').trim() === '루트 설명');
    const descContainer = descHeading && descHeading.parentElement;
    let description = '';
    if (descContainer) {
      const pEl = descContainer.querySelector('p.whitespace-pre-line') || descContainer.querySelector('p');
      if (pEl) {
        description = (pEl.textContent || '').trim();
      } else {
        const rawDescText = (descContainer.textContent || '')
          .replace('루트 설명', '')
          .split(/현\s*시즌의\s*추천/)[0]
          .replace(/크리에이터\s*코드\s*:\s*\S+/g, '')
          .trim();
        description = rawDescText;
      }
    }
    if (!description && meta.listDescription) {
      description = meta.listDescription;
    }

    const recMatch = bodyText.match(/현\s*시즌의\s*추천\s*수\s*:\s*([\d,]+)/);
    const winMatch =
      bodyText.match(/현\s*시즌의\s*승률\s*지표\s*:\s*([\d.]+)\s*%/) ||
      bodyText.match(/승률\s*지표\s*:\s*([\d.]+)\s*%/);
    const detailTop3Match = bodyText.match(/TOP\s*3\s*(?:지표|비율|확률)?\s*:?\s*([\d.]+)\s*%/i);
    const detailAvgRankMatch = bodyText.match(/평균\s*순위\s*(?:지표)?\s*:?\s*#?([\d.]+)\s*위?/i);

    let detailWinRate = winMatch ? Number(winMatch[1]) : null;
    let detailRecommendations = recMatch ? Number(recMatch[1].replace(/,/g, '')) : null;
    let detailTop3Rate = detailTop3Match ? Number(detailTop3Match[1]) : null;
    let detailAvgRank = detailAvgRankMatch ? Number(detailAvgRankMatch[1]) : null;
    let nextDate = '';
    let nextVer = '';
    let nextWeapon = '';
    const detailNextScript = detailDoc.querySelector('script#__NEXT_DATA__');
    if (detailNextScript && detailNextScript.textContent) {
      try {
        const dn = JSON.parse(detailNextScript.textContent);
        const rObj = dn && dn.props && dn.props.pageProps && (dn.props.pageProps.route || (dn.props.pageProps.data && dn.props.pageProps.data.route));
        if (rObj && typeof rObj === 'object') {
          if (detailWinRate === null && typeof rObj.winRate === 'number') {
            detailWinRate = rObj.winRate > 0 && rObj.winRate <= 1 ? Math.round(rObj.winRate * 10000) / 100 : rObj.winRate;
          }
          if (detailRecommendations === null && typeof rObj.recommendCount === 'number') {
            detailRecommendations = rObj.recommendCount;
          }
          const rawT3 = typeof rObj.top3Rate === 'number' ? rObj.top3Rate : (typeof rObj.top3 === 'number' ? rObj.top3 : null);
          if (detailTop3Rate === null && rawT3 !== null) {
            detailTop3Rate = rawT3 > 0 && rawT3 <= 1 ? Math.round(rawT3 * 1000) / 10 : rawT3;
          }
          const rawAvg = typeof rObj.avgRank === 'number' ? rObj.avgRank : (typeof rObj.averageRank === 'number' ? rObj.averageRank : null);
          if (detailAvgRank === null && rawAvg !== null && rawAvg >= 1 && rawAvg <= 8) {
            detailAvgRank = Math.round(rawAvg * 100) / 100;
          }
          const rawDate = rObj.updatedAt || rObj.updateDate || rObj.modifiedAt;
          if (rawDate) nextDate = String(rawDate).slice(0, 10);
          if (rObj.version) nextVer = formatVersion(rObj.version);
          const nextWeaponCand = extractWeaponFromNextObj(rObj);
          if (nextWeaponCand) nextWeapon = nextWeaponCand;
        }
      } catch (_e) {}
    }

    if (!nextWeapon && detailDoc.querySelectorAll) {
      const wtAnchor = detailDoc.querySelector('a[href*="weaponType="]');
      if (wtAnchor) {
        const wm = (wtAnchor.getAttribute('href') || '').match(/[?&]weaponType=([^&#]+)/i);
        if (wm && wm[1] && wm[1].toUpperCase() !== 'ALL') {
          const mapped = getWeaponDisplayLabel(decodeURIComponent(wm[1]));
          if (WEAPON_CODE_TO_KO[normalizeWeaponKey(mapped)] !== undefined) nextWeapon = mapped;
        }
      }
    }
    if (!nextWeapon && detailDoc.querySelectorAll) {
      const weaponBadgeImgs = Array.from(detailDoc.querySelectorAll('img[src*="WeaponIcon"], img[src*="WeaponType"], img[src*="MasteryIcon"], img[src*="mastery"], img[src*="weapon"]'));
      for (const wi of weaponBadgeImgs) {
        const inferred = inferWeaponFromImg(wi);
        if (inferred) {
          nextWeapon = inferred;
          break;
        }
      }
    }

    const recommendations = detailRecommendations !== null ? detailRecommendations : (meta.listRecommendations || 0);
    const winRatePct = detailWinRate !== null ? detailWinRate : (meta.listWinRatePct || 0);
    const top3RatePct = meta.top3RatePct != null ? meta.top3RatePct : detailTop3Rate;
    const avgRank = meta.avgRank != null ? meta.avgRank : detailAvgRank;

    const droneCount = extractDetailDroneCount(detailDoc);
    const zones = extractDetailZones(detailDoc, meta.zones);
    const zoneCount = extractDetailZoneCount(detailDoc, meta.zoneCount, zones);

    const tacticalSkill = extractTacticalSkill(detailDoc, meta);
    const traits = extractActiveTraits(detailDoc, meta, extraStyleDoc);
    const coreItems = extractCoreItems(detailDoc, meta);
    const lateItems = extractLateItems(detailDoc, meta);

    const dateEl = detailDoc.querySelector('div.date');
    const dateMatch = (dateEl && (dateEl.textContent || '').match(/(\d{4}-\d{2}-\d{2})/)) ||
      bodyText.match(/(\d{4}-\d{2}-\d{2})\s*\(?v\d+\.\d+\)?/);
    const verEl = detailDoc.querySelector('span.version');
    const verMatch = (verEl && (verEl.textContent || '').match(/(v?\d+\.\d+(?:\.\d+)?)/)) ||
      bodyText.match(/\d{4}-\d{2}-\d{2}\s*\(?(v?\d+\.\d+(?:\.\d+)?)\)?/);

    const version = formatVersion(meta.version || nextVer || (verMatch ? verMatch[1] : 'v13.3'));
    const updatedAt = meta.updatedAt || nextDate || (dateMatch ? dateMatch[1] : '');
    const titleEl = detailDoc.querySelector('h2') || detailDoc.querySelector('strong');
    const title = meta.title || (titleEl ? (titleEl.textContent || '').trim() : ('루트 #' + id));
    const weaponType = nextWeapon || meta.weaponType || '';

    return {
      id,
      title,
      weaponType,
      recommendations,
      pickRatePct: 0,
      winRatePct,
      top3RatePct,
      avgRank,
      description,
      zones,
      zoneCount,
      droneCount,
      tacticalSkill,
      traits,
      coreItems,
      lateItems,
      version,
      updatedAt
    };
  }

  async function fetchDoc(url) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const res = await fetch(url, { credentials: 'include', cache: 'no-store' });
        if (res.ok) {
          const html = await res.text();
          if (html && html.length > 200) {
            return new DOMParser().parseFromString(html, 'text/html');
          }
        }
        if (attempt === 0 && (res.status === 429 || res.status >= 500)) {
          await new Promise((r) => setTimeout(r, 200));
          continue;
        }
        return null;
      } catch (_e) {
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 200));
          continue;
        }
        return null;
      }
    }
    return null;
  }

  async function extractCardsViaHiddenIframe(url, cardMap, filterWeaponKey, timeoutMs) {
    if (typeof document === 'undefined' || !window.location || !window.location.hostname.includes('dak.gg')) {
      return [];
    }
    let iframe = null;
    try {
      iframe = document.createElement('iframe');
      iframe.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;border:0;';
      iframe.setAttribute('aria-hidden', 'true');
      iframe.src = url;
      document.body.appendChild(iframe);
      let weaponOpts = [];
      const maxWaitMs = typeof timeoutMs === 'number' && timeoutMs > 0 ? timeoutMs : 1200;
      const startTime = Date.now();
      while (Date.now() - startTime < maxWaitMs) {
        await new Promise((res) => setTimeout(res, 120));
        let iDoc = null;
        try { iDoc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document); } catch (_e) { break; }
        if (!iDoc || !iDoc.body) continue;
        const linkCount = iDoc.querySelectorAll('a[href*="/er/routes/"]').length;
        if (linkCount > 0) {
          extractCardsFromDoc(iDoc, cardMap, filterWeaponKey);
          weaponOpts = extractWeaponOptions(iDoc);
          if (cardMap.size > 0) break;
        }
      }
      return weaponOpts;
    } catch (_err) {
      return [];
    } finally {
      if (iframe && iframe.parentNode) iframe.parentNode.removeChild(iframe);
    }
  }

  function toTierSnap(card) {
    if (!card) return null;
    const hasTop3 = typeof card.top3RatePct === 'number' && card.top3RatePct > 0;
    const hasAvg = typeof card.avgRank === 'number' && card.avgRank >= 1 && card.avgRank <= 8;
    const hasWin = typeof card.listWinRatePct === 'number' && card.listWinRatePct > 0;
    if (!hasTop3 && !hasAvg && !hasWin) return null;
    return {
      top3RatePct: hasTop3 ? card.top3RatePct : undefined,
      avgRank: hasAvg ? card.avgRank : undefined,
      winRatePct: hasWin ? card.listWinRatePct : undefined,
      pickRatePct: typeof card.pickRatePct === 'number' ? card.pickRatePct : undefined,
      recommendations: typeof card.listRecommendations === 'number' ? card.listRecommendations : undefined
    };
  }

  function computeTierSimilarity(mithril, in1k) {
    if (!mithril || !in1k) return { comparable: false };
    const hasTop3 = typeof mithril.top3RatePct === 'number' && mithril.top3RatePct > 0 && typeof in1k.top3RatePct === 'number' && in1k.top3RatePct > 0;
    const hasAvg = typeof mithril.avgRank === 'number' && mithril.avgRank >= 1 && mithril.avgRank <= 8 && typeof in1k.avgRank === 'number' && in1k.avgRank >= 1 && in1k.avgRank <= 8;
    const hasWin = typeof mithril.winRatePct === 'number' && mithril.winRatePct > 0 && typeof in1k.winRatePct === 'number' && in1k.winRatePct > 0;
    if (!hasTop3 && !hasAvg && !hasWin) return { comparable: false };

    const top3DiffPct = hasTop3 ? Math.round(Math.abs(mithril.top3RatePct - in1k.top3RatePct) * 100) / 100 : undefined;
    const avgRankDiff = hasAvg ? Math.round(Math.abs(mithril.avgRank - in1k.avgRank) * 100) / 100 : undefined;
    const winDiff = hasWin ? Math.round(Math.abs(mithril.winRatePct - in1k.winRatePct) * 100) / 100 : undefined;
    const combinedAvgTop3Pct = hasTop3 ? Math.round(((mithril.top3RatePct + in1k.top3RatePct) / 2) * 100) / 100 : undefined;
    const combinedAvgRank = hasAvg ? Math.round(((mithril.avgRank + in1k.avgRank) / 2) * 100) / 100 : undefined;
    const combinedAvgWinRatePct = hasWin ? Math.round(((mithril.winRatePct + in1k.winRatePct) / 2) * 100) / 100 : undefined;

    let tierGap = 0;
    if (top3DiffPct !== undefined && avgRankDiff !== undefined) {
      tierGap = (top3DiffPct / 4.5) * 0.55 + (avgRankDiff / 0.25) * 0.45;
    } else if (top3DiffPct !== undefined) {
      tierGap = top3DiffPct / 4.5;
    } else if (avgRankDiff !== undefined) {
      tierGap = avgRankDiff / 0.25;
    } else if (winDiff !== undefined) {
      tierGap = winDiff / 2.5;
    }

    const similarityScore = Math.round(Math.max(0, Math.min(100, 100 * Math.exp(-tierGap * 0.55))) * 10) / 10;
    return { comparable: true, top3DiffPct, avgRankDiff, combinedAvgTop3Pct, combinedAvgRank, combinedAvgWinRatePct, similarityScore };
  }

  const NEW_TAB_PENDING_KEY = 'dak_pending_newtab_v1';

  function getAnalysisCacheKey(character, weaponKey, relaxedMode, excludeTier) {
    return [
      String(character || '').toLowerCase(),
      String(weaponKey || 'ALL').toLowerCase(),
      relaxedMode ? '1' : '0',
      excludeTier ? '1' : '0'
    ].join('|');
  }

  async function readRefreshEpoch(rawKey) {
    if (!rawKey || typeof chrome === 'undefined' || !chrome.storage || !chrome.storage.local) return 0;
    try {
      const epochKey = REFRESH_EPOCH_PREFIX + rawKey;
      const stored = await chrome.storage.local.get(epochKey);
      const val = stored && stored[epochKey];
      return typeof val === 'number' && !Number.isNaN(val) ? val : 0;
    } catch (_e) {
      return 0;
    }
  }

  async function readAnalysisCache(cacheKey, rawKey) {
    const epochTs = await readRefreshEpoch(rawKey);
    const memHit = memoryAnalysisCache.get(cacheKey);
    if (memHit) {
      if (memHit.ts >= epochTs && Date.now() - memHit.ts < ANALYSIS_CACHE_TTL_MS) {
        return memHit.data;
      }
      memoryAnalysisCache.delete(cacheKey);
    }
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      try {
        const itemKey = ANALYSIS_CACHE_PREFIX + cacheKey;
        const stored = await chrome.storage.local.get(itemKey);
        const hit = stored && stored[itemKey];
        if (hit && hit.data && (hit.ts || 0) >= epochTs && Date.now() - (hit.ts || 0) < ANALYSIS_CACHE_TTL_MS) {
          memoryAnalysisCache.set(cacheKey, hit);
          return hit.data;
        }
      } catch (_e) {}
    }
    return null;
  }

  async function writeAnalysisCache(cacheKey, data, minTs) {
    if (!data || !data.totalEvaluated) return;
    const entry = { ts: Math.max(Date.now(), minTs || 0), data };
    memoryAnalysisCache.set(cacheKey, entry);
    if (memoryAnalysisCache.size > 12) {
      const oldestKey = memoryAnalysisCache.keys().next().value;
      if (oldestKey) memoryAnalysisCache.delete(oldestKey);
    }
    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
      try {
        await chrome.storage.local.set({ [ANALYSIS_CACHE_PREFIX + cacheKey]: entry });
      } catch (_e) {}
    }
  }

  function readRawPoolCache(rawKey, epochTs) {
    const hit = rawAnalysisPoolCache.get(rawKey);
    if (!hit) return null;
    if ((epochTs && (hit.ts || 0) < epochTs) || Date.now() - (hit.ts || 0) >= ANALYSIS_CACHE_TTL_MS) {
      rawAnalysisPoolCache.delete(rawKey);
      return null;
    }
    return hit;
  }

  function writeRawPoolCache(rawKey, entry, minTs) {
    if (!entry || !Array.isArray(entry.detailed) || entry.detailed.length === 0) return;
    rawAnalysisPoolCache.set(rawKey, Object.assign({}, entry, { ts: Math.max(Date.now(), minTs || 0) }));
    if (rawAnalysisPoolCache.size > 6) {
      const oldestKey = rawAnalysisPoolCache.keys().next().value;
      if (oldestKey) rawAnalysisPoolCache.delete(oldestKey);
    }
  }

  function isLiveDocAligned(doc, liveUrl, targetCharacter, urlWeapon) {
    if (!doc || typeof doc.querySelector !== 'function') return true;
    const targetLower = String(targetCharacter || '').toLowerCase();
    if (!targetLower) return true;

    const canonical = doc.querySelector('link[rel="canonical"]');
    if (canonical && typeof canonical.getAttribute === 'function') {
      const ch = canonical.getAttribute('href') || '';
      const cm = ch.match(/\/er\/characters\/([^/?#]+)/i);
      if (cm && cm[1] && normalizeChar(decodeURIComponent(cm[1])).toLowerCase() !== targetLower) {
        return false;
      }
    }

    const heading = doc.querySelector('h1');
    if (heading && heading.textContent) {
      const hRaw = String(heading.textContent).replace(/\s+/g, ' ').trim();
      const hClean = hRaw.replace(/^(?:단검|쌍검|양손검|도끼|글러브|톤파|방망이|채찍|투척|암기|활|석궁|권총|돌격\s*소총|저격총|망치|창|쌍절곤|레이피어|기타|카메라|아르카나|VF의수)\s+/, '').trim();
      const hEntry = findCharacterEntry(hClean);
      if (hEntry && hEntry.dakSlug.toLowerCase() !== targetLower) {
        return false;
      }
    }

    if (typeof doc.querySelectorAll === 'function') {
      const weaponCharLinks = Array.from(doc.querySelectorAll('a.weapon[href*="/er/characters/"]'));
      if (weaponCharLinks.length > 0) {
        const matchesTarget = weaponCharLinks.some((a) => {
          const href = a.getAttribute ? (a.getAttribute('href') || '') : '';
          const m = href.match(/\/er\/characters\/([^/?#]+)/i);
          return m && m[1] && normalizeChar(decodeURIComponent(m[1])).toLowerCase() === targetLower;
        });
        if (!matchesTarget) return false;
      }

      if (urlWeapon && urlWeapon.toUpperCase() !== 'ALL' && String(liveUrl || '').includes('/er/characters/')) {
        const expectedWeaponKey = normalizeWeaponKey(urlWeapon);
        const selectedInfo = doc.querySelector('.weapon-info.selected');
        if (selectedInfo && selectedInfo.querySelector) {
          const nameEl = selectedInfo.querySelector('.weapon-info-name');
          const selName = nameEl && nameEl.textContent ? nameEl.textContent.replace(/\s+/g, ' ').trim() : '';
          if (selName && WEAPON_CODE_TO_KO[normalizeWeaponKey(selName)] !== undefined && normalizeWeaponKey(selName) !== expectedWeaponKey) {
            return false;
          }
        }
      }
    }
    return true;
  }

  function cloneRouteForEval(r) {
    return Object.assign({}, r, {
      zones: Array.isArray(r.zones) ? r.zones.slice() : [],
      coreItems: Array.isArray(r.coreItems) ? r.coreItems.slice() : [],
      lateItems: Array.isArray(r.lateItems) ? r.lateItems.slice() : [],
      traits: Array.isArray(r.traits) ? r.traits.slice() : []
    });
  }

  function detectHasMorePages(doc, cardCount, targetPageNum) {
    if (!doc || !doc.querySelectorAll) return cardCount >= 18;
    const pageStr = String(targetPageNum || 2);
    const links = Array.from(doc.querySelectorAll('a[href*="page="]'));
    for (const a of links) {
      const href = a.getAttribute('href') || '';
      const pm = href.match(/[?&]page=(\d+)/i);
      if (pm && Number(pm[1]) >= Number(pageStr)) return true;
    }
    const nextScript = doc.querySelector('script#__NEXT_DATA__');
    if (nextScript && nextScript.textContent) {
      try {
        const json = JSON.parse(nextScript.textContent);
        const pp = (json && json.props && json.props.pageProps) || {};
        if (pp.hasNextPage === true || pp.nextPage) return true;
        if (typeof pp.totalPages === 'number' && pp.totalPages >= Number(pageStr)) return true;
      } catch (_e) {}
    }
    return cardCount >= 15;
  }

  async function analyzeCharacterFromDak(targetCharacter, liveContext, options) {
    await loadDynamicRosterFromStorage();
    const rawLiveUrl = liveContext && liveContext.url ? liveContext.url : '';
    const rawLiveDoc = liveContext && liveContext.doc ? liveContext.doc : null;
    const character = normalizeChar(targetCharacter);
    if (!character) {
      throw new Error('실험체 이름을 인식하지 못했습니다.');
    }
    const relaxedMode = Boolean(options && options.relaxed);
    const excludeTier = (options && options.excludeTier !== undefined) ? Boolean(options.excludeTier) : true;
    const forceRefresh = Boolean(options && options.forceRefresh);
    const liveCharMatches = Boolean(
      rawLiveUrl && extractCharacterFromInputOrUrl(rawLiveUrl, rawLiveDoc).toLowerCase() === character.toLowerCase()
    );
    const rawUrlWeapon = liveCharMatches ? extractWeaponFromUrl(rawLiveUrl) : '';
    const liveAligned = liveCharMatches && isLiveDocAligned(rawLiveDoc, rawLiveUrl, character, rawUrlWeapon);
    const liveUrl = liveCharMatches ? rawLiveUrl : '';
    const liveDoc = liveAligned ? rawLiveDoc : null;

    if (liveDoc) {
      const liveFound = extractDynamicCharactersFromDoc(liveDoc, liveUrl);
      if (liveFound.length > 0) saveDynamicRosterToStorage(liveFound);
    }

    const liveWeaponOptions = extractWeaponOptions(liveDoc);
    const activeFromLiveDom = liveWeaponOptions.find((w) => w.active);
    const urlWeapon = extractWeaponFromUrl(liveUrl);
    const liveTier = extractTierFromUrl(liveUrl);
    const explicitWeapon = options && options.weaponType ? String(options.weaponType).trim() : '';

    // On /er/characters/{Char} without ?weaponType=, auto-match the default selected weapon tab (e.g. 양손검)
    const isCharPageWithoutWeaponParam = Boolean(
      liveUrl.includes('/er/characters/') && !liveUrl.includes('/routes') && !urlWeapon && activeFromLiveDom && activeFromLiveDom.code
    );
    const requestedWeaponRaw =
      explicitWeapon ||
      urlWeapon ||
      (isCharPageWithoutWeaponParam ? activeFromLiveDom.code : '') ||
      'ALL';
    const selectedWeapon = requestedWeaponRaw && requestedWeaponRaw.toUpperCase() !== 'ALL' ? requestedWeaponRaw : 'ALL';
    const targetWeaponKey = normalizeWeaponKey(selectedWeapon);
    const selectedWeaponKo = selectedWeapon === 'ALL' ? 'ALL' : getWeaponDisplayLabel(selectedWeapon);

    const rawCacheKey = [String(character || '').toLowerCase(), String(targetWeaponKey || 'ALL').toLowerCase()].join('|');
    const cacheKey = getAnalysisCacheKey(character, targetWeaponKey, relaxedMode, excludeTier);
    let activeEpochTs = 0;
    if (forceRefresh) {
      const prevEpoch = await readRefreshEpoch(rawCacheKey);
      activeEpochTs = Math.max(Date.now() + 1, prevEpoch + 1);
      rawAnalysisPoolCache.delete(rawCacheKey);
      for (const k of Array.from(memoryAnalysisCache.keys())) {
        if (k.startsWith(rawCacheKey + '|')) memoryAnalysisCache.delete(k);
      }
      if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
        try {
          await chrome.storage.local.set({ [REFRESH_EPOCH_PREFIX + rawCacheKey]: activeEpochTs });
          if (typeof chrome.storage.local.remove === 'function') {
            for (const rFlag of ['0', '1']) {
              for (const tFlag of ['0', '1']) {
                await chrome.storage.local.remove(ANALYSIS_CACHE_PREFIX + rawCacheKey + '|' + rFlag + '|' + tFlag);
              }
            }
          }
        } catch (_e) {}
      }
    } else {
      const cachedResult = await readAnalysisCache(cacheKey, rawCacheKey);
      if (cachedResult) {
        return Object.assign({}, cachedResult, { fromCache: true });
      }
    }

    // Separate weapon codes between /er/routes (e.g. Throw/OneHandSword) and /er/characters/{Char}/routes (e.g. HighAngleFire/Dagger)
    const matchedLiveWeaponOpt = liveWeaponOptions.find((w) => normalizeWeaponKey(w.code) === targetWeaponKey || normalizeWeaponKey(w.label) === targetWeaponKey);
    let listWeaponCode =
      selectedWeapon === 'ALL'
        ? 'ALL'
        : ((matchedLiveWeaponOpt && matchedLiveWeaponOpt.routesCode) || KO_TO_WEAPON_CODE[selectedWeaponKo] || KO_TO_WEAPON_CODE[targetWeaponKey] || selectedWeapon);
    const charWeaponCode =
      selectedWeapon === 'ALL'
        ? 'ALL'
        : ((matchedLiveWeaponOpt && matchedLiveWeaponOpt.charsCode) || KO_TO_CHARS_WEAPON_CODE[selectedWeaponKo] || KO_TO_CHARS_WEAPON_CODE[targetWeaponKey] || selectedWeapon);

    const makeListBaseUrl = (wCode) =>
      'https://dak.gg/er/routes?character=' + encodeURIComponent(character) +
      (wCode && wCode !== 'ALL' ? '&weaponType=' + encodeURIComponent(wCode) : '');
    let listBaseUrl = makeListBaseUrl(listWeaponCode);
    let listPage1Url = listBaseUrl + '&page=1';
    let listPage2Url = listBaseUrl + '&page=2';
    let listPage3Url = listBaseUrl + '&page=3';
    const charRoutesRoot = 'https://dak.gg/er/characters/' + encodeURIComponent(character) +
      '/routes?matchingMode=RANK&teamMode=SQUAD';
    const weaponSuffix = charWeaponCode !== 'ALL' ? '&weaponType=' + encodeURIComponent(charWeaponCode) : '';
    const charRoutesUrl = charRoutesRoot + weaponSuffix;
    const metTierUrl = charRoutesRoot + '&tier=meteorite_plus' + weaponSuffix;
    const mithrilPlusTierUrl = charRoutesRoot + '&tier=mithril_plus' + weaponSuffix;
    const mithrilTierUrl = charRoutesRoot + '&tier=mithril' + weaponSuffix;
    const in1000TierUrl = charRoutesRoot + '&tier=in1000' + weaponSuffix;
    const charOverviewUrl = 'https://dak.gg/er/characters/' + encodeURIComponent(character) + '?matchingMode=RANK&teamMode=SQUAD';

    const canUseHiddenIframe = Boolean(
      typeof document !== 'undefined' &&
      typeof window !== 'undefined' &&
      window.location &&
      window.location.hostname &&
      window.location.hostname.includes('dak.gg')
    );

    const liveWeaponKey = normalizeWeaponKey(urlWeapon || 'ALL');
    const isLiveListPage1 = Boolean(
      liveDoc &&
      liveUrl.includes('/er/routes') &&
      liveUrl.toLowerCase().includes('character=' + encodeURIComponent(character).toLowerCase()) &&
      liveWeaponKey === targetWeaponKey &&
      !liveUrl.includes('page=2') &&
      !liveUrl.includes('page=3')
    );
    const isLiveListPage2 = Boolean(
      liveDoc &&
      liveUrl.includes('/er/routes') &&
      liveUrl.toLowerCase().includes('character=' + encodeURIComponent(character).toLowerCase()) &&
      liveWeaponKey === targetWeaponKey &&
      liveUrl.includes('page=2')
    );
    const isLiveCharRoutesPath = Boolean(
      liveDoc &&
      liveWeaponKey === targetWeaponKey &&
      liveUrl.toLowerCase().includes('/er/characters/' + encodeURIComponent(character).toLowerCase() + '/routes')
    );
    const isLiveCharDefaultTier = Boolean(isLiveCharRoutesPath && (!liveTier || liveTier === 'diamond_plus' || liveTier === 'diamond'));
    const isLiveMetTier = Boolean(isLiveCharRoutesPath && liveTier === 'meteorite_plus');
    const isLiveMithrilTier = Boolean(isLiveCharRoutesPath && (liveTier === 'mithril_plus' || liveTier === 'mithril'));
    const isLiveIn1000Tier = Boolean(isLiveCharRoutesPath && liveTier === 'in1000');

    const fetchOnDemandTiers = async () => {
      const [mithrilPlusDoc, in1000Doc] = await Promise.all([
        isLiveMithrilTier ? Promise.resolve(liveDoc) : fetchDoc(mithrilPlusTierUrl),
        isLiveIn1000Tier ? Promise.resolve(liveDoc) : fetchDoc(in1000TierUrl)
      ]);
      const mMap = new Map();
      extractCardsFromDoc(mithrilPlusDoc, mMap, targetWeaponKey);
      if (mMap.size === 0 && !isLiveMithrilTier) {
        const mithrilFallbackDoc = await fetchDoc(mithrilTierUrl);
        if (mithrilFallbackDoc) {
          extractCardsFromDoc(mithrilFallbackDoc, mMap, targetWeaponKey);
        }
      }
      const iMap = new Map();
      extractCardsFromDoc(in1000Doc, iMap, targetWeaponKey);
      if (canUseHiddenIframe && (mMap.size === 0 || iMap.size === 0)) {
        const tierIframes = [];
        if (mMap.size === 0) {
          tierIframes.push((async () => {
            await extractCardsViaHiddenIframe(mithrilPlusTierUrl, mMap, targetWeaponKey, 1200);
            if (mMap.size === 0) {
              await extractCardsViaHiddenIframe(mithrilTierUrl, mMap, targetWeaponKey, 1200);
            }
          })());
        }
        if (iMap.size === 0) {
          tierIframes.push(extractCardsViaHiddenIframe(in1000TierUrl, iMap, targetWeaponKey, 1200));
        }
        if (tierIframes.length > 0) await Promise.all(tierIframes);
      }
      return { mithrilMap: mMap, in1000Map: iMap };
    };

    const currentEpochTs = !forceRefresh ? await readRefreshEpoch(rawCacheKey) : 0;
    let rawHit = !forceRefresh ? readRawPoolCache(rawCacheKey, currentEpochTs) : null;
    let detailed = [];
    let totalPool = 0;
    let populationTier = 'diamond';
    let populationFallbackApplied = true;
    let weaponOptions = [];

    if (rawHit) {
      listPage1Url = rawHit.listPage1Url || listPage1Url;
      totalPool = rawHit.totalPool || 0;
      populationTier = rawHit.populationTier || 'diamond';
      populationFallbackApplied = Boolean(rawHit.populationFallbackApplied);
      weaponOptions = Array.isArray(rawHit.weaponOptions) ? rawHit.weaponOptions.map((w) => Object.assign({}, w)) : [];
      if (!excludeTier && !rawHit.tierFetched) {
        const tierRes = await fetchOnDemandTiers();
        rawHit.mithrilMap = tierRes.mithrilMap;
        rawHit.in1000Map = tierRes.in1000Map;
        rawHit.tierFetched = true;
        for (const baseRoute of rawHit.detailed) {
          const miCard = rawHit.mithrilMap.get(baseRoute.id);
          const iCard = rawHit.in1000Map.get(baseRoute.id);
          if (miCard && (!miCard.weaponType || selectedWeapon === 'ALL' || normalizeWeaponKey(miCard.weaponType) === targetWeaponKey)) {
            const snap = toTierSnap(miCard);
            if (snap) baseRoute.mithrilStats = snap;
          }
          if (iCard && (!iCard.weaponType || selectedWeapon === 'ALL' || normalizeWeaponKey(iCard.weaponType) === targetWeaponKey)) {
            const snap = toTierSnap(iCard);
            if (snap) baseRoute.in1000Stats = snap;
          }
        }
      }
      detailed = rawHit.detailed.map(cloneRouteForEval);
    } else {
      // Phase 1: fetch Diamond 1~2P + Meteorite+ primary pool in parallel; defer Mithril & In1000 until excludeTier === false
      const [doc1Raw, doc2Raw, metDoc, mithrilPlusDoc, in1000Doc] = await Promise.all([
        isLiveListPage1 ? Promise.resolve(liveDoc) : fetchDoc(listPage1Url),
        isLiveListPage2 ? Promise.resolve(liveDoc) : fetchDoc(listPage2Url),
        isLiveMetTier ? Promise.resolve(liveDoc) : fetchDoc(metTierUrl),
        !excludeTier ? (isLiveMithrilTier ? Promise.resolve(liveDoc) : fetchDoc(mithrilPlusTierUrl)) : Promise.resolve(null),
        !excludeTier ? (isLiveIn1000Tier ? Promise.resolve(liveDoc) : fetchDoc(in1000TierUrl)) : Promise.resolve(null)
      ]);

      let doc1 = doc1Raw;
      let doc2Eff = doc2Raw;
      let tempCheck = new Map();
      extractCardsFromDoc(doc1, tempCheck, targetWeaponKey);
      if (isLiveListPage1 && tempCheck.size === 0) {
        const fetchedP1 = await fetchDoc(listPage1Url);
        if (fetchedP1) {
          doc1 = fetchedP1;
          tempCheck = new Map();
          extractCardsFromDoc(doc1, tempCheck, targetWeaponKey);
        }
      }

      // Universal self-healing weapon code resolution for /er/routes (e.g. Dagger -> OneHandSword, HighAngleFire -> Throw)
      let doc1Weapons = extractWeaponOptions(doc1);
      if (selectedWeapon !== 'ALL') {
        const sidebarMatch = doc1Weapons.find((w) => normalizeWeaponKey(w.label) === targetWeaponKey || normalizeWeaponKey(w.code) === targetWeaponKey);
        const triedCodes = new Set([listWeaponCode.toLowerCase()]);
        const candidatesToTry = [];
        if (sidebarMatch && sidebarMatch.routesCode && !triedCodes.has(sidebarMatch.routesCode.toLowerCase())) {
          candidatesToTry.push(sidebarMatch.routesCode);
        }
        if (tempCheck.__sawDifferentWeapon || tempCheck.size === 0) {
          const aliases = WEAPON_ALIAS_CODES[targetWeaponKey] || [];
          for (const a of aliases) {
            if (!triedCodes.has(a.toLowerCase())) candidatesToTry.push(a);
          }
        }
        for (const candCode of candidatesToTry) {
          if (triedCodes.has(candCode.toLowerCase())) continue;
          triedCodes.add(candCode.toLowerCase());
          const candBaseUrl = makeListBaseUrl(candCode);
          const re1 = await fetchDoc(candBaseUrl + '&page=1');
          if (!re1) continue;
          const reMap = new Map();
          extractCardsFromDoc(re1, reMap, targetWeaponKey);
          const curClean = !tempCheck.__sawDifferentWeapon && tempCheck.size > 0;
          const nextClean = !reMap.__sawDifferentWeapon && reMap.size > 0;
          if ((nextClean && !curClean) || (sidebarMatch && sidebarMatch.routesCode && candCode.toLowerCase() === sidebarMatch.routesCode.toLowerCase() && !reMap.__sawDifferentWeapon) || (tempCheck.size === 0 && reMap.size > 0)) {
            listWeaponCode = candCode;
            listBaseUrl = candBaseUrl;
            listPage1Url = listBaseUrl + '&page=1';
            listPage2Url = listBaseUrl + '&page=2';
            listPage3Url = listBaseUrl + '&page=3';
            doc1 = re1;
            doc2Eff = await fetchDoc(listPage2Url);
            doc1Weapons = extractWeaponOptions(doc1);
            tempCheck = reMap;
            if (!reMap.__sawDifferentWeapon) break;
          }
        }
      }

      if (doc1) {
        const d1Chars = extractDynamicCharactersFromDoc(doc1, listPage1Url);
        if (d1Chars.length > 0) saveDynamicRosterToStorage(d1Chars);
      }

      // Phase 2: Combine page=1 and page=2; conditionally fetch page=3 ONLY if page=2 yielded routes and indicates page 3 exists
      const listCardMap = new Map();
      extractCardsFromDoc(doc1, listCardMap, targetWeaponKey);
      const beforeP2 = listCardMap.size;
      if (doc2Eff) {
        extractCardsFromDoc(doc2Eff, listCardMap, targetWeaponKey);
      }
      const addedP2 = listCardMap.size - beforeP2;
      let doc3Eff = null;
      if (doc2Eff && addedP2 > 0 && detectHasMorePages(doc2Eff, addedP2, 3)) {
        doc3Eff = await fetchDoc(listPage3Url);
        if (doc3Eff) extractCardsFromDoc(doc3Eff, listCardMap, targetWeaponKey);
      }
      const ssrListFoundCount = listCardMap.size;

      const metMap = new Map();
      extractCardsFromDoc(metDoc, metMap, targetWeaponKey);
      const mithrilMap = new Map();
      const in1000Map = new Map();
      if (!excludeTier) {
        extractCardsFromDoc(mithrilPlusDoc, mithrilMap, targetWeaponKey);
        if (mithrilMap.size === 0 && !isLiveMithrilTier) {
          const mithrilFallbackDoc = await fetchDoc(mithrilTierUrl);
          if (mithrilFallbackDoc) {
            extractCardsFromDoc(mithrilFallbackDoc, mithrilMap, targetWeaponKey);
          }
        }
        extractCardsFromDoc(in1000Doc, in1000Map, targetWeaponKey);
      }

      const hasListTop3Data = Array.from(listCardMap.values()).some((c) => c.top3RatePct != null && c.avgRank != null);
      let charDoc = isLiveCharDefaultTier ? liveDoc : null;
      if (!charDoc && (!hasListTop3Data && metMap.size === 0)) {
        charDoc = await fetchDoc(charRoutesUrl);
      }
      const charStatsMap = new Map();
      extractCardsFromDoc(charDoc, charStatsMap, targetWeaponKey);

      let iframeWeaponOptions = [];
      if (listCardMap.size === 0 && canUseHiddenIframe) {
        iframeWeaponOptions = await extractCardsViaHiddenIframe(listPage1Url, listCardMap, targetWeaponKey, 1200);
        if (selectedWeapon !== 'ALL' && iframeWeaponOptions.length > 0) {
          const iframeMatch = iframeWeaponOptions.find((w) => normalizeWeaponKey(w.label) === targetWeaponKey || normalizeWeaponKey(w.code) === targetWeaponKey);
          if (iframeMatch && iframeMatch.code && iframeMatch.code.toLowerCase() !== listWeaponCode.toLowerCase()) {
            listWeaponCode = iframeMatch.code;
            listBaseUrl = makeListBaseUrl(listWeaponCode);
            listPage1Url = listBaseUrl + '&page=1';
            listPage2Url = listBaseUrl + '&page=2';
            listPage3Url = listBaseUrl + '&page=3';
            listCardMap.clear();
            iframeWeaponOptions = await extractCardsViaHiddenIframe(listPage1Url, listCardMap, targetWeaponKey, 1200);
          }
        }
        if (listCardMap.size > 0) {
          const beforeIframeP2 = listCardMap.size;
          await extractCardsViaHiddenIframe(listPage2Url, listCardMap, targetWeaponKey, 1200);
          if (listCardMap.size > beforeIframeP2 && listCardMap.size <= 36) {
            await extractCardsViaHiddenIframe(listPage3Url, listCardMap, targetWeaponKey, 1200);
          }
        }
      }

      if (canUseHiddenIframe) {
        const hasListTop3AfterIframe = Array.from(listCardMap.values()).some((c) => c.top3RatePct != null && c.avgRank != null);
        const parallelIframes = [];
        if (!hasListTop3AfterIframe && charStatsMap.size === 0 && metMap.size === 0) {
          parallelIframes.push(extractCardsViaHiddenIframe(charRoutesUrl, charStatsMap, targetWeaponKey, 1200));
        }
        if (metMap.size === 0) {
          parallelIframes.push(extractCardsViaHiddenIframe(metTierUrl, metMap, targetWeaponKey, 1200));
        }
        if (!excludeTier) {
          if (mithrilMap.size === 0) {
            parallelIframes.push((async () => {
              await extractCardsViaHiddenIframe(mithrilPlusTierUrl, mithrilMap, targetWeaponKey, 1200);
              if (mithrilMap.size === 0) {
                await extractCardsViaHiddenIframe(mithrilTierUrl, mithrilMap, targetWeaponKey, 1200);
              }
            })());
          }
          if (in1000Map.size === 0) {
            parallelIframes.push(extractCardsViaHiddenIframe(in1000TierUrl, in1000Map, targetWeaponKey, 1200));
          }
        }
        if (parallelIframes.length > 0) {
          await Promise.all(parallelIframes);
        }
      }

      // Adaptive primary population check: prefer Meteorite+ when sufficient; auto-switch to Diamond+ in early season
      const metSpanRecs = parseRecommendationSpans(metDoc).reduce((a, b) => a + b, 0);
      const metCardRecs = Array.from(metMap.values()).reduce((s, c) => s + Math.max(0, c.listRecommendations || 0), 0);
      const metRecSum = Math.max(metSpanRecs, metCardRecs);
      const metAdequate = metMap.size >= 3 && (metRecSum === 0 ? metMap.size >= 5 : metRecSum >= 300);
      populationTier = metAdequate ? 'meteorite' : 'diamond';
      populationFallbackApplied = !metAdequate;

      // Merge: listCardMap is authoritative for which routes belong to the selected weapon;
      // when metAdequate is true, overlay Meteorite+ metrics on matching routes cleanly.
      const cardMap = new Map();
      if (metAdequate) {
        for (const [id, mItem] of metMap.entries()) {
          if (selectedWeapon !== 'ALL' && mItem.weaponType && normalizeWeaponKey(mItem.weaponType) !== targetWeaponKey) {
            continue;
          }
          const listMatch = listCardMap.get(id);
          const charExtra = charStatsMap.get(id);
          const merged = Object.assign({}, listMatch || {}, charExtra || {}, mItem);
          if (!merged.zones || merged.zones.length === 0) {
            merged.zones = (listMatch && listMatch.zones) || (charExtra && charExtra.zones) || [];
          }
          if (!merged.listRecommendations && listMatch && listMatch.listRecommendations) {
            merged.listRecommendations = listMatch.listRecommendations;
          }
          cardMap.set(id, merged);
        }
      }
      for (const [id, item] of listCardMap.entries()) {
        if (cardMap.has(id)) continue;
        const charExtra = charStatsMap.get(id);
        if (charExtra) {
          if (charExtra.top3RatePct != null && item.top3RatePct == null) item.top3RatePct = charExtra.top3RatePct;
          if (charExtra.avgRank != null && item.avgRank == null) item.avgRank = charExtra.avgRank;
          if (charExtra.updatedAt && !item.updatedAt) item.updatedAt = charExtra.updatedAt;
          if (charExtra.version && !item.version) item.version = formatVersion(charExtra.version);
          if (charExtra.weaponType && !item.weaponType) item.weaponType = charExtra.weaponType;
        }
        cardMap.set(id, item);
      }
      if (selectedWeapon === 'ALL' || listCardMap.size === 0) {
        for (const [id, charItem] of charStatsMap.entries()) {
          if (cardMap.has(id)) continue;
          if (selectedWeapon !== 'ALL' && charItem.weaponType && normalizeWeaponKey(charItem.weaponType) !== targetWeaponKey) {
            continue;
          }
          cardMap.set(id, charItem);
        }
      } else if (selectedWeapon !== 'ALL') {
        for (const [id, charItem] of charStatsMap.entries()) {
          if (!cardMap.has(id) && charItem.weaponType && normalizeWeaponKey(charItem.weaponType) === targetWeaponKey) {
            cardMap.set(id, charItem);
          }
        }
      }

      // Attach weapon-isolated Mithril, Meteorite+, & In1000 snapshots onto matching routes
      for (const [id, item] of cardMap.entries()) {
        const mCard = metMap.get(id);
        const miCard = mithrilMap.get(id);
        const iCard = in1000Map.get(id);
        if (miCard && (!miCard.weaponType || selectedWeapon === 'ALL' || normalizeWeaponKey(miCard.weaponType) === targetWeaponKey)) {
          const snap = toTierSnap(miCard);
          if (snap) item.mithrilStats = snap;
        }
        if (mCard && (!mCard.weaponType || selectedWeapon === 'ALL' || normalizeWeaponKey(mCard.weaponType) === targetWeaponKey)) {
          const snap = toTierSnap(mCard);
          if (snap) item.meteoriteStats = snap;
        }
        if (iCard && (!iCard.weaponType || selectedWeapon === 'ALL' || normalizeWeaponKey(iCard.weaponType) === targetWeaponKey)) {
          const snap = toTierSnap(iCard);
          if (snap) item.in1000Stats = snap;
        }
      }

      weaponOptions = mergeWeaponOptions([
        liveWeaponOptions,
        doc1Weapons,
        iframeWeaponOptions
      ]);

      if (weaponOptions.length === 0) {
        const overviewDoc = await fetchDoc(charOverviewUrl);
        if (overviewDoc) {
          weaponOptions = mergeWeaponOptions([weaponOptions, extractWeaponOptions(overviewDoc)]);
          const ovChars = extractDynamicCharactersFromDoc(overviewDoc, charOverviewUrl);
          if (ovChars.length > 0) saveDynamicRosterToStorage(ovChars);
        }
      }

      // Mark active weapon pill cleanly by normalized weapon key
      weaponOptions = weaponOptions.map((w) => Object.assign({}, w, {
        active: selectedWeapon !== 'ALL'
          ? (normalizeWeaponKey(w.code) === targetWeaponKey || normalizeWeaponKey(w.label) === targetWeaponKey)
          : false
      }));

      const ssrPoolCounts = ssrListFoundCount > 0 ? [
        ...parseRecommendationSpans(doc1),
        ...parseRecommendationSpans(doc2Eff),
        ...parseRecommendationSpans(doc3Eff)
      ] : [];

      totalPool = metAdequate && metRecSum > 0 ? metRecSum : ssrPoolCounts.reduce((a, b) => a + b, 0);
      if (totalPool === 0 && cardMap.size > 0) {
        for (const c of cardMap.values()) {
          totalPool += c.listRecommendations || 0;
        }
      }

      // Bandwidth saver: pre-evaluate tier similarity & prune candidates before detail fetches
      const effectiveMinPickPct = relaxedMode ? 0.45 : 0.65; // 0.7% ± 0.05%
      const preMinRec = totalPool > 0
        ? Math.max(1, Math.ceil((totalPool * effectiveMinPickPct) / 100 - 1e-9))
        : 1;
      let latestListVer = '';
      for (const c of cardMap.values()) {
        if (c.version && (!latestListVer || compareVersions(c.version, latestListVer) > 0)) {
          latestListVer = c.version;
        }
      }
      const allCards = Array.from(cardMap.values()).sort((a, b) => (b.listRecommendations || 0) - (a.listRecommendations || 0));
      const preFiltered = allCards.filter((c) => {
        if (totalPool > 0 && c.listRecommendations && c.listRecommendations < preMinRec) return false;
        if (c.zoneCount && c.zoneCount > 2) return false;
        if (latestListVer && c.version && compareVersions(c.version, latestListVer) !== 0 && !isPrevMinor(c.version, latestListVer)) {
          return false;
        }
        return true;
      });

      const baseCandidates = preFiltered.length >= 3 ? preFiltered : allCards;
      // Pre-tier prioritization so top 12 detail fetches focus on Mithril×In1000 tier-consistent candidates when enabled
      const preTierPairs = baseCandidates.map((c) => ({ c, sim: computeTierSimilarity(c.mithrilStats, c.in1000Stats) }));
      const comparablePre = preTierPairs.filter((x) => x.sim.comparable && typeof x.sim.similarityScore === 'number');
      let orderedCandidates = baseCandidates;
      if (!excludeTier && comparablePre.length >= 2) {
        const sortedPreScores = comparablePre.map((x) => x.sim.similarityScore).sort((a, b) => a - b);
        const midPre = Math.floor(sortedPreScores.length / 2);
        const medianPre = sortedPreScores.length % 2 === 1 ? sortedPreScores[midPre] : (sortedPreScores[midPre - 1] + sortedPreScores[midPre]) / 2;
        const preBench = Math.round(Math.min(72, Math.max(55, medianPre - 10)) * 10) / 10;
        const top2Ids = new Set(allCards.slice(0, 2).map((c) => c.id));
        orderedCandidates = preTierPairs
          .slice()
          .sort((a, b) => {
            const aKeep = top2Ids.has(a.c.id) ? 1 : 0;
            const bKeep = top2Ids.has(b.c.id) ? 1 : 0;
            if (aKeep !== bKeep) return bKeep - aKeep;
            const aDiverged = a.sim.comparable && a.sim.similarityScore + 1e-9 < preBench ? 1 : 0;
            const bDiverged = b.sim.comparable && b.sim.similarityScore + 1e-9 < preBench ? 1 : 0;
            if (aDiverged !== bDiverged) return aDiverged - bDiverged;
            return (b.c.listRecommendations || 0) - (a.c.listRecommendations || 0);
          })
          .map((x) => x.c);
      }

      const candidateEntries = orderedCandidates.slice(0, 12);
      for (let i = 0; i < candidateEntries.length; i += 6) {
        const batch = candidateEntries.slice(i, i + 6);
        const batchResults = await Promise.all(
          batch.map(async (meta) => {
            const detailDoc = await fetchDoc('https://dak.gg/er/routes/' + meta.id);
            if (!detailDoc) return null;
            const payload = extractDetailPayloadFromDoc(detailDoc, meta, liveDoc);
            if (payload) {
              if (meta.mithrilStats) payload.mithrilStats = meta.mithrilStats;
              if (meta.meteoriteStats) payload.meteoriteStats = meta.meteoriteStats;
              if (meta.in1000Stats) payload.in1000Stats = meta.in1000Stats;
            }
            return payload;
          })
        );
        for (const item of batchResults) {
          if (item) detailed.push(item);
        }
      }

      // Post-detail strict weapon isolation: discard any route confirmed to belong to a different weapon!
      // If mixed weapons were detected anywhere in list or detail, also reject unlabelled routes whenever verified matches exist.
      if (selectedWeapon !== 'ALL') {
        const beforeFilterLen = detailed.length;
        const sawMixedInDetail = detailed.some((item) => item.weaponType && normalizeWeaponKey(item.weaponType) !== targetWeaponKey);
        const listMixedDetected = Boolean(listCardMap.__sawDifferentWeapon || (listCardMap.__seenWeapons && listCardMap.__seenWeapons.size > 1) || sawMixedInDetail);
        const hasVerifiedMatch = detailed.some((item) => item.weaponType && normalizeWeaponKey(item.weaponType) === targetWeaponKey);
        detailed = detailed.filter((item) => {
          if (item.weaponType) {
            return normalizeWeaponKey(item.weaponType) === targetWeaponKey;
          }
          return !(listMixedDetected && hasVerifiedMatch);
        });
        if (detailed.length !== beforeFilterLen) {
          totalPool = detailed.reduce((sum, item) => sum + Math.max(0, item.recommendations || 0), 0);
        }
      }

      // Backfill totalPool if list spans were CSR-empty so pickRate never collapses to 0%
      if (totalPool === 0 && detailed.length > 0) {
        totalPool = detailed.reduce((sum, item) => sum + Math.max(0, item.recommendations || 0), 0);
      }

      const rawSnapshot = {
        listPage1Url,
        totalPool,
        populationTier,
        populationFallbackApplied,
        weaponOptions: weaponOptions.map((w) => Object.assign({}, w)),
        metMap,
        mithrilMap,
        in1000Map,
        tierFetched: !excludeTier,
        detailed: detailed.map(cloneRouteForEval)
      };
      writeRawPoolCache(rawCacheKey, rawSnapshot, activeEpochTs);
      rawHit = rawAnalysisPoolCache.get(rawCacheKey) || rawSnapshot;
    }

    const effectiveMinPickPct = relaxedMode ? 0.45 : 0.65; // 0.7% ± 0.05%

    for (const item of detailed) {
      item.pickRatePct = totalPool > 0 ? Math.round((item.recommendations / totalPool) * 1000) / 10 : 0;
    }

    let latestVersion = formatVersion(detailed[0] ? detailed[0].version : 'v13.3');
    for (const d of detailed) {
      d.version = formatVersion(d.version);
      if (compareVersions(d.version, latestVersion) > 0) latestVersion = formatVersion(d.version);
    }

    // Top 1 & Top 2 recommended routes win-rate average -> adaptive win-rate hurdle
    const baseMinWinRate = 12.5;
    const validForTop2 = detailed
      .filter((d) => d.winRatePct > 0 && d.recommendations > 0)
      .sort((a, b) => (b.recommendations !== a.recommendations ? b.recommendations - a.recommendations : a.id - b.id));
    const top2Slice = validForTop2.slice(0, 2);
    const top2AvgWinRate = top2Slice.length > 0
      ? Math.round((top2Slice.reduce((s, x) => s + x.winRatePct, 0) / top2Slice.length) * 100) / 100
      : 0;
    let adaptiveWinRate = baseMinWinRate;
    if (top2AvgWinRate > 0) {
      if (top2AvgWinRate < baseMinWinRate - 0.1) {
        adaptiveWinRate = Math.max(9.0, Math.round((top2AvgWinRate - 0.5) * 10) / 10);
      } else if (top2AvgWinRate > baseMinWinRate + 1.1) {
        adaptiveWinRate = Math.min(14.0, Math.round((baseMinWinRate + (top2AvgWinRate - (baseMinWinRate + 1.1)) * 0.45) * 10) / 10);
      }
    }
    const minWinRate = relaxedMode ? Math.min(10.5, adaptiveWinRate) : adaptiveWinRate;

    // Character dynamic TOP3 <-> AvgRank proportional coefficient k & 1st-place conversion baseline
    const withPlacement = detailed.filter((d) => d.top3RatePct > 0 && d.avgRank >= 1 && d.avgRank <= 8);
    const sumStrength = withPlacement.reduce((s, d) => s + (9 - d.avgRank), 0);
    const sumTop3 = withPlacement.reduce((s, d) => s + d.top3RatePct, 0);
    const sumWin = withPlacement.reduce((s, d) => s + Math.max(0, d.winRatePct), 0);
    const charCoeff = sumTop3 > 0 ? Math.round((sumStrength / sumTop3) * 10000) / 10000 : 0.12;
    const baseWinToTop3 = sumTop3 > 0 ? Math.round((sumWin / sumTop3) * 10000) / 10000 : 0.31;

    const maxMonopolyPct = relaxedMode ? 100.0 : 55.0;
    const effectiveMinRec = totalPool > 0
      ? Math.max(1, Math.ceil((totalPool * effectiveMinPickPct) / 100 - 1e-9))
      : 1;

    const rejectionStats = { noDesc: 0, lowWin: 0, lowPick: 0, monopoly: 0, zoneOrDrone: 0, oldVer: 0, tierMismatch: 0 };

    // Mithril × In1000 cross-tier validation scoped per weapon
    const byWeaponForTier = new Map();
    for (const d of detailed) {
      const wKey = d.weaponType ? normalizeWeaponKey(d.weaponType) : (targetWeaponKey || 'ALL');
      const arr = byWeaponForTier.get(wKey) || [];
      arr.push(d);
      byWeaponForTier.set(wKey, arr);
    }
    const tierValidationMap = new Map();
    let tierValidationAvailable = false;
    const peerBenchmarks = [];
    for (const wGroup of byWeaponForTier.values()) {
      const hasMithrilGroup = wGroup.some((c) => Boolean(c.mithrilStats));
      const hasIn1kGroup = wGroup.some((c) => Boolean(c.in1000Stats));
      if (!hasMithrilGroup || !hasIn1kGroup) {
        for (const c of wGroup) {
          tierValidationMap.set(c.id, { status: 'unavailable', tierBonus: 0, mithril: c.mithrilStats, meteorite: c.meteoriteStats, in1000: c.in1000Stats });
        }
        continue;
      }
      tierValidationAvailable = true;
      const sims = wGroup.map((c) => ({ c, sim: computeTierSimilarity(c.mithrilStats, c.in1000Stats) }));
      const peerScores = sims.filter((x) => x.sim.comparable && typeof x.sim.similarityScore === 'number').map((x) => x.sim.similarityScore).sort((a, b) => a - b);
      let reqSim = 58;
      if (peerScores.length >= 2) {
        const mid = Math.floor(peerScores.length / 2);
        const median = peerScores.length % 2 === 1 ? peerScores[mid] : (peerScores[mid - 1] + peerScores[mid]) / 2;
        reqSim = Math.round(Math.min(72, Math.max(55, median - 10)) * 10) / 10;
      }
      peerBenchmarks.push(reqSim);
      for (const item of sims) {
        if (!item.sim.comparable) {
          tierValidationMap.set(item.c.id, {
            status: 'missing-tier',
            peerBenchmarkScore: reqSim,
            tierBonus: 0,
            mithril: item.c.mithrilStats,
            meteorite: item.c.meteoriteStats,
            in1000: item.c.in1000Stats
          });
        } else {
          const okTier = item.sim.similarityScore + 1e-9 >= reqSim;
          const tierBonus = okTier ? Math.round(((item.sim.similarityScore - 50) / 50) * 8 * 10) / 10 : 0;
          tierValidationMap.set(item.c.id, {
            status: okTier ? 'passed' : 'diverged',
            similarityScore: item.sim.similarityScore,
            top3DiffPct: item.sim.top3DiffPct,
            avgRankDiff: item.sim.avgRankDiff,
            combinedAvgTop3Pct: item.sim.combinedAvgTop3Pct,
            combinedAvgRank: item.sim.combinedAvgRank,
            combinedAvgWinRatePct: item.sim.combinedAvgWinRatePct,
            peerBenchmarkScore: reqSim,
            tierBonus,
            mithril: item.c.mithrilStats,
            meteorite: item.c.meteoriteStats,
            in1000: item.c.in1000Stats
          });
        }
      }
    }
    const tierPeerBenchmarkSimilarity = peerBenchmarks.length > 0
      ? Math.round((peerBenchmarks.reduce((a, b) => a + b, 0) / peerBenchmarks.length) * 10) / 10
      : undefined;

    const evalCandidate = (r, skipMonopoly) => {
      const reasons = [];
      const rawPct = totalPool > 0 ? (r.recommendations / totalPool) * 100 : 0;
      if (!relaxedMode && r.description.length === 0) reasons.push('noDesc');
      if (r.winRatePct + 1e-9 < minWinRate) reasons.push('lowWin');
      if (totalPool > 0 && (rawPct + 1e-9 < effectiveMinPickPct || r.recommendations < effectiveMinRec)) reasons.push('lowPick');
      if (!skipMonopoly && r.pickRatePct >= maxMonopolyPct) reasons.push('monopoly');
      if (r.zoneCount > 2 || r.droneCount > 1) reasons.push('zoneOrDrone');
      if (!excludeTier && tierValidationAvailable) {
        const tv = tierValidationMap.get(r.id);
        if (tv && (tv.status === 'diverged' || tv.status === 'missing-tier')) {
          reasons.push('tierMismatch');
        }
      }
      return reasons;
    };

    detailed.forEach((r) => {
      const rs = evalCandidate(r, false);
      rs.forEach((k) => { rejectionStats[k] = (rejectionStats[k] || 0) + 1; });
      if (compareVersions(r.version, latestVersion) !== 0 && !isPrevMinor(r.version, latestVersion)) {
        rejectionStats.oldVer += 1;
      }
    });

    let basePassed = detailed.filter((r) => evalCandidate(r, false).length === 0);

    // Adaptive relaxation for concentrated / low-pick weapons: lift monopoly cap if <2 candidates
    const nonMonopolyVersionValid = basePassed.filter(
      (r) => compareVersions(r.version, latestVersion) === 0 || isPrevMinor(r.version, latestVersion)
    );
    let monopolyRelaxed = false;
    if (nonMonopolyVersionValid.length < 2) {
      const withMonopolyLifted = detailed.filter((r) => evalCandidate(r, true).length === 0);
      if (withMonopolyLifted.length > basePassed.length) {
        basePassed = withMonopolyLifted;
        monopolyRelaxed = true;
      }
    }

    const prevTop2Ids = new Set(
      basePassed
        .filter((r) => isPrevMinor(r.version, latestVersion))
        .sort((a, b) => {
          const aHasDate = a.updatedAt ? 0 : 1;
          const bHasDate = b.updatedAt ? 0 : 1;
          if (aHasDate !== bHasDate) return aHasDate - bHasDate;
          const dDiff = (b.updatedAt || '').localeCompare(a.updatedAt || '');
          if (dDiff !== 0) return dDiff;
          return (b.recommendations || 0) - (a.recommendations || 0);
        })
        .slice(0, relaxedMode ? 5 : 2)
        .map((r) => r.id)
    );

    const ids = detailed.map((r) => r.id);
    const minId = ids.length ? Math.min(...ids) : 0;
    const maxId = ids.length ? Math.max(...ids) : 0;
    const nowTs = Date.now();

    const passed = basePassed
      .filter((r) => compareVersions(r.version, latestVersion) === 0 || prevTop2Ids.has(r.id))
      .map((r) => {
        const isLatestVer = compareVersions(r.version, latestVersion) === 0;
        const isPrevVer = isPrevMinor(r.version, latestVersion);
        const daysOld = r.updatedAt ? Math.max(0, Math.round((nowTs - new Date(r.updatedAt + 'T00:00:00Z').getTime()) / 86400000)) : 99;
        const isMaintainedRecently = (isLatestVer || isPrevVer) && daysOld <= 21;

        const pos = maxId > minId ? (r.id - minId) / (maxId - minId) : 0.5;
        let ageWeight = 1.0;
        let renewalBonus = 0;
        if (pos < 0.5) {
          const earliness = 1 - pos * 2;
          ageWeight = isMaintainedRecently ? (0.92 + pos * 0.16) : (0.85 + pos * 0.3);
          renewalBonus = isMaintainedRecently ? Math.round(earliness * 22.0 * 10) / 10 : 0;
        } else {
          ageWeight = 1.0 + (pos - 0.5) * 0.5;
        }

        const monopolyPenalty = r.pickRatePct > 25 ? Math.round((r.pickRatePct - 25) * 0.8 * 10) / 10 : 0;
        const adjRec = r.recommendations * ageWeight;
        let reliabilityScore = 0;
        if (r.top3RatePct > 0 && r.avgRank >= 1 && r.avgRank <= 8) {
          const expectedRank = 9 - charCoeff * r.top3RatePct;
          const rankPull = expectedRank - r.avgRank;
          const winConv = r.winRatePct / r.top3RatePct;
          const convDeltaPct = (winConv - baseWinToTop3) * 100;
          const rawSignal = rankPull * 16 + convDeltaPct * 0.75;
          const rawPickPct = totalPool > 0 ? (r.recommendations / totalPool) * 100 : 0;
          const pickConf = (r.pickRatePct >= 1.5 && r.pickRatePct < maxMonopolyPct) ? 1.0 : (rawPickPct >= effectiveMinPickPct ? 0.65 : 0.25);
          const synergy = (rawSignal > 0 && r.pickRatePct >= 2.0 && r.pickRatePct < 35) ? 2.2 : 0;
          reliabilityScore = Math.round(Math.max(-6, Math.min(14, rawSignal * pickConf + synergy)) * 10) / 10;
        }
        const tv = tierValidationMap.get(r.id);
        const tierBonus = (!excludeTier && tv && tv.status === 'passed') ? (tv.tierBonus || 0) : 0;
        const versionRank = isLatestVer ? 2 : (isPrevVer ? 1 : 0);
        const recencyScore = Math.round(45 * Math.exp(-daysOld / 18) * 10) / 10;
        const winBase = Math.max(8.5, minWinRate - 2.5);
        const winRateScore = Math.round(Math.max(0, r.winRatePct - winBase) * 3.2 * 10) / 10;
        const popularityScore = Math.round(Math.min(24, Math.log10(Math.max(10, adjRec)) * 6.2) * 10) / 10;
        const score = Math.round((versionRank * 100 + recencyScore + winRateScore + popularityScore + renewalBonus + reliabilityScore + tierBonus - monopolyPenalty) * 10) / 10;
        const isRising = r.pickRatePct < 6.0 && (r.winRatePct >= minWinRate + 1.1 || (reliabilityScore >= 3.5 && r.winRatePct >= minWinRate + 0.5));
        const highlightBadge = isRising ? (daysOld <= 14 ? '떠오르는 루트' : '주목할 루트') : '';
        return Object.assign({}, r, {
          updatedAt: r.updatedAt || '날짜 미상',
          daysOld,
          score,
          reliabilityScore,
          tierBonus,
          tierValidation: tv,
          highlightBadge
        });
      })
      .sort((a, b) => {
        const vDiff = compareVersions(b.version, a.version);
        if (vDiff !== 0) return vDiff;
        if (b.score !== a.score) return b.score - a.score;
        if (a.daysOld !== b.daysOld) return a.daysOld - b.daysOld;
        if ((b.recommendations || 0) !== (a.recommendations || 0)) {
          return (b.recommendations || 0) - (a.recommendations || 0);
        }
        return a.id - b.id;
      })
      .slice(0, 5);

    if (passed.length >= 1 && passed.length <= 2) {
      const passedIdSet = new Set(passed.map((r) => r.id));
      const eligibleTop = detailed
        .filter((r) => {
          if (passedIdSet.has(r.id)) return false;
          if (r.zones.length === 0 || r.zones.length > 2) return false;
          if (r.winRatePct + 1e-9 < minWinRate - 1.5) return false;
          if (!excludeTier && tierValidationAvailable) {
            const tv = tierValidationMap.get(r.id);
            if (tv && tv.status === 'diverged') return false;
          }
          return true;
        })
        .sort((a, b) => (b.recommendations || 0) - (a.recommendations || 0));
      const topBuild = eligibleTop[0];
      if (topBuild) {
        const anyHigherMetric = passed.some((r) =>
          topBuild.recommendations > r.recommendations ||
          topBuild.pickRatePct > r.pickRatePct ||
          topBuild.winRatePct > r.winRatePct
        );
        if (anyHigherMetric) {
          const daysOldTop = topBuild.updatedAt ? Math.max(0, Math.round((nowTs - new Date(topBuild.updatedAt + 'T00:00:00Z').getTime()) / 86400000)) : 99;
          const appendedTop = Object.assign({}, topBuild, {
            updatedAt: topBuild.updatedAt || '날짜 미상',
            daysOld: daysOldTop,
            score: 0,
            reliabilityScore: 0,
            tierBonus: 0,
            tierValidation: tierValidationMap.get(topBuild.id),
            highlightBadge: ''
          });
          passed.push(appendedTop);
          if (passed.length > 5) passed.pop();
        }
      }
    }

    // Zero-tab hidden same-origin iframe hydration inside content.js ONLY when SSR/NextData missed icons on TOP 5
    const needsAnyIconHydration = (r) => {
      const hasCore = Array.isArray(r.coreItems) && r.coreItems.filter((c) => c && c.src).length >= 5;
      const hasLate = Array.isArray(r.lateItems) && r.lateItems.filter((l) => l && l.src).length >= 1;
      const hasTac = Boolean(r.tacticalSkill && r.tacticalSkill.src);
      const hasTraits = Array.isArray(r.traits) && r.traits.filter((t) => t && t.src).length >= 5;
      const targetZoneLen = r.zoneCount && r.zoneCount >= 2 ? r.zoneCount : 1;
      const hasZones = Array.isArray(r.zones) && r.zones.length >= targetZoneLen;
      return !(hasCore && hasLate && hasTac && hasTraits && hasZones);
    };

    if (canUseHiddenIframe && passed.some(needsAnyIconHydration)) {
      const hydrateInHiddenIframe = async (route) => {
        let iframe = null;
        try {
          iframe = document.createElement('iframe');
          iframe.style.cssText = 'position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;opacity:0;pointer-events:none;border:0;';
          iframe.setAttribute('aria-hidden', 'true');
          iframe.src = 'https://dak.gg/er/routes/' + route.id;
          document.body.appendChild(iframe);

          let baseReadyStep = 0;
          const maxHydrateMs = 1400;
          const hStart = Date.now();
          while (Date.now() - hStart < maxHydrateMs) {
            await new Promise((res) => setTimeout(res, 120));
            let iDoc = null;
            try { iDoc = iframe.contentDocument || (iframe.contentWindow && iframe.contentWindow.document); } catch (_e) { break; }
            if (!iDoc || !iDoc.body) continue;

            const imgCount = iDoc.querySelectorAll('img').length;
            if (imgCount < 4) continue;

            const coreRes = extractCoreItems(iDoc, route);
            const lateRes = extractLateItems(iDoc, route);
            const tacRes = extractTacticalSkill(iDoc, route);
            const traitRes = extractActiveTraits(iDoc, route, iDoc);
            const zoneRes = extractDetailZones(iDoc, route.zones);

            if (coreRes.filter((c) => c && c.src).length >= 5) route.coreItems = coreRes;
            if (lateRes.filter((l) => l && l.src).length >= 1) route.lateItems = lateRes;
            if (tacRes && tacRes.src) route.tacticalSkill = tacRes;
            if (traitRes.filter((t) => t && t.src).length >= 5) route.traits = traitRes;
            if (zoneRes && zoneRes.length > 0) {
              if (!Array.isArray(route.zones) || zoneRes.length >= route.zones.length) {
                route.zones = zoneRes;
              }
              route.zoneCount = Math.max(route.zoneCount || 0, zoneRes.length, Array.isArray(route.zones) ? route.zones.length : 0);
            }

            if (!needsAnyIconHydration(route)) {
              break;
            }
            const hasBaseIcons =
              Array.isArray(route.coreItems) && route.coreItems.filter((c) => c && c.src).length >= 5 &&
              Boolean(route.tacticalSkill && route.tacticalSkill.src) &&
              Array.isArray(route.traits) && route.traits.filter((t) => t && t.src).length >= 5;
            if (hasBaseIcons && iDoc.readyState === 'complete') {
              baseReadyStep += 1;
              if (baseReadyStep >= 2) break;
            }
          }
        } catch (_err) {
          // Gracefully ignore if frame blocked
        } finally {
          if (iframe && iframe.parentNode) iframe.parentNode.removeChild(iframe);
        }
      };
      await Promise.all(passed.filter(needsAnyIconHydration).map((r) => hydrateInHiddenIframe(r)));
      if (rawHit && Array.isArray(rawHit.detailed)) {
        for (const p of passed) {
          const cachedItem = rawHit.detailed.find((x) => x.id === p.id);
          if (cachedItem) {
            cachedItem.coreItems = p.coreItems.slice();
            cachedItem.lateItems = p.lateItems.slice();
            cachedItem.tacticalSkill = p.tacticalSkill;
            cachedItem.traits = p.traits.slice();
            cachedItem.zones = p.zones.slice();
            cachedItem.zoneCount = p.zoneCount;
          }
        }
      }
    }

    const finalPayload = {
      character,
      routesListUrl: listPage1Url,
      latestVersion,
      totalPool,
      effectiveMinRec,
      effectiveMinPickPct,
      baseMinWinRate,
      appliedMinWinRate: minWinRate,
      top2AvgWinRate,
      charCoeff,
      monopolyRelaxed,
      relaxedMode,
      populationTier,
      populationFallbackApplied,
      tierCrossValidationEnabled: !excludeTier,
      tierCrossValidationAvailable: excludeTier ? true : tierValidationAvailable,
      tierCrossValidationExcluded: Boolean(excludeTier),
      tierPeerBenchmarkSimilarity,
      rejectionStats,
      weaponOptions,
      selectedWeapon,
      passed,
      totalEvaluated: detailed.length
    };
    await writeAnalysisCache(cacheKey, finalPayload, activeEpochTs);
    return finalPayload;
  }
  

function getCharacterDisplayPair(slug) {
  const found = findCharacterEntry(slug);
  return found ? found.ko + '(' + found.en + ')' : slug;
}

function focusSearchInput(selectExisting) {
  if (!targetInput) return;
  try {
    if (typeof targetInput.focus === 'function') {
      targetInput.focus({ preventScroll: true });
    }
  } catch (_e) {
    try { if (typeof targetInput.focus === 'function') targetInput.focus(); } catch (_e2) {}
  }
  if (selectExisting && targetInput.value && typeof targetInput.select === 'function') {
    try { targetInput.select(); } catch (_e3) {}
  }
}

let activeSuggestIdx = -1;
let currentSuggestItems = [];
let rosterMissSyncTriggered = false;

function hideSuggestions() {
  activeSuggestIdx = -1;
  currentSuggestItems = [];
  if (searchSuggestEl) {
    searchSuggestEl.classList.add('hidden');
    searchSuggestEl.innerHTML = '';
  }
}

function selectSuggestedCharacter(item, openInNewTab) {
  if (!item) return;
  targetInput.value = item.ko;
  hideSuggestions();
  if (openInNewTab) {
    openNewTabAnalysis(item.dakSlug);
    return;
  }
  triggerAnalysis(item.dakSlug);
}

function renderSuggestions(query) {
  if (!searchSuggestEl) return;
  const trimmed = String(query || '').trim();
  if (!trimmed || /^https?:\/\//i.test(trimmed) || trimmed.startsWith('dak.gg/')) {
    hideSuggestions();
    return;
  }
  const items = searchCharacters(trimmed, 8);
  currentSuggestItems = items;
  if (items.length === 0) {
    searchSuggestEl.innerHTML = '<div class="suggest-empty">일치하는 실험체가 없습니다</div>';
    searchSuggestEl.classList.remove('hidden');
    activeSuggestIdx = -1;
    if (!rosterMissSyncTriggered) {
      rosterMissSyncTriggered = true;
      refreshDynamicRosterFromDak(false).then((updated) => {
        if (updated && targetInput && String(targetInput.value || '').trim()) {
          renderSuggestions(targetInput.value);
        }
      }).catch(() => {});
    }
    return;
  }
  if (activeSuggestIdx >= items.length) activeSuggestIdx = 0;
  searchSuggestEl.innerHTML = items
    .map((item, idx) => {
      const aliasTag = item.matchedAlias && item.matchedAlias === '뎁마'
        ? '<span class="suggest-alias">뎁마</span>'
        : '';
      return (
        '<button type="button" role="option" class="suggest-item' + (idx === activeSuggestIdx ? ' active' : '') + '" data-idx="' + idx + '">' +
        '<span class="suggest-left"><span class="suggest-ko">' + item.ko + '</span>' + aliasTag + '</span>' +
        '<span class="suggest-en">' + item.en + '</span>' +
        '</button>'
      );
    })
    .join('');
  searchSuggestEl.classList.remove('hidden');

  searchSuggestEl.querySelectorAll('.suggest-item').forEach((btn) => {
    btn.addEventListener('mousedown', (e) => {
      e.preventDefault();
      const idx = Number(btn.getAttribute('data-idx'));
      selectSuggestedCharacter(currentSuggestItems[idx], Boolean(e.ctrlKey || e.metaKey));
    });
  });
}

function buildWeaponAlertHtml(data) {
  const weaponOptions = data.weaponOptions || [];
  if (weaponOptions.length < 2) return '';
  const selected = data.selectedWeapon || 'ALL';
  const selKey = normalizeWeaponKey(selected);
  const pillsHtml = [
    ...weaponOptions.map((opt) => {
      const isSelected = selected !== 'ALL' && (normalizeWeaponKey(opt.code) === selKey || normalizeWeaponKey(opt.label) === selKey);
      const rCode = opt.routesCode || KO_TO_WEAPON_CODE[opt.label] || opt.code;
      const cCode = opt.charsCode || KO_TO_CHARS_WEAPON_CODE[opt.label] || opt.code;
      return (
        '<button type="button" class="weapon-pill' +
        (isSelected ? ' active' : '') +
        '" data-weapon="' + opt.code + '" data-routes-code="' + rCode + '" data-chars-code="' + cCode + '">' +
        opt.label +
        (opt.pickPct != null ? ' ' + opt.pickPct + '%' : '') +
        '</button>'
      );
    }),
    '<button type="button" class="weapon-pill' + (selected === 'ALL' ? ' active' : '') + '" data-weapon="ALL" data-routes-code="ALL" data-chars-code="ALL">전체</button>'
  ].join('');

  return '<div class="weapon-pills">' + pillsHtml + '</div>';
}

function buildTargetDakCharacterUrl(currentUrl, character, weaponCode) {
  const wt = weaponCode && weaponCode.toUpperCase() !== 'ALL' ? '&weaponType=' + encodeURIComponent(weaponCode) : '';
  try {
    if (currentUrl) {
      const parsed = new URL(currentUrl);
      if (parsed.hostname && parsed.hostname.includes('dak.gg') && parsed.pathname.includes('/er/routes')) {
        return 'https://dak.gg/er/routes?character=' + encodeURIComponent(character) + wt;
      }
    }
  } catch (_e) {}
  return 'https://dak.gg/er/characters/' + encodeURIComponent(character) +
    '/routes?matchingMode=RANK&teamMode=SQUAD' + wt;
}

function buildTargetDakWeaponUrl(currentUrl, character, weaponCode) {
  try {
    const parsed = new URL(currentUrl);
    if (parsed.hostname && parsed.hostname.includes('dak.gg')) {
      if (weaponCode && weaponCode.toUpperCase() !== 'ALL') {
        parsed.searchParams.set('weaponType', weaponCode);
      } else {
        parsed.searchParams.delete('weaponType');
      }
      if (parsed.pathname.includes('/er/routes')) {
        parsed.searchParams.set('page', '1');
      }
      return parsed.toString();
    }
  } catch (_e) {}
  return 'https://dak.gg/er/characters/' + encodeURIComponent(character) +
    '/routes?matchingMode=RANK&teamMode=SQUAD' +
    (weaponCode && weaponCode.toUpperCase() !== 'ALL' ? '&weaponType=' + encodeURIComponent(weaponCode) : '');
}

function waitForTabComplete(tabId, timeoutMs) {
  return new Promise((resolve) => {
    let settled = false;
    let seenLoading = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      chrome.tabs.onUpdated.removeListener(listener);
      clearTimeout(timer);
      setTimeout(resolve, 300);
    };
    const listener = (id, info) => {
      if (id !== tabId) return;
      if (info.status === 'loading') seenLoading = true;
      if (info.status === 'complete' && (seenLoading || info.url)) {
        finish();
      }
    };
    const timer = setTimeout(finish, timeoutMs || 4500);
    chrome.tabs.onUpdated.addListener(listener);
  });
}

function renderItemSlotHtml(item, idx, isLate) {
  const src = item && item.src ? item.src : '';
  const name = item && item.name ? item.name : '';
  const gradeCls = isLate
    ? (item && item.grade === 'mythic' ? ' mythic' : (item && item.grade === 'epic' ? ' epic' : ' legend'))
    : (idx === 0 ? ' weapon' : ' epic');
  const titleAttr = name ? ' title="' + name.replace(/"/g, '&quot;') + '"' : '';
  if (src) {
    return '<span class="item-slot' + gradeCls + '"' + titleAttr + '><img src="' + src + '" alt="' + name.replace(/"/g, '&quot;') + '" referrerpolicy="no-referrer" /></span>';
  }
  const short = (name || (isLate ? '후' + (idx + 1) : '코' + (idx + 1))).slice(0, 2);
  return '<span class="item-slot' + gradeCls + '"' + titleAttr + '><span class="icon-fallback">' + short + '</span></span>';
}

function renderTraitCircleHtml(trait, isTactical) {
  const src = trait && trait.src ? trait.src : '';
  const name = trait && trait.name ? trait.name : '';
  const cls = isTactical ? 'trait-slot tactical' : 'trait-slot';
  const titleAttr = name ? ' title="' + name.replace(/"/g, '&quot;') + '"' : '';
  if (src) {
    return '<span class="' + cls + '"' + titleAttr + '><img src="' + src + '" alt="' + name.replace(/"/g, '&quot;') + '" referrerpolicy="no-referrer" /></span>';
  }
  const short = (name || '?').slice(0, 2);
  return '<span class="' + cls + '"' + titleAttr + '><span class="icon-fallback">' + short + '</span></span>';
}

function buildCompactActionRowHtml(data, extraClass) {
  const { appliedMinWinRate, tierCrossValidationExcluded, relaxedMode } = data;
  const shownMinWin = typeof appliedMinWinRate === 'number' ? appliedMinWinRate : 12.5;
  const relaxedWinPct = Math.min(10.5, shownMinWin).toFixed(1);
  const isExcluded = tierCrossValidationExcluded !== false;
  const isRelaxed = Boolean(relaxedMode);

  const relaxBtnHtml = '<button id="relaxedRetryBtn" type="button" class="compact-action-btn blue' + (isRelaxed ? ' active-toggle' : '') + '">승률 허들 완화 분석</button>';

  const upperBtnHtml = '<button id="reapplyTierBtn" type="button" class="compact-action-btn red' + (!isExcluded ? ' active-toggle' : '') + '">상위권 기준 강화 분석</button>';

  const cls = 'action-btn-row grid-cols-2' + (extraClass ? ' ' + extraClass : '');
  return '<div class="' + cls + '">' + relaxBtnHtml + upperBtnHtml + '</div>';
}

function buildTierFallbackHtml(data) {
  const { passed } = data;
  if (!passed || passed.length === 0) return '';
  return buildCompactActionRowHtml(data, 'compact-top');
}

function bindTierFallbackClicks(character, relaxedMode, selectedWeapon, tierCrossValidationExcluded) {
  const retryBtn = document.getElementById('relaxedRetryBtn');
  if (retryBtn) {
    retryBtn.addEventListener('click', () => {
      const nextRelaxed = !relaxedMode;
      triggerAnalysis(character, {
        weaponType: selectedWeapon,
        relaxed: nextRelaxed,
        excludeTier: tierCrossValidationExcluded !== undefined ? Boolean(tierCrossValidationExcluded) : true,
        skipNavigation: true
      });
    });
  }
  const reBtn = document.getElementById('reapplyTierBtn');
  if (reBtn) {
    reBtn.addEventListener('click', () => {
      const currentExcluded = tierCrossValidationExcluded !== undefined ? Boolean(tierCrossValidationExcluded) : true;
      const nextExclude = !currentExcluded;
      triggerAnalysis(character, {
        weaponType: selectedWeapon,
        relaxed: Boolean(relaxedMode),
        excludeTier: nextExclude,
        skipNavigation: true
      });
    });
  }
}

let currentExcludeTierState = true;

function renderResults(data) {
  const {
    character,
    latestVersion,
    totalPool,
    effectiveMinRec,
    baseMinWinRate,
    appliedMinWinRate,
    monopolyRelaxed,
    relaxedMode,
    populationTier,
    populationFallbackApplied,
    tierCrossValidationAvailable,
    tierCrossValidationExcluded,
    rejectionStats,
    weaponOptions,
    selectedWeapon,
    passed,
    totalEvaluated
  } = data;
  currentExcludeTierState = tierCrossValidationExcluded !== undefined ? Boolean(tierCrossValidationExcluded) : true;
  const selKey = normalizeWeaponKey(selectedWeapon || 'ALL');
  const activeOpt = (weaponOptions || []).find((w) => normalizeWeaponKey(w.code) === selKey || normalizeWeaponKey(w.label) === selKey);
  const shownMinWin = typeof appliedMinWinRate === 'number' ? appliedMinWinRate : 12.5;
  const baseWin = typeof baseMinWinRate === 'number' ? baseMinWinRate : 12.5;
  const hurdleCls = shownMinWin < baseWin - 0.05 ? 'lowered' : (shownMinWin > baseWin + 0.05 ? 'raised' : 'standard');
  const popTag = populationFallbackApplied
    ? '<span class="meta-dot">·</span><span>다이아+(자동전환)</span>'
    : (populationTier === 'meteorite' ? '<span class="meta-dot">·</span><span>메테오+</span>' : '');
  const tierStatusTag = tierCrossValidationAvailable
    ? (currentExcludeTierState ? '<span class="meta-dot">·</span><span>상위권제외(기본)</span>' : '<span class="meta-dot">·</span><span>미스릴×In1000</span>')
    : '';

  subTitleEl.innerHTML =
    '<div class="sub-line-main">' +
    getCharacterDisplayPair(character) +
    ' · ' +
    formatVersion(latestVersion) +
    ' · 1~3P ' +
    totalPool.toLocaleString() +
    '회(추천 ' +
    (effectiveMinRec || 1).toLocaleString() +
    '+) · 추천 ' +
    passed.length +
    '/' +
    totalEvaluated +
    '</div>' +
    '<div class="sub-line-hurdle">' +
    '<span class="hurdle-badge ' + hurdleCls + '">승률허들 ' + shownMinWin.toFixed(1) + '%</span>' +
    popTag +
    tierStatusTag +
    (monopolyRelaxed ? '<span class="meta-dot">·</span><span>과점자동해제</span>' : '') +
    (relaxedMode ? '<span class="meta-dot">·</span><span>완화모드</span>' : '') +
    '</div>';

  const weaponBannerHtml = buildWeaponAlertHtml(data);
  const renderedInSlot = renderWeaponSlot(weaponBannerHtml);
  const inlineFallbackBannerHtml = renderedInSlot ? '' : weaponBannerHtml;
  const tierFallbackHtml = buildTierFallbackHtml(data);

  if (passed.length === 0) {
    const s = rejectionStats || {};
    const summaryParts = [];
    if (s.tierMismatch) summaryParts.push('상위티어 괴리/미집계 ' + s.tierMismatch);
    if (s.lowWin) summaryParts.push('승률 미달 ' + s.lowWin);
    if (s.lowPick) summaryParts.push('픽률 미달 ' + s.lowPick);
    if (s.noDesc) summaryParts.push('설명 없음 ' + s.noDesc);
    if (s.zoneOrDrone) summaryParts.push('3루트/2원격+ ' + s.zoneOrDrone);
    if (s.monopoly) summaryParts.push('과점 제외 ' + s.monopoly);
    if (s.oldVer) summaryParts.push('구버전 ' + s.oldVer);

    resultsEl.innerHTML =
      inlineFallbackBannerHtml +
      '<div class="status-box">' +
      '<div>' + character + (activeOpt ? ' (' + activeOpt.label + ')' : '') + ' 스캔 완료(' + totalEvaluated + '개). 조건(승률 ' + shownMinWin.toFixed(1) + '% 이상) 충족 루트 없음</div>' +
      (summaryParts.length ? '<div style="margin-top:4px;font-size:11px;color:#9ca3af;">탈락 원인: ' + summaryParts.join(' · ') + '</div>' : '') +
      buildCompactActionRowHtml(data, '') +
      '</div>';
    bindTierFallbackClicks(character, relaxedMode, selectedWeapon, currentExcludeTierState);
    bindWeaponPillClicks(character, relaxedMode, data);
    return;
  }

  resultsEl.innerHTML =
    inlineFallbackBannerHtml +
    tierFallbackHtml +
    passed
      .map((r) => {
        const coreList = (r.coreItems && r.coreItems.length ? r.coreItems : [{}, {}, {}, {}, {}]).slice(0, 5);
        while (coreList.length < 5) coreList.push({});
        const lateList = (r.lateItems && r.lateItems.length ? r.lateItems : [{}, {}, {}, {}, {}, {}]).slice(0, 6);
        while (lateList.length < 6) lateList.push({});
        const tr = r.traits || [];
        const tac = r.tacticalSkill || { name: '전술', src: '' };
        const risingHtml = r.highlightBadge
          ? '<span class="rising-badge' + (r.highlightBadge === '주목할 루트' ? ' watch' : '') + '">' + r.highlightBadge + '</span>'
          : '';
        const tierBadgeHtml = (!currentExcludeTierState && r.tierValidation && r.tierValidation.status === 'passed' && typeof r.tierValidation.similarityScore === 'number')
          ? '<span class="tier-badge">미스릴×In1000 ' + Math.round(r.tierValidation.similarityScore) + '%</span>'
          : '';
        const zoneList = Array.isArray(r.zones) && r.zones.length > 0 ? r.zones : [];
        const zoneCnt = Math.max(r.zoneCount || 0, zoneList.length) || 2;
        const zoneChainText = zoneList.join(' > ').replace(/"/g, '&quot;');
        const droneCnt = typeof r.droneCount === 'number'
          ? r.droneCount
          : (typeof r.remoteDroneCount === 'number' ? r.remoteDroneCount : 0);
        const zonePillHtml = '<span class="route-zone-pill"' + (zoneChainText ? ' title="' + zoneChainText + '"' : '') + '>' + zoneCnt + '루트-' + droneCnt + '원격</span>';

        return `
      <div class="route-card">
        <div class="route-top">
          <div class="route-line-1">
            <div class="route-title-row">
              <a class="route-title-link" href="https://dak.gg/er/routes/${r.id}" target="_blank" rel="noopener noreferrer">${r.title}</a>
              ${zonePillHtml}
              ${risingHtml}
              ${tierBadgeHtml}
            </div>
            <button class="copy-btn" data-id="${r.id}">루트 번호 복사</button>
          </div>
          <div class="route-line-2">
            <div class="meta-row">
              <span>${r.updatedAt} (${formatVersion(r.version)})</span>
            </div>
            <div class="mini-stats">
              <span>픽률 <span class="num">${r.pickRatePct}%</span></span>
              <span>·</span>
              <span>승률 <span class="win">${r.winRatePct}%</span></span>
              <span>·</span>
              <span>추천수 <span class="num">${Number(r.recommendations || 0).toLocaleString()}</span></span>
            </div>
          </div>
        </div>
        <div class="build-row">
          <div class="item-strip">${coreList.map((it, idx) => renderItemSlotHtml(it, idx, false)).join('')}</div>
          <div class="trait-strip">${[tr[0], tr[1], tr[2]].map((t) => renderTraitCircleHtml(t, false)).join('')}</div>
        </div>
        <div class="build-row">
          <div class="item-strip">${lateList.map((it, idx) => renderItemSlotHtml(it, idx, true)).join('')}</div>
          <div class="trait-strip">${renderTraitCircleHtml(tac, true)}${[tr[3], tr[4]].map((t) => renderTraitCircleHtml(t, false)).join('')}</div>
        </div>
      </div>
    `;
      })
      .join('');

  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.getAttribute('data-id') || '');
      btn.textContent = '복사됨';
    });
  });
  bindTierFallbackClicks(character, relaxedMode, selectedWeapon, currentExcludeTierState);
  bindWeaponPillClicks(character, relaxedMode, data);
}

function bindWeaponPillClicks(character, relaxedMode, data) {
  document.querySelectorAll('.weapon-pill').forEach((pill) => {
    pill.addEventListener('click', async () => {
      const wt = pill.getAttribute('data-weapon') || 'ALL';
      const routesCode = pill.getAttribute('data-routes-code') || wt;
      const charsCode = pill.getAttribute('data-chars-code') || wt;
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (tab && tab.id && tab.url && tab.url.includes('dak.gg/er/')) {
        const targetTabCode = wt === 'ALL'
          ? 'ALL'
          : (tab.url.includes('/er/routes') ? routesCode : charsCode);
        const nextUrl = buildTargetDakWeaponUrl(tab.url, character, targetTabCode);
        if (nextUrl && nextUrl !== tab.url) {
          const opt = (data && data.weaponOptions || []).find((w) => w.code.toLowerCase() === wt.toLowerCase());
          const pairText = getCharacterDisplayPair(character);
          subTitleEl.textContent = pairText + ' (' + (opt ? opt.label : '전체') + ') · 분석 중...';
          resultsEl.innerHTML =
            '<div class="status-box">' +
            pairText + ' 실험체의 루트 데이터를 분석하고 있습니다...</div>';
          try {
            await chrome.tabs.update(tab.id, { url: nextUrl });
            await waitForTabComplete(tab.id, 3200);
          } catch (_e) {}
        }
      }
      const preserveExcludeTier = data && data.tierCrossValidationExcluded !== undefined
        ? Boolean(data.tierCrossValidationExcluded)
        : true;
      triggerAnalysis(character, { weaponType: wt === 'ALL' ? 'ALL' : routesCode, relaxed: Boolean(relaxedMode), excludeTier: preserveExcludeTier, skipNavigation: true });
    });
  });
}

async function sendToTabOrInject(tabId, tabUrl, charName, options) {
  const relaxed = Boolean(options && options.relaxed);
  const excludeTier = (options && options.excludeTier !== undefined) ? Boolean(options.excludeTier) : true;
  const forceRefresh = Boolean(options && options.forceRefresh);
  const weaponType = options && options.weaponType;
  return new Promise((resolve) => {
    chrome.tabs.sendMessage(tabId, { type: 'ANALYZE_DAK_ROUTES', character: charName, tabUrl, relaxed, excludeTier, forceRefresh, weaponType }, async (response) => {
      if (!chrome.runtime.lastError && response && response.ok) {
        resolve(response.data);
        return;
      }
      if (typeof chrome !== 'undefined' && chrome.scripting && typeof chrome.scripting.executeScript === 'function') {
        try {
          await chrome.scripting.executeScript({
            target: { tabId },
            files: ['content.js']
          });
          chrome.tabs.sendMessage(tabId, { type: 'ANALYZE_DAK_ROUTES', character: charName, tabUrl, relaxed, excludeTier, forceRefresh, weaponType }, (retryRes) => {
            if (!chrome.runtime.lastError && retryRes && retryRes.ok) {
              resolve(retryRes.data);
            } else {
              resolve(null);
            }
          });
          return;
        } catch (_err) {}
      }
      resolve(null);
    });
  });
}

async function openNewTabAnalysis(explicitInput) {
  const raw = String(explicitInput !== undefined ? explicitInput : targetInput.value).trim();
  const entry = findCharacterEntry(raw);
  const charName = entry ? entry.dakSlug : extractCharacterFromInputOrUrl(raw);
  if (!charName) {
    subTitleEl.textContent = '실험체를 먼저 입력하세요 · 새 탭으로 분석 Ctrl+Enter';
    resultsEl.innerHTML =
      '<div class="status-box">검색창에 실험체명을 입력한 뒤 Ctrl+Enter를 누르면 새 탭으로 이동해 분석합니다.</div>';
    return;
  }
  const weapon = extractWeaponFromUrl(raw);
  const targetTabUrl = buildTargetDakCharacterUrl('', charName, weapon);
  const pair = getCharacterDisplayPair(charName);
  targetInput.value = entry ? entry.ko : charName;
  hideSuggestions();
  renderWeaponSlot('');
  subTitleEl.textContent = pair + ' · 새 탭으로 이동 중...';
  resultsEl.innerHTML =
    '<div class="status-box">' + pair + ' 새 탭을 열어 루트 데이터를 분석합니다...</div>';

  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.local) {
    try {
      const pendingTs = Date.now();
      await chrome.storage.local.set({
        [NEW_TAB_PENDING_KEY]: { charName, ts: pendingTs },
        [NEW_TAB_PENDING_KEY + '_' + charName.toLowerCase()]: { charName, ts: pendingTs }
      });
    } catch (_e) {}
  }
  if (typeof chrome !== 'undefined' && chrome.tabs && typeof chrome.tabs.create === 'function') {
    try {
      await chrome.tabs.create({ url: targetTabUrl, active: true });
      return;
    } catch (_e) {}
  }
  triggerAnalysis(charName);
}

let activeRequestSeq = 0;

async function triggerAnalysis(explicitInput, options) {
  const mySeq = ++activeRequestSeq;
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const rawInputStr = explicitInput !== undefined ? explicitInput : targetInput.value;
  const fromInput = extractCharacterFromInputOrUrl(rawInputStr);
  const fromTab = tab && tab.url ? extractCharacterFromInputOrUrl(tab.url) : '';
  const charName = fromInput || fromTab;

  if (!charName) {
    renderWeaponSlot('');
    subTitleEl.textContent = '실험체명(한글·초성·영문) 입력 후 Enter / 새 탭으로 분석 Ctrl+Enter';
    resultsEl.innerHTML =
      '<div class="status-box">dak.gg 실험체 페이지(/er/characters/실험체명, /routes, ?character=)에서 확장앱 아이콘을 누르거나, 검색창에 입력 후 Enter / Ctrl+Enter를 누르세요.</div>';
    return;
  }

  const sameCharAsTab = Boolean(fromTab && fromTab.toLowerCase() === charName.toLowerCase());
  if (!sameCharAsTab) {
    renderWeaponSlot('');
  }
  const weaponFromInputOrTab =
    (options && options.weaponType) ||
    extractWeaponFromUrl(rawInputStr) ||
    (sameCharAsTab && tab && tab.url ? extractWeaponFromUrl(tab.url) : '') ||
    '';

  const charEntry = findCharacterEntry(charName);
  targetInput.value = charEntry ? charEntry.ko : charName;
  const displayPair = getCharacterDisplayPair(charName);
  const weaponTag = weaponFromInputOrTab && weaponFromInputOrTab !== 'ALL' ? ' (' + getWeaponDisplayLabel(weaponFromInputOrTab) + ')' : '';

  const shouldNavigateTab = Boolean(
    tab &&
    tab.id &&
    fromInput &&
    !(options && options.skipNavigation) &&
    (!sameCharAsTab || !tab.url || !tab.url.includes('dak.gg/er/'))
  );

  let effectiveTabUrl = tab && tab.url ? tab.url : '';
  if (shouldNavigateTab && tab && tab.id) {
    const targetTabUrl = buildTargetDakCharacterUrl(tab.url, charName, weaponFromInputOrTab);
    subTitleEl.textContent = displayPair + weaponTag + ' · 분석 중...';
    resultsEl.innerHTML =
      '<div class="status-box">' +
      displayPair + ' 실험체의 루트 데이터를 분석하고 있습니다...</div>';
    try {
      const navDone = waitForTabComplete(tab.id, 4500);
      await chrome.tabs.update(tab.id, { url: targetTabUrl });
      await navDone;
      if (mySeq !== activeRequestSeq) return;
      effectiveTabUrl = targetTabUrl;
    } catch (_navErr) {}
  } else {
    subTitleEl.textContent = displayPair + weaponTag + ' · 분석 중...';
    resultsEl.innerHTML =
      '<div class="status-box">' +
      displayPair + ' 실험체의 루트 데이터를 분석하고 있습니다...</div>';
  }

  try {
    let data = null;
    const reqOptions = {
      relaxed: Boolean(options && options.relaxed),
      excludeTier: (options && options.excludeTier !== undefined) ? Boolean(options.excludeTier) : true,
      forceRefresh: Boolean(options && options.forceRefresh),
      weaponType: weaponFromInputOrTab
    };
    if (tab && tab.id && effectiveTabUrl && effectiveTabUrl.includes('dak.gg/er/')) {
      data = await sendToTabOrInject(tab.id, effectiveTabUrl, charName, reqOptions);
    }
    if (mySeq !== activeRequestSeq) return;
    if (!data || (data.totalEvaluated === 0 && (!data.passed || data.passed.length === 0))) {
      const popupDirectData = await analyzeCharacterFromDak(charName, null, reqOptions);
      if (mySeq !== activeRequestSeq) return;
      if (popupDirectData && (popupDirectData.totalEvaluated > 0 || !data)) {
        data = popupDirectData;
      }
    }
    renderResults(data);
  } catch (err) {
    if (mySeq !== activeRequestSeq) return;
    resultsEl.innerHTML =
      '<div class="status-box">dak.gg 데이터 조회에 실패했습니다. (' + String(err) + ')</div>';
  }
}

let lastSubmitStamp = 0;
function submitSearchValue(rawVal, openInNewTab) {
  const now = Date.now();
  if (now - lastSubmitStamp < 80) return;
  lastSubmitStamp = now;
  const trimmed = String(rawVal || '').trim();
  if (!trimmed) {
    hideSuggestions();
    if (!openInNewTab) triggerAnalysis('');
    return;
  }
  const picked = currentSuggestItems[activeSuggestIdx >= 0 ? activeSuggestIdx : 0];
  if (picked && !/^https?:\/\//i.test(trimmed) && !trimmed.startsWith('dak.gg/')) {
    selectSuggestedCharacter(picked, openInNewTab);
    return;
  }
  const direct = findCharacterEntry(trimmed);
  hideSuggestions();
  if (openInNewTab) {
    openNewTabAnalysis(direct ? direct.dakSlug : trimmed);
    return;
  }
  triggerAnalysis(direct ? direct.dakSlug : trimmed);
}

targetInput.addEventListener('input', () => {
  activeSuggestIdx = 0;
  renderSuggestions(targetInput.value);
});

targetInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const isNewTab = Boolean(e.ctrlKey || e.metaKey);
    if (e.isComposing) {
      setTimeout(() => submitSearchValue(targetInput.value, isNewTab), 25);
      return;
    }
    e.preventDefault();
    submitSearchValue(targetInput.value, isNewTab);
    return;
  }
  if (!searchSuggestEl || searchSuggestEl.classList.contains('hidden') || currentSuggestItems.length === 0) {
    return;
  }
  if (e.key === 'ArrowDown') {
    e.preventDefault();
    activeSuggestIdx = (activeSuggestIdx + 1) % currentSuggestItems.length;
    renderSuggestions(targetInput.value);
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    activeSuggestIdx = (activeSuggestIdx - 1 + currentSuggestItems.length) % currentSuggestItems.length;
    renderSuggestions(targetInput.value);
  } else if (e.key === 'Escape') {
    hideSuggestions();
  }
});

targetInput.addEventListener('blur', () => {
  setTimeout(hideSuggestions, 120);
});

searchForm.addEventListener('submit', (e) => {
  e.preventDefault();
  submitSearchValue(targetInput.value, false);
});
refreshBtn.addEventListener('click', () => {
  hideSuggestions();
  triggerAnalysis(targetInput.value, { skipNavigation: true, forceRefresh: true, excludeTier: currentExcludeTierState });
});

// Integrated one-click trigger: auto-focus search input + auto-analyze current dak.gg character & weapon immediately
(async function initPopup() {
  focusSearchInput(false);
  await loadDynamicRosterFromStorage();
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const detected = tab && tab.url ? extractCharacterFromInputOrUrl(tab.url) : '';
  const detectedWeapon = tab && tab.url ? extractWeaponFromUrl(tab.url) : '';
  if (detected) {
    const entry = findCharacterEntry(detected);
    targetInput.value = entry ? entry.ko : detected;
    focusSearchInput(true);
    triggerAnalysis(detected, Object.assign({ skipNavigation: true, excludeTier: true }, detectedWeapon ? { weaponType: detectedWeapon } : {}));
  } else {
    subTitleEl.textContent = '실험체명(한글·초성·영문) 입력 후 Enter / 새 탭으로 분석 Ctrl+Enter';
    focusSearchInput(false);
  }
})();