(function(){
try {

/* ==== content/curriculum.js ==== */

/* ڤيولينجو — منهج الإنجليزي للمبتدئ العربي
   =========================================================
   5 وحدات × 4 دروس. كل درس من 8 لـ 12 عنصر (كلمة أو جملة) بترجمة مصرية مفهومة.
   العنصر:
     id     معرّف فريد داخل الدرس (بنستخدمه في حفظ التقدّم)
     en     النص الإنجليزي اللي بيتنطق وبيتكتب
     ar     الترجمة بالعامية المصرية (مش ترجمة حرفية)
     kind   'word' | 'phrase' | 'sentence'
     accept اختياري: إجابات إنجليزية تانية تتقبل في تمرين الكتابة
     ex_ar  شرح استخدام الكلمة بالعامية المصرية، سطر واحد
     example جملة إنجليزية قصيرة فيها الكلمة + ترجمتها العربية
   التمارين مش متخزنة هنا: engine.js بيولّدها من العناصر دي.
*/
/* المنهج مصدره الوحيد curriculum-<build>.js (بيتحمّل قبل app.js) — مفيش نسخة مكتوبة هنا */
function buildCurriculumFromSource(src) {
  const out = { version: (src && src.version) || 1, course: (src && src.course) || 'en-ar', units: [] };
  if (!src || !src.units) return out;
  out.units = src.units.map(function (u, ui) {
    return {
      id: u.id, index: ui + 1,
      title_ar: u.title || '', title_en: u.title_en || '',
      subtitle_ar: u.subtitle || '', level: u.level || '',
      lessons: (u.lessons || []).map(function (l, li) {
        const items = [];
        (l.words || []).forEach(function (w) {
          const it = { id: w.id, en: w.en, ar: w.ar, kind: w.kind || 'word', ex_ar: w.ex_ar || '' };
          if (w.accept && w.accept.length) it.accept = w.accept;
          if (w.example) it.example = { en: w.example.en, ar: w.example.ar };
          items.push(it);
        });
        (l.sentences || []).forEach(function (s) {
          const it = { id: s.id, en: s.en, ar: s.ar, kind: 'sentence', ex_ar: s.ex_ar || '' };
          if (s.accept && s.accept.length) it.accept = s.accept;
          if (s.example) it.example = { en: s.example.en, ar: s.example.ar };
          items.push(it);
        });
        return {
          id: l.id, index: li + 1,
          title_ar: l.title || '', title_en: l.title_en || '',
          goal_ar: l.goal_ar || '', tip_ar: l.tip_ar || '',
          items: items
        };
      })
    };
  });
  return out;
}
const CURRICULUM = buildCurriculumFromSource(typeof window !== 'undefined' ? window.__CURRICULUM__ : null);;
CURRICULUM;

/* =====================================================================
   الدروس الإضافية (الدرس 5 لكل وحدة) + شرح قاعدة لكل درس
   ===================================================================== */







/* ================= الوحدات 6–10 ================= */




CURRICULUM;


/* ==== content/engine.js ==== */
/* ڤيولينجو — محرك التمارين والنطق (content/engine.js)
   =====================================================
   بيعمل حاجتين:
   1) بيولّد تمارين الدرس من عناصر الدرس نفسه (مفيش أسئلة مكتوبة بإيد ولا محتوى برّه الدرس).
   2) بيسأل المتصفح ينطق الكلام الإنجليزي، ولو مش متاح بيرجّع بديل واضح للواجهة.

   التوليد ثابت (deterministic): نفس الدرس بيدي نفس التمارين ونفس ترتيب الاختيارات كل مرة،
   عشان التقدّم المحفوظ يفضل صحيح لو المستخدم قفل وفتح.

   كل تمرين فيه كمان explain_ar (شرح الكلمة) وexample (جملة فيها الكلمة + ترجمتها)
   مأخوذين من العنصر نفسه، عشان شاشة الدرس تقدر تعرضهم بعد الإجابة.

   الاستخدام:

     const plan = buildLessonPlan(lesson);          // 16–18 تمرين لكل درس
     const res  = checkAnswer(plan[0], { optionId: 'o2' });
*/

/* ===================== أنواع التمارين ===================== */
const EXERCISE_TYPES = [
  'meaning_choice', // اختيار الترجمة الصح
  'listen_choice',  // سماع واختيار
  'type_answer',    // كتابة الكلمة
  'word_bank',      // ترتيب كلمات الجملة
  'match_pairs',    // توصيل أزواج
  'fill_blank'      // ملء الفراغ
];
const EXERCISE_TYPE_LABELS_AR = {
  meaning_choice: 'اختار الترجمة الصح',
  listen_choice: 'اسمع واختار',
  type_answer: 'اكتب الكلمة',
  word_bank: 'رتّب الكلمات',
  match_pairs: 'وصّل الأزواج',
  fill_blank: 'املا الفراغ'
};

/* ===================== تطبيع النصوص ===================== */

/** توحيد الإنجليزي: حروف صغيرة، علامات ترقيم بتتشال، مسافات بتتوحّد. */
function normalizeEnglish(value) {
  return String(value == null ? '' : value)
    .toLowerCase()
    .replace(/[\u2018\u2019\u02bc`´]/g, "'")
    .replace(/[^a-z0-9' ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** توحيد العربي: تشكيل وتطويل وألف بأشكالها وى/ي وة/ه بتتوحّد. */
function normalizeArabic(value) {
  return String(value == null ? '' : value)
    .replace(/[\u0617-\u061A\u064B-\u0652\u0670\u06D6-\u06ED\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا')
    .replace(/ى/g, 'ي')
    .replace(/ؤ/g, 'و')
    .replace(/ئ/g, 'ي')
    .replace(/ة/g, 'ه')
    .replace(/[^\u0600-\u06FF0-9 ]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}
function normalizeAnswer(value, lang) {
  return (lang === 'ar' || lang === 'ar-EG') ? normalizeArabic(value) : normalizeEnglish(value);
}

/** صيغة موحّدة للمقارنة: توسيع الاختصارات وشيل الأبستروف، عشان «didnt» و«did not» يتساووا. */
const CANON_BARE = {
  dont: 'do not', doesnt: 'does not', didnt: 'did not', isnt: 'is not', arent: 'are not',
  wasnt: 'was not', werent: 'were not', hasnt: 'has not', havent: 'have not', hadnt: 'had not',
  wouldnt: 'would not', couldnt: 'could not', shouldnt: 'should not', mustnt: 'must not',
  neednt: 'need not', cant: 'cannot', wont: 'will not', aint: 'is not',
  im: 'i am', ive: 'i have', id: 'i would', youre: 'you are', youve: 'you have',
  youll: 'you will', youd: 'you would', theyre: 'they are', theyve: 'they have', theyll: 'they will',
  theyd: 'they would', weve: 'we have', wed: 'we would', hes: 'he is', shes: 'she is',
  thats: 'that is', whats: 'what is', wheres: 'where is', theres: 'there is', heres: 'here is',
  lets: 'let us', its: 'it is', itll: 'it will', itd: 'it would'
};
function canonicalEnglish(value) {
  let s = normalizeEnglish(value);
  if (!s) return '';
  s = ' ' + s + ' ';
  s = s.replace(/\bcan\s+not\b/g, 'cannot');
  s = s.replace(/\b(\w+)n't\b/g, function (m, b) { return b + ' not'; });
  s = s.replace(/\b(i|you|we|they|he|she|it|that|there|here|what|who)'s\b/g, '$1 is');
  s = s.replace(/\blet's\b/g, 'let us');
  s = s.replace(/\b(i|you|we|they|he|she|it)'d\b/g, '$1 would');
  s = s.replace(/\b(i|you|we|they|he|she|it)'ll\b/g, '$1 will');
  s = s.replace(/\b(i|you|we|they|he|she|it)'re\b/g, '$1 are');
  s = s.replace(/\b(i|you|we|they)'ve\b/g, '$1 have');
  s = s.replace(/\bi'm\b/g, 'i am');
  s = s.replace(/'/g, ' ');
  s = s.replace(/\s+/g, ' ').trim();
  s = s.split(' ').map(function (w) { return CANON_BARE[w] || w; }).join(' ');
  s = s.replace(/\bwo not\b/g, 'will not').replace(/\bsha not\b/g, 'shall not').replace(/\bca not\b/g, 'cannot').replace(/\bai not\b/g, 'is not');
  return s.replace(/\s+/g, ' ').trim();
}


/* ===================== عشوائية ثابتة ===================== */

function hashSeed(text) {
  let h = 2166136261;
  const s = String(text);
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function makeRng(seedText) {
  let a = hashSeed(seedText) || 1;
  return function rng() {
    a += 0x6D2B79F5;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function shuffleSeeded(list, seedText) {
  const arr = list.slice();
  const rng = makeRng(seedText);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    const tmp = arr[i]; arr[i] = arr[j]; arr[j] = tmp;
  }
  return arr;
}

/* ===================== أدوات المحتوى ===================== */
function allUnits() { return CURRICULUM.units; }
function allLessons() {
  const out = [];
  CURRICULUM.units.forEach(function (u) {
    u.lessons.forEach(function (l) { out.push({ unit: u, lesson: l }); });
  });
  return out;
}
function getUnit(unitId) {
  return CURRICULUM.units.filter(function (u) { return u.id === unitId; })[0] || null;
}
function getLesson(lessonId) {
  const hit = allLessons().filter(function (x) { return x.lesson.id === lessonId; })[0];
  return hit || null;
}
function wordTokens(text) {
  return String(text == null ? '' : text).trim().split(/\s+/).filter(Boolean);
}

/* ===================== بناء تمرين واحد ===================== */

function itemKindOf(item) {
  return item.kind || (wordTokens(item.en).length > 1 ? 'phrase' : 'word');
}

function canType(item) {
  return itemKindOf(item) !== 'sentence' && wordTokens(item.en).length <= 2;
}

function canArrange(item) {
  return wordTokens(item.en).length >= 3 && String(item.en).indexOf('...') < 0;
}

/**
 * اختيار بدائل خاطئة بترتيب أولويات: نفس نوع العنصر في الدرس، بعده في الوحدة، بعده في المنهج،
 * وبعدين أي نوع. مفيش بديل بيساوي الإجابة الصح ولا بيكرر بديل تاني.
 */

/** تطبيع عربي بسيط للمقارنة بين الترجمات */
function stripAr(s) {
  return String(s || '')
    .replace(/[\u064B-\u0652]/g, '')
    .replace(/[\u0623\u0625\u0622]/g, '\u0627')
    .replace(/\u0629/g, '\u0647')
    .replace(/\u0649/g, '\u064A')
    .replace(/[^\u0621-\u064A0-9]/g, '');
}
/** هل الترجمتين قريبين لدرجة إن الاتنين يبقوا صح أو مش ممكن التفرقة؟ */
function tooClose(a, b) {
  const x = stripAr(a), y = stripAr(b);
  if (!x || !y) return false;
  if (x === y) return true;
  if (x.indexOf(y) >= 0 || y.indexOf(x) >= 0) return true;
  if (Math.abs(x.length - y.length) > 2) return false;
  const m = x.length, n = y.length, dp = [];
  for (let i = 0; i <= m; i++) { dp[i] = [i]; }
  for (let j = 0; j <= n; j++) { dp[0][j] = j; }
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      dp[i][j] = Math.min(dp[i-1][j] + 1, dp[i][j-1] + 1, dp[i-1][j-1] + (x[i-1] === y[j-1] ? 0 : 1));
    }
  }
  return dp[m][n] <= 2;
}

function pickDistractors(lesson, unit, item, count, lang, seedText, bannedTexts, allowedKinds) {
  const banned = {};
  (bannedTexts || []).forEach(function (t) { banned[normalizeAnswer(t, lang)] = true; });
  const correctKeyAr = normalizeArabic(item.ar);
  const correctText = lang === 'ar' ? item.ar : item.en;
  const seen = {};
  const picked = [];
  const itemKind = itemKindOf(item);

  const ansClass = (lang === 'en') ? wordClass(item.en) : null;
  function build(source, sameKindOnly) {
    return source.filter(function (x) {
      if (x.id === item.id && x.en === item.en) return false;
      /* الفراغ: مفيش بديل من نفس الدرس، ومفيش بديل من نفس فئة الكلمة */
      if (lang === 'en') {
        /* بديل الفراغ: مش من نفس الدرس، ومش من نفس فئة الإجابة، وكلمة واحدة */
        if (lesson.items.some(function (li) { return li.id === x.id && li.en === x.en; })) return false;
        if (wordTokens(x.en).length !== 1) return false;
        if (wordClass(x.en) === ansClass) return false;
      }
      const kind = itemKindOf(x);
      if (allowedKinds && allowedKinds.indexOf(kind) < 0) return false;
      if (sameKindOnly && kind !== itemKind) return false;
      const arKey = normalizeArabic(x.ar);
      if (arKey === correctKeyAr) return false;
      if (/\.\.\.|…/.test(String(x.ar || '')) || /\.\.\.|…/.test(String(x.en || ''))) return false;  /* باترن مش بديل صالح */
      if (lang === 'ar' && tooClose(x.ar, item.ar)) return false;        /* قريب جدًا من الإجابة */
      if (seen[arKey]) return false;
      if (banned[arKey]) return false;
      if (banned[normalizeAnswer(x.ar, 'ar')]) return false;
      const text = lang === 'ar' ? x.ar : x.en;
      if (normalizeAnswer(text, lang) === normalizeAnswer(correctText, lang)) return false;
      if (banned[normalizeAnswer(text, lang)]) return false;
      return true;
    });
  }

  const unitItems = unit.lessons.reduce(function (acc, l) { return acc.concat(l.items); }, []);
  const allItemsFlat = CURRICULUM.units.reduce(function (acc, u) {
    return acc.concat(u.lessons.reduce(function (a2, l) { return a2.concat(l.items); }, []));
  }, []);

  const restUnit = unitItems.filter(function (x) { return !lesson.items.some(function (li) { return li.id === x.id && li.en === x.en; }); });
  const sources = (lang === 'en')
    ? [build(restUnit, true), build(allItemsFlat, true), build(restUnit, false), build(allItemsFlat, false)]
    : [
      build(lesson.items, true),
      build(unitItems, true),
      build(allItemsFlat, true),
      build(lesson.items, false),
      build(unitItems, false),
      build(allItemsFlat, false)
    ];

  for (let s = 0; s < sources.length && picked.length < count; s++) {
    const shuffled = shuffleSeeded(sources[s], seedText + ':' + s);
    for (let i = 0; i < shuffled.length && picked.length < count; i++) {
      const cand = shuffled[i];
      const arKey = normalizeArabic(cand.ar);
      if (seen[arKey]) continue;
      /* مفيش اختيارين قريبين من بعض في نفس السؤال */
      if (lang === 'ar' && picked.some(function (p) { return tooClose(p.ar, cand.ar); })) continue;
      /* الفراغ: مفيش بديل مكرر بنفس الكلمة */
      if (lang === 'en') {
        if (picked.some(function (p) { return normalizeEnglish(p.en) === normalizeEnglish(cand.en); })) continue;
        /* مفيش خيارين من نفس الفئة في نفس الفراغ، ومفيش بديل من فئة الإجابة */
        if (wordClass(cand.en) === ansClass) continue;
        if (picked.some(function (p) { return wordClass(p.en) === wordClass(cand.en); })) continue;
      }
      seen[arKey] = true;
      picked.push(cand);
    }
  }
  return picked;
}

/* ===== فئات الكلمات: بديل الفراغ لازم يكون من فئة تانية خالص =====
   عشان مايبقاش فيه اختيارين كل واحد فيهم بيكمّل جملة صح */
const WORD_CLASSES = {
  number: 'one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand first second third fourth fifth sixth seventh eighth ninth tenth'.split(' '),
  family: 'mother father brother sister son daughter family grandmother grandfather grandma grandpa uncle aunt cousin wife husband parents parent child children baby boy girl man woman men women'.split(' '),
  color: 'red blue green yellow black white orange brown grey gray pink purple'.split(' '),
  comparative: 'more less most least fewer fewest better worse best worst taller bigger smaller longer shorter higher lower easier harder further farther'.split(' '),
  conjunction: 'and or but so because although though while when if unless since before after until as than that whether'.split(' '),
  quantifier: 'some any many much few little lot lots enough several all both each every no none another'.split(' '),
  modal: 'can could may might must should would will shall ought'.split(' '),
  auxiliary: 'am is are was were be been being do does did have has had'.split(' '),
  pronoun: 'i you he she it we they me him her us them my your his its our their mine yours hers ours theirs this these those'.split(' '),
  preposition: 'in on at to from by with without for of about under over above below into onto through between among near behind during'.split(' '),
  time: 'now today tomorrow yesterday tonight later soon always never often sometimes usually already yet still ever just ago early earlier late probably maybe perhaps certainly definitely actually really'.split(' '),
  future: 'will shall gonna going'.split(' '),
  adverb: 'probably maybe perhaps possibly certainly definitely actually really sure exactly'.split(' '),
  polite: 'please sorry thanks welcome hello hi hey goodbye bye'.split(' ')
};
const CLASS_OF = (function(){
  const m = {};
  Object.keys(WORD_CLASSES).forEach(function(k){
    WORD_CLASSES[k].forEach(function(w){ if (!m[w]) m[w] = k; });
  });
  return m;
})();
const PHRASE_CLASS = {
  'going to': 'future', 'gonna': 'future', 'will be': 'future',
  'next week': 'time', 'next month': 'time', 'next year': 'time', 'next monday': 'time', 'next sunday': 'time',
  'this week': 'time', 'this month': 'time', 'this year': 'time', 'last week': 'time', 'last night': 'time',
  'in the morning': 'time', 'in the evening': 'time', 'at night': 'time', 'right now': 'time',
  'excuse me': 'polite', 'thank you': 'polite', 'thank you very much': 'polite', 'of course': 'polite',
  'good morning': 'polite', 'good evening': 'polite', 'good night': 'polite', 'nice to meet you': 'polite',
  'see you': 'polite', 'how are you': 'polite'
};
function wordClass(text){
  const w = normalizeEnglish(String(text || '')).replace(/[^a-z' ]/g, '').trim();
  if (!w) return 'other';
  if (PHRASE_CLASS[w]) return PHRASE_CLASS[w];
  if (w.indexOf(' ') >= 0) return 'other';
  return CLASS_OF[w] || 'other';
}
function buildOptions(correctItem, distractors, lang, seedText) {
  const opts = [{ id: 'o1', text: lang === 'ar' ? correctItem.ar : correctItem.en, lang: lang, correct: true }];
  distractors.forEach(function (d, i) {
    opts.push({ id: 'o' + (i + 2), text: lang === 'ar' ? d.ar : d.en, lang: lang, correct: false });
  });
  const shuffled = shuffleSeeded(opts, seedText + ':opts');
  const remapped = shuffled.map(function (o, i) { return { id: 'o' + (i + 1), text: o.text, lang: o.lang, correct: o.correct }; });
  const answer = remapped.filter(function (o) { return o.correct; })[0];
  return {
    options: remapped.map(function (o) { return { id: o.id, text: o.text, lang: o.lang }; }),
    answer_option_id: answer.id
  };
}

function baseExercise(type, lesson, unit, item, index) {
  return {
    id: lesson.id + '-e' + String(index).padStart(2, '0'),
    lesson_id: lesson.id,
    unit_id: unit.id,
    index: index,
    type: type,
    item_id: item ? item.id : null,
    item_kind: item ? itemKindOf(item) : null,
    prompt_ar: EXERCISE_TYPE_LABELS_AR[type],
    prompt_en: null,
    prompt_ar_text: null,
    hide_en_until_answer: false,
    audio_en: null,
    audio_auto: false,
    options: null,
    answer_option_id: null,
    answer_text_en: null,
    answer_text_ar: null,
    accept: [],
    tokens: null,
    answer_tokens: null,
    pairs: null,
    pairs_right: null,
    explain_ar: item ? (item.ex_ar || null) : null,
    example: (item && item.example) ? { en: item.example.en, ar: item.example.ar } : null,
    points: 10
  };
}

function makeMeaningChoice(lesson, unit, item, index, seedText) {
  const ex = baseExercise('meaning_choice', lesson, unit, item, index);
  ex.prompt_en = item.en;
  ex.audio_en = item.en;
  ex.answer_text_en = item.en;
  ex.answer_text_ar = item.ar;
  const distractors = pickDistractors(lesson, unit, item, 3, 'ar', seedText + ':' + item.id, [item.ar]);
  const built = buildOptions(item, distractors, 'ar', seedText + ':' + item.id);
  ex.options = built.options;
  ex.answer_option_id = built.answer_option_id;
  return ex;
}

function makeListenChoice(lesson, unit, item, index, seedText) {
  const ex = baseExercise('listen_choice', lesson, unit, item, index);
  ex.prompt_en = null;
  ex.hide_en_until_answer = true;
  ex.audio_en = item.en;
  ex.audio_auto = true;
  ex.answer_text_en = item.en;
  ex.answer_text_ar = item.ar;
  const distractors = pickDistractors(lesson, unit, item, 3, 'ar', seedText + ':' + item.id, [item.ar]);
  const built = buildOptions(item, distractors, 'ar', seedText + ':' + item.id);
  ex.options = built.options;
  ex.answer_option_id = built.answer_option_id;
  return ex;
}

function makeTypeAnswer(lesson, unit, item, index) {
  const ex = baseExercise('type_answer', lesson, unit, item, index);
  ex.prompt_ar_text = item.ar;
  ex.audio_en = item.en;
  ex.answer_text_en = item.en;
  ex.answer_text_ar = item.ar;
  const accept = [item.en].concat(item.accept || []);
  ex.accept = accept.map(function (t) { return normalizeEnglish(t); })
    .filter(function (t, i, arr) { return t && arr.indexOf(t) === i; });
  return ex;
}

function makeWordBank(lesson, unit, item, index, seedText) {
  const ex = baseExercise('word_bank', lesson, unit, item, index);
  ex.prompt_ar_text = item.ar;
  ex.audio_en = item.en;
  ex.answer_text_en = item.en;
  ex.answer_text_ar = item.ar;
  const correct = wordTokens(item.en);
  ex.answer_tokens = correct.slice();
  let shuffled = shuffleSeeded(correct, seedText + ':' + item.id + ':tokens')
    .map(function (text, i) { return { id: 't' + (i + 1), text: text }; });
  if (shuffled.length > 1 && shuffled.map(function (t) { return t.text; }).join(' ') === correct.join(' ')) {
    shuffled = shuffled.slice(1).concat(shuffled.slice(0, 1));
  }
  ex.tokens = shuffled;
  return ex;
}

function findContiguous(tokens, needleTokens) {
  const hay = tokens.map(function (t) { return normalizeEnglish(t); });
  const needle = needleTokens.map(function (t) { return normalizeEnglish(t); });
  for (let i = 0; i + needle.length <= hay.length; i++) {
    let ok = true;
    for (let j = 0; j < needle.length; j++) {
      if (hay[i + j] !== needle[j]) { ok = false; break; }
    }
    if (ok) return i;
  }
  return -1;
}

function makeFillBlank(lesson, unit, sentence, word, index, seedText) {
  /* الفراغ للأسماء والأفعال والصفات بس: الأحوال والزمن والمجاملة فيها أكتر من إجابة صح،
     وأي إطار فيه عبارة غالبًا مش إنجليزي سليم («We are ___ travel») */
  const _ansClass = wordClass(word.en);
  if (!({ other: 1, family: 1, color: 1 })[_ansClass]) return null;
  if (wordTokens(word.en).length !== 1) return null;
  const ex = baseExercise('fill_blank', lesson, unit, sentence, index);
  const tokens = wordTokens(sentence.en);
  const at = findContiguous(tokens, wordTokens(word.en));
  if (at < 0) return null;
  const span = wordTokens(word.en).length;
  const shown = tokens.slice();
  const tailPunct = (shown[at + span - 1].match(/[.,!?;:]+$/) || [''])[0];
  shown.splice(at, span, '___' + tailPunct);
  ex.prompt_en = shown.join(' ');
  ex.prompt_ar_text = sentence.ar;
  ex.audio_en = sentence.en;
  ex.answer_text_en = word.en;
  ex.answer_text_ar = word.ar;
  const inSentence = {};
  tokens.forEach(function (t) { inSentence[normalizeEnglish(t)] = true; });
  const banned = [word.en].concat(tokens.filter(function (t) { return normalizeEnglish(t) !== normalizeEnglish(word.en); }));
  const distractors = pickDistractors(lesson, unit, word, 3, 'en', seedText + ':' + sentence.id + ':' + word.id, banned, ['word']);
  /* لو مفيش ٣ بدائل من فئات مختلفة، الفراغ ده مش آمن — بيتحوّل لنوع تاني */
  if (distractors.length < 3) return null;
  const built = buildOptions(word, distractors, 'en', seedText + ':' + sentence.id + ':' + word.id);
  ex.options = built.options;
  ex.answer_option_id = built.answer_option_id;
  return ex;
}

function makeMatchPairs(lesson, unit, items, index, seedText) {
  const ex = baseExercise('match_pairs', lesson, unit, null, index);
  const pool = items.filter(function (it) { return wordTokens(it.en).length <= 3 && String(it.en).indexOf('...') < 0; });
  const source = pool.length >= 4 ? pool : items;
  const chosen = shuffleSeeded(source, seedText + ':match').slice(0, Math.min(5, source.length));
  ex.pairs = chosen.map(function (it, i) {
    return { id: 'p' + (i + 1), item_id: it.id, en: it.en, ar: it.ar };
  });
  ex.pairs_right = shuffleSeeded(ex.pairs.map(function (p) {
    return { id: p.id, text: p.ar };
  }), seedText + ':match:right');
  ex.answer_text_ar = ex.pairs.map(function (p) { return p.en + ' = ' + p.ar; }).join(' / ');
  return ex;
}

/* ===================== خطة الدرس ===================== */

/**
 * توليد تمارين الدرس.
 * @param {object} lesson درس من curriculum.js
 * @param {object} [opts] { unit, maxExercises, seed }
 * @returns {object[]} تمارين الدرس بالترتيب
 */
function buildLessonPlan(lesson, opts) {
  opts = opts || {};
  const found = getLesson(lesson.id);
  const unit = opts.unit || (found ? found.unit : null);
  const seedText = (opts.seed || 'v1') + ':' + lesson.id;
  /* العناصر اللي ترجمتها باترن (فيها «...») متصلحش لتمارين الاختيار */
  const hasPattern = function (v) { return /\.\.\.|…/.test(String(v || '')); };
  const items = lesson.items.filter(function (it) { return !hasPattern(it.ar) && !hasPattern(it.en); });
  /* كلمات ترجمتها باترن (زي didn't = ما...ش) بتتحوّل لتمرين كتابة، مش اختيار */
  const patternWords = lesson.items.filter(function (it) {
    return hasPattern(it.ar) && itemKindOf(it) !== 'sentence';
  });
  const maxExercises = opts.maxExercises || 18;

  /* ترتيب الأنواع بيتولّد لكل درس ببذرة من lesson.id — الشكل يتغير بين الدروس ويثبت في نفس الدرس */
  const orderSeed = seedText.split('').reduce(function (a, c) { return (a * 31 + c.charCodeAt(0)) % 100000; }, 7);
  /* التوزيع: نص التمارين اختيار معنى/سماع، والنص التاني إنتاج (ترتيب/كتابة) — word مش ٣٤٪ من الكورس */
  const rec = items.map(function (it, i) {
    const k = (i + orderSeed) % 4;
    if (k === 2) return makeListenChoice(lesson, unit, it, 0, seedText);
    if (k === 3) return makeMeaningChoice(lesson, unit, it, 0, seedText);
    return canArrange(it) ? makeWordBank(lesson, unit, it, 0, seedText) : makeListenChoice(lesson, unit, it, 0, seedText);
  });

  patternWords.forEach(function (it) { rec.push(makeTypeAnswer(lesson, unit, it, 0, seedText)); });
  const typeables = items.filter(canType);
  const arrangeables = items.filter(canArrange);
  const prod = [];
  for (let i = 0; i < Math.max(typeables.length, arrangeables.length); i++) {
    const flip = ((i + orderSeed) % 2) === 0;
    const first = flip ? { kind: 'bank', item: arrangeables[i] } : { kind: 'type', item: typeables[i] };
    const second = flip ? { kind: 'type', item: typeables[i] } : { kind: 'bank', item: arrangeables[i] };
    if (first.item) prod.push(first);
    if (second.item) prod.push(second);
  }

  const specials = [];
  specials.push({ kind: 'match' });
  specials.push({ kind: 'match2' });

  const wordItems = items.filter(function (it) { return itemKindOf(it) !== 'sentence'; });
  const sentenceItems = items.filter(function (it) { return itemKindOf(it) === 'sentence'; });
  let fillCount = 0;
  const usedFillAns = {};
  for (let s = 0; s < sentenceItems.length && fillCount < 2; s++) {
    for (let w = 0; w < wordItems.length; w++) {
      const tokens = wordTokens(sentenceItems[s].en);
      if (findContiguous(tokens, wordTokens(wordItems[w].en)) < 0) continue;
      /* مفيش فراغين في الدرس بنفس الإجابة */
      const ansKey = normalizeEnglish(wordItems[w].en);
      if (usedFillAns[ansKey]) continue;
      /* نجرب الفراغ فعلًا؛ لو مش آمن (حال/زمن/عبارة) نجرب كلمة تانية في نفس الجملة */
      const probe = makeFillBlank(lesson, unit, sentenceItems[s], wordItems[w], 0, seedText);
      if (!probe) continue;
      usedFillAns[ansKey] = 1;
      specials.push({ kind: 'fill', sentence: sentenceItems[s], word: wordItems[w] });
      fillCount++;
      break;
    }
  }

  const plan = [];
  const pushProd = function () {
    const next = prod.shift();
    if (!next) return;
    plan.push(next.kind === 'type'
      ? makeTypeAnswer(lesson, unit, next.item, 0)
      : makeWordBank(lesson, unit, next.item, 0, seedText));
  };
  const pushSpecial = function () {
    const next = specials.shift();
    if (!next) return;
    if (next.kind === 'match') {
      plan.push(makeMatchPairs(lesson, unit, items, 0, seedText));
    } else if (next.kind === 'match2') {
      plan.push(makeMatchPairs(lesson, unit, items, 0, seedText + ':b'));
    } else {
      const ex = makeFillBlank(lesson, unit, next.sentence, next.word, 0, seedText);
      /* مش بنسيب فراغ مش مضمون: ترتيب كلمات على نفس الجملة (نوع مختلف، مش سؤال مكرر) */
      if (ex) plan.push(ex);
      else if (canArrange(next.sentence)) plan.push(makeWordBank(lesson, unit, next.sentence, 0, seedText));
      else plan.push(makeTypeAnswer(lesson, unit, next.sentence, 0));
    }
  };

  rec.forEach(function (ex, i) {
    plan.push(ex);
    if (i === 1) pushSpecial();      /* مطابقة أولى بدري عشان تفضل بعد القص */
    if (i === 2) pushSpecial();      /* مطابقة تانية */
    if (i === 3) pushProd();
    if (i === 4) pushSpecial();      /* فراغ */
    if (i === 5) pushProd();
    if (i === 6) pushProd();
    if (i === 8) pushSpecial();
    if (i === 9) pushProd();
  });
  while (prod.length) pushProd();
  while (specials.length) pushSpecial();

  /* القص: بنشيل الزيادة من التمارين الإضافية الأول، عشان كل عنصر في الدرس يفضل ظاهر في تمرين تعرّف. */
  /* مفيش سؤالين بنفس الشكل ونفس الإجابة في نفس الدرس */
  const sigSeen = {};
  const deduped = plan.filter(function (ex) {
    const sig = [ex.type, ex.prompt_en || ex.answer_text_en || '', ex.answer_text_en || '', ex.answer_text_ar || '', ex.answer_option_id || '', (ex.pairs || []).map(function (p) { return p.en; }).join(',')].join('|');
    if (sigSeen[sig]) return false;
    sigSeen[sig] = 1;
    return true;
  });
  /* كمّل لعدد التمارين المطلوب بتمارين إنتاج على عناصر لسه */ 
  const usedItems = {};
  deduped.forEach(function (ex) { if (ex.item_id) usedItems[ex.item_id] = 1; });
  const spare = items.filter(function (it) { return !usedItems[it.id]; });
  let sp = 0;
  while (deduped.length < maxExercises && sp < spare.length) {
    const it = spare[sp++];
    deduped.push(canArrange(it) ? makeWordBank(lesson, unit, it, 0, seedText) : makeTypeAnswer(lesson, unit, it, 0));
  }
  const finalList = deduped.slice();
  /* القصّ بعدل: نشيل من النوع الأكتر تكرارًا، ومن غير ما نشيل آخر تمرين من أي نوع */
  if (finalList.length > maxExercises) {
    const keepOne = {};
    finalList.forEach(function (ex) { keepOne[ex.type] = 1; });
    while (finalList.length > maxExercises) {
      const cnt = {};
      finalList.forEach(function (ex) { cnt[ex.type] = (cnt[ex.type] || 0) + 1; });
      let pick = null, best = 0;
      Object.keys(cnt).forEach(function (t) {
        if (cnt[t] > (keepOne[t] || 1) && cnt[t] > best) { best = cnt[t]; pick = t; }
      });
      if (!pick) break;
      for (let i = finalList.length - 1; i >= 0; i--) {
        if (finalList[i].type === pick) { finalList.splice(i, 1); break; }
      }
    }
  }

  return finalList.map(function (ex, i) {
    const copy = Object.assign({}, ex);
    copy.index = i + 1;
    copy.id = lesson.id + '-e' + String(i + 1).padStart(2, '0');
    return copy;
  });
}

/* ===================== تصحيح الإجابة ===================== */

/**
 * @param {object} exercise تمرين من buildLessonPlan
 * @param {object} response
 *   meaning_choice/listen_choice/fill_blank: { optionId }
 *   type_answer: { text }
 *   word_bank: { tokenIds: ['t3','t1',...] }
 *   match_pairs: { matches: [['p1','p1'], ...] }  // [معرّف الشمال, معرّف اليمين]
 * @returns {{correct:boolean, expected_en:string, expected_ar:string, given:string}}
 */
function checkAnswer(exercise, response) {
  const res = { correct: false, expected_en: exercise.answer_text_en || '', expected_ar: exercise.answer_text_ar || '', given: '' };
  if (!exercise) return res;
  response = response || {};

  if (exercise.type === 'match_pairs') {
    const pairs = exercise.pairs || [];
    const matches = response.matches || [];
    const map = {};
    matches.forEach(function (m) { if (m && m.length >= 2) map[m[0]] = m[1]; });
    res.correct = pairs.length > 0 && pairs.every(function (p) { return map[p.id] === p.id; });
    res.given = matches.map(function (m) { return String(m && m[0]) + '→' + String(m && m[1]); }).join(', ');
    return res;
  }

  if (exercise.type === 'type_answer') {
    const typed = normalizeEnglish(response.text);
    res.given = typed;
    const canon = canonicalEnglish(typed);
    const accepts = (exercise.accept || []).map(function (t) { return canonicalEnglish(t); });
    res.correct = !!canon && accepts.indexOf(canon) >= 0;
    return res;
  }

  if (exercise.type === 'word_bank') {
    const ids = response.tokenIds || [];
    const byId = {};
    (exercise.tokens || []).forEach(function (t) { byId[t.id] = t.text; });
    const given = ids.map(function (id) { return byId[id] || ''; }).join(' ').trim();
    res.given = given;
    res.correct = normalizeEnglish(given) === normalizeEnglish((exercise.answer_tokens || []).join(' '));
    return res;
  }

  const picked = (exercise.options || []).filter(function (o) { return o.id === response.optionId; })[0];
  res.given = picked ? picked.text : '';
  res.correct = !!picked && picked.id === exercise.answer_option_id;
  return res;
}

/** نص الاختيار الصح (للعرض بعد الإجابة). */
function correctOptionText(exercise) {
  if (!exercise || !exercise.options) return '';
  const hit = exercise.options.filter(function (o) { return o.id === exercise.answer_option_id; })[0];
  return hit ? hit.text : '';
}

/* ===================== الصوت: speechSynthesis ===================== */

let cachedVoice = null;
let voicesBound = false;
function speechSupported() {
  return typeof window !== 'undefined'
    && typeof window.speechSynthesis !== 'undefined'
    && typeof window.SpeechSynthesisUtterance !== 'undefined';
}

function pickEnglishVoice() {
  if (!speechSupported()) return null;
  if (cachedVoice) return cachedVoice;
  let voices = [];
  try { voices = window.speechSynthesis.getVoices() || []; } catch (e) { voices = []; }
  const english = voices.filter(function (v) { return /^en(-|_)?/i.test(v.lang || ''); });
  const score = function (v) {
    let s = 0;
    if (/^en[-_]US/i.test(v.lang)) s += 4;
    else if (/^en[-_]GB/i.test(v.lang)) s += 3;
    else s += 1;
    if (v.localService) s += 2;           // شغال أوفلاين على أندرويد
    if (/female|samantha|zira|google us english/i.test(v.name || '')) s += 1;
    return s;
  };
  english.sort(function (a, b) { return score(b) - score(a); });
  cachedVoice = english[0] || null;
  return cachedVoice;
}

/** بينشّط قايمة الأصوات. ناديه مرة واحدة عند أول لمسة من المستخدم (شرط كروم على أندرويد). */
function primeSpeech() {
  if (!speechSupported()) return false;
  try {
    if (!voicesBound) {
      voicesBound = true;
      window.speechSynthesis.addEventListener('voiceschanged', function () {
        cachedVoice = null;
        pickEnglishVoice();
      });
    }
    pickEnglishVoice();
    return true;
  } catch (e) { return false; }
}

/**
 * نطق نص إنجليزي. لو المتصفح مش بيدعم النطق أو حصل خطأ، بينادي opts.onFallback
 * ويرجّع fallback: true عشان الواجهة تعرض النص مكتوب بدل الصوت.
 * @returns {{supported:boolean, spoke:boolean, fallback:boolean, text:string, reason:string}}
 */
function speakEnglish(text, opts) {
  opts = opts || {};
  const out = { supported: speechSupported(), spoke: false, fallback: true, text: String(text == null ? '' : text), reason: '' };
  if (!out.supported) {
    out.reason = 'speech_unsupported';
    if (typeof opts.onFallback === 'function') opts.onFallback(out);
    return out;
  }
  if (!out.text.trim()) {
    out.reason = 'empty_text';
    if (typeof opts.onFallback === 'function') opts.onFallback(out);
    return out;
  }
  let started = false;
  let settled = false;
  const fail = function (reason) {
    if (settled) return;
    settled = true;
    out.reason = reason;
    out.fallback = true;
    if (typeof opts.onFallback === 'function') opts.onFallback(out);
  };
  try {
    const synth = window.speechSynthesis;
    try { synth.cancel(); } catch (e) {}
    const u = new window.SpeechSynthesisUtterance(out.text);
    u.lang = opts.lang || 'en-US';
    u.rate = typeof opts.rate === 'number' ? opts.rate : 0.85;
    u.pitch = typeof opts.pitch === 'number' ? opts.pitch : 1;
    u.volume = 1;
    const voice = pickEnglishVoice();
    if (voice) u.voice = voice;
    u.onstart = function () {
      started = true;
      out.spoke = true;
      out.fallback = false;
      out.reason = '';
    };
    u.onend = function () { if (typeof opts.onEnd === 'function') opts.onEnd(out); };
    u.onerror = function () { fail('speech_error'); };
    synth.speak(u);
    out.spoke = true;
    out.fallback = false;
    setTimeout(function () { if (!started) fail('speech_did_not_start'); }, 1600);
  } catch (e) {
    fail('speech_exception');
  }
  return out;
}
{
  CURRICULUM,
  EXERCISE_TYPES,
  EXERCISE_TYPE_LABELS_AR,
  normalizeEnglish,
  normalizeArabic,
  normalizeAnswer,
  shuffleSeeded,
  allUnits,
  allLessons,
  getUnit,
  getLesson,
  buildLessonPlan,
  checkAnswer,
  correctOptionText,
  speechSupported,
  primeSpeech,
  speakEnglish,
  canonicalEnglish
};


/* ==== content/placement.js ==== */
/* ڤيولينجو — اختبار تحديد المستوى (content/placement.js)
   ======================================================
   25 سؤال اختيار من متعدد، 5 مستويات × 5 أسئلة، من السهل للصعب.
   كل مستوى مربوط بوحدة من المنهج. النتيجة مش رقم وبس: بتحدد الوحدة اللي المستخدم يبدأ منها.
   السؤال إجابته الصح واحدة، والتصحيح بالمعرّف (answer_id) مش بالنص.
*/
const PLACEMENT_LEVELS = 5;
const PLACEMENT_PASS_PER_LEVEL = 4; // من 5
const PLACEMENT = {
  version: 1,
  intro_ar: 'جاوب 25 سؤال وهنعرف نبدأ معاك من فين. متقلقش، الغلط مش بيخصم حاجة.',
  time_hint_ar: 'خد وقتك، كل سؤال له إجابة واحدة صح.',
  questions: [
    /* ---------- المستوى 1 → الوحدة 1 ---------- */
    {
      id: 'p01', level: 1, unit_id: 'u1', skill: 'vocabulary',
      prompt_en: '___! How are you?',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'Hello' }, { id: 'b', text: 'Table' },
        { id: 'c', text: 'Water' }, { id: 'd', text: 'Kitchen' }
      ],
      answer_id: 'a',
      explain_ar: 'بنبدأ الكلام بـ Hello يعني أهلاً.'
    },
    {
      id: 'p02', level: 1, unit_id: 'u1', skill: 'vocabulary',
      prompt_en: 'Good ___, Ali. It is nine in the morning.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'evening' }, { id: 'b', text: 'morning' },
        { id: 'c', text: 'night' }, { id: 'd', text: 'table' }
      ],
      answer_id: 'b',
      explain_ar: 'الصبح بنقول good morning.'
    },
    {
      id: 'p03', level: 1, unit_id: 'u1', skill: 'grammar',
      prompt_en: '___ name is Ali.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'Me' }, { id: 'b', text: 'I' },
        { id: 'c', text: 'My' }, { id: 'd', text: 'Mine' }
      ],
      answer_id: 'c',
      explain_ar: 'قبل الاسم بنستخدم my: اسمي = my name.'
    },
    {
      id: 'p04', level: 1, unit_id: 'u1', skill: 'vocabulary',
      prompt_en: 'One, two, ___, four.',
      prompt_ar: 'كمّل العد',
      options: [
        { id: 'a', text: 'five' }, { id: 'b', text: 'ten' },
        { id: 'c', text: 'six' }, { id: 'd', text: 'three' }
      ],
      answer_id: 'd',
      explain_ar: 'الترتيب: one, two, three, four.'
    },
    {
      id: 'p05', level: 1, unit_id: 'u1', skill: 'vocabulary',
      prompt_en: 'My father, my mother and I are a ___.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'window' }, { id: 'b', text: 'family' },
        { id: 'c', text: 'book' }, { id: 'd', text: 'chair' }
      ],
      answer_id: 'b',
      explain_ar: 'الأب والأم والأولاد = family (عيلة).'
    },

    /* ---------- المستوى 2 → الوحدة 2 ---------- */
    {
      id: 'p06', level: 2, unit_id: 'u2', skill: 'vocabulary',
      prompt_en: 'I drink ___ every morning.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'coffee' }, { id: 'b', text: 'chair' },
        { id: 'c', text: 'door' }, { id: 'd', text: 'window' }
      ],
      answer_id: 'a',
      explain_ar: 'بنشرب coffee (قهوة).'
    },
    {
      id: 'p07', level: 2, unit_id: 'u2', skill: 'vocabulary',
      prompt_en: 'We cook food in the ___.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'bed' }, { id: 'b', text: 'bathroom' },
        { id: 'c', text: 'kitchen' }, { id: 'd', text: 'chair' }
      ],
      answer_id: 'c',
      explain_ar: 'الطبخ في المطبخ = kitchen.'
    },
    {
      id: 'p08', level: 2, unit_id: 'u2', skill: 'vocabulary',
      prompt_en: 'I am ___; I want water.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'clean' }, { id: 'b', text: 'thirsty' },
        { id: 'c', text: 'closed' }, { id: 'd', text: 'expensive' }
      ],
      answer_id: 'b',
      explain_ar: 'عطشان = thirsty، وجعان = hungry.'
    },
    {
      id: 'p09', level: 2, unit_id: 'u2', skill: 'vocabulary',
      prompt_en: 'Please open the ___; it is hot today.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'plate' }, { id: 'b', text: 'spoon' },
        { id: 'c', text: 'sugar' }, { id: 'd', text: 'window' }
      ],
      answer_id: 'd',
      explain_ar: 'اللي بنفتحه للهوا هو الشباك = window.'
    },
    {
      id: 'p10', level: 2, unit_id: 'u2', skill: 'vocabulary',
      prompt_en: 'There is bread and ___ on the table.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'cheese' }, { id: 'b', text: 'door' },
        { id: 'c', text: 'bed' }, { id: 'd', text: 'room' }
      ],
      answer_id: 'a',
      explain_ar: 'الجبنة = cheese، وبتيجي مع العيش على الترابيزة.'
    },

    /* ---------- المستوى 3 → الوحدة 3 ---------- */
    {
      id: 'p11', level: 3, unit_id: 'u3', skill: 'grammar',
      prompt_en: 'I ___ up at six every morning.',
      prompt_ar: 'اختار الفعل الصح',
      options: [
        { id: 'a', text: 'wake' }, { id: 'b', text: 'go' },
        { id: 'c', text: 'eat' }, { id: 'd', text: 'sleep' }
      ],
      answer_id: 'a',
      explain_ar: 'بصحى = I wake up.'
    },
    {
      id: 'p12', level: 3, unit_id: 'u3', skill: 'vocabulary',
      prompt_en: 'Today is Monday. Tomorrow is ___.',
      prompt_ar: 'اختار اليوم الصح',
      options: [
        { id: 'a', text: 'Sunday' }, { id: 'b', text: 'Friday' },
        { id: 'c', text: 'Tuesday' }, { id: 'd', text: 'Saturday' }
      ],
      answer_id: 'c',
      explain_ar: 'بعد الاتنين (Monday) بيجي التلات (Tuesday).'
    },
    {
      id: 'p13', level: 3, unit_id: 'u3', skill: 'grammar',
      prompt_en: "___ is it? It is ten o'clock.",
      prompt_ar: 'اختار السؤال الصح',
      options: [
        { id: 'a', text: 'How much' }, { id: 'b', text: 'Where' },
        { id: 'c', text: 'Who' }, { id: 'd', text: 'What time' }
      ],
      answer_id: 'd',
      explain_ar: 'السؤال عن الساعة بـ What time is it?'
    },
    {
      id: 'p14', level: 3, unit_id: 'u3', skill: 'vocabulary',
      prompt_en: 'My father is an ___; he works in an office.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'breakfast' }, { id: 'b', text: 'engineer' },
        { id: 'c', text: 'minute' }, { id: 'd', text: 'apple' }
      ],
      answer_id: 'b',
      explain_ar: 'مهندس = engineer، وبنقول an engineer.'
    },
    {
      id: 'p15', level: 3, unit_id: 'u3', skill: 'grammar',
      prompt_en: 'I ___ English every day.',
      prompt_ar: 'اختار الفعل الصح',
      options: [
        { id: 'a', text: 'study' }, { id: 'b', text: 'sleep' },
        { id: 'c', text: 'arrive' }, { id: 'd', text: 'sell' }
      ],
      answer_id: 'a',
      explain_ar: 'بذاكر = I study.'
    },

    /* ---------- المستوى 4 → الوحدة 4 ---------- */
    {
      id: 'p16', level: 4, unit_id: 'u4', skill: 'vocabulary',
      prompt_en: 'This shirt is very ___; I cannot buy it.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'cheap' }, { id: 'b', text: 'clean' },
        { id: 'c', text: 'expensive' }, { id: 'd', text: 'near' }
      ],
      answer_id: 'c',
      explain_ar: 'غالي = expensive، ومش هقدر أشتريه.'
    },
    {
      id: 'p17', level: 4, unit_id: 'u4', skill: 'grammar',
      prompt_en: 'How ___ is this bag?',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'many' }, { id: 'b', text: 'much' },
        { id: 'c', text: 'long' }, { id: 'd', text: 'far' }
      ],
      answer_id: 'b',
      explain_ar: 'السؤال عن السعر: How much is this?'
    },
    {
      id: 'p18', level: 4, unit_id: 'u4', skill: 'vocabulary',
      prompt_en: 'This shirt is small. I want a bigger ___.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'price' }, { id: 'b', text: 'bill' },
        { id: 'c', text: 'key' }, { id: 'd', text: 'size' }
      ],
      answer_id: 'd',
      explain_ar: 'المقاس = size.'
    },
    {
      id: 'p19', level: 4, unit_id: 'u4', skill: 'grammar',
      prompt_en: 'Can I pay by ___?',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'card' }, { id: 'b', text: 'money' },
        { id: 'c', text: 'price' }, { id: 'd', text: 'size' }
      ],
      answer_id: 'a',
      explain_ar: 'بالكارت = by card، وبالكاش = in cash.'
    },
    {
      id: 'p20', level: 4, unit_id: 'u4', skill: 'vocabulary',
      prompt_en: 'The waiter brought the ___ after we finished eating.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'menu' }, { id: 'b', text: 'kitchen' },
        { id: 'c', text: 'bill' }, { id: 'd', text: 'sugar' }
      ],
      answer_id: 'c',
      explain_ar: 'بعد الأكل بيجي الحساب = the bill.'
    },

    /* ---------- المستوى 5 → الوحدة 5 ---------- */
    {
      id: 'p21', level: 5, unit_id: 'u5', skill: 'grammar',
      prompt_en: 'We arrived ___ the airport at six.',
      prompt_ar: 'اختار حرف الجر الصح',
      options: [
        { id: 'a', text: 'on' }, { id: 'b', text: 'at' },
        { id: 'c', text: 'in' }, { id: 'd', text: 'to' }
      ],
      answer_id: 'b',
      explain_ar: 'بنقول arrive at مع المكان المحدد زي المطار.'
    },
    {
      id: 'p22', level: 5, unit_id: 'u5', skill: 'grammar',
      prompt_en: 'Turn left ___ the bank, then go straight.',
      prompt_ar: 'اختار حرف الجر الصح',
      options: [
        { id: 'a', text: 'at' }, { id: 'b', text: 'in' },
        { id: 'c', text: 'on' }, { id: 'd', text: 'to' }
      ],
      answer_id: 'a',
      explain_ar: 'بنقول turn left at the bank، يعني خد شمال عند البنك.'
    },
    {
      id: 'p23', level: 5, unit_id: 'u5', skill: 'vocabulary',
      prompt_en: 'I have a ___ for two nights at the hotel.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'receipt' }, { id: 'b', text: 'discount' },
        { id: 'c', text: 'reservation' }, { id: 'd', text: 'passport' }
      ],
      answer_id: 'c',
      explain_ar: 'حجز = reservation.'
    },
    {
      id: 'p24', level: 5, unit_id: 'u5', skill: 'vocabulary',
      prompt_en: 'You need a ___ to travel to another country.',
      prompt_ar: 'اختار الكلمة الصح للفراغ',
      options: [
        { id: 'a', text: 'receipt' }, { id: 'b', text: 'menu' },
        { id: 'c', text: 'key' }, { id: 'd', text: 'passport' }
      ],
      answer_id: 'd',
      explain_ar: 'جواز السفر = passport.'
    },
    {
      id: 'p25', level: 5, unit_id: 'u5', skill: 'grammar',
      prompt_en: 'The station is not far ___ here.',
      prompt_ar: 'اختار حرف الجر الصح',
      options: [
        { id: 'a', text: 'to' }, { id: 'b', text: 'at' },
        { id: 'c', text: 'from' }, { id: 'd', text: 'of' }
      ],
      answer_id: 'c',
      explain_ar: 'بعيد عن = far from.'
    }
  ]
};

function firstLessonOf(unit) {
  return unit && unit.lessons.length ? unit.lessons[0] : null;
}

/**
 * تصحيح اختبار تحديد المستوى.
 * @param {object|Array} answers  { p01:'a', p02:'c' } أو [{id:'p01', optionId:'a'}]
 * @returns {object} النتيجة + الوحدة اللي يبدأ منها المستخدم
 */
function scorePlacement(answers) {
  const map = {};
  if (Array.isArray(answers)) {
    answers.forEach(function (a) { if (a && a.id) map[a.id] = a.optionId || a.answer_id || null; });
  } else if (answers && typeof answers === 'object') {
    Object.keys(answers).forEach(function (k) { map[k] = answers[k]; });
  }

  const perLevel = [];
  for (let level = 1; level <= PLACEMENT_LEVELS; level++) {
    const qs = PLACEMENT.questions.filter(function (q) { return q.level === level; });
    let correct = 0;
    qs.forEach(function (q) { if (map[q.id] === q.answer_id) correct++; });
    perLevel.push({
      level: level,
      unit_id: qs.length ? qs[0].unit_id : null,
      correct: correct,
      total: qs.length,
      passed: correct >= PLACEMENT_PASS_PER_LEVEL
    });
  }

  let passedInRow = 0;
  for (let i = 0; i < perLevel.length; i++) {
    if (perLevel[i].passed) passedInRow++; else break;
  }

  const correctTotal = perLevel.reduce(function (a, l) { return a + l.correct; }, 0);
  const total = PLACEMENT.questions.length;
  const startIndex = Math.min(passedInRow + 1, CURRICULUM.units.length);
  const startUnit = CURRICULUM.units[startIndex - 1];
  const startLesson = firstLessonOf(startUnit);

  /* كل النصوص بتتحسب من نفس رقم الوحدة اللي الكارت بيعرضه */
  const startNo = String(startUnit.index);
  const lvName = startUnit.index <= 1 ? 'مبتدئ' : (startUnit.index >= 4 ? 'متقدم' : (startUnit.index === 3 ? 'متوسط' : 'أساسي'));
  const label_ar = correctTotal >= total
    ? 'متقدم — جاوبت كل الأسئلة صح'
    : lvName + ' — بنبدأ من الوحدة ' + startNo;

  const message_ar = passedInRow === 0
    ? 'خلّينا نبدأ من الأول: الوحدة 1، درس «' + startLesson.title_ar + '».'
    : (passedInRow >= PLACEMENT_LEVELS
      ? 'جاوبت كل المستويات صح. ابدأ من الوحدة ' + startNo + ' وراجع الوحدات اللي قبلها بسرعة.'
      : 'عدّيت ' + passedInRow + ' مستوى، فهنبدأ من الوحدة ' + startUnit.index + ': «' + startUnit.title_ar + '».');

  return {
    correct: correctTotal,
    total: total,
    percent: Math.round((correctTotal / total) * 100),
    perLevel: perLevel,
    passedLevels: passedInRow,
    startUnitId: startUnit.id,
    startUnitIndex: startUnit.index,
    startLessonId: startLesson ? startLesson.id : null,
    reviewUnitIds: CURRICULUM.units.slice(0, startIndex - 1).map(function (u) { return u.id; }),
    label_ar: label_ar,
    message_ar: message_ar
  };
}
{ PLACEMENT, PLACEMENT_LEVELS, PLACEMENT_PASS_PER_LEVEL, scorePlacement };


window.CT = {
  wordClass: wordClass,
  buildLessonPlan: (typeof buildLessonPlan !== 'undefined') ? buildLessonPlan : null,
  checkAnswer: (typeof checkAnswer !== 'undefined') ? checkAnswer : null,
  speakEnglish: (typeof speakEnglish !== 'undefined') ? speakEnglish : null,
  primeSpeech: (typeof primeSpeech !== 'undefined') ? primeSpeech : null,
  scorePlacement: (typeof scorePlacement !== 'undefined') ? scorePlacement : null,
  allLessons: (typeof allLessons !== 'undefined') ? allLessons : null,
  getLesson: (typeof getLesson !== 'undefined') ? getLesson : null,
  correctOptionText: (typeof correctOptionText !== 'undefined') ? correctOptionText : null,
  curriculum: (typeof CURRICULUM !== 'undefined') ? CURRICULUM : null,
  canonicalEnglish: (typeof canonicalEnglish !== 'undefined') ? canonicalEnglish : null,
  placement: (typeof PLACEMENT !== 'undefined') ? PLACEMENT : null
};

} catch(e) { window.__CT_ERR = String(e && e.stack || e); }
})();
/* ڤيولينجو — منطق التطبيق */
const DEV_MODE = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
const KEY = 'violingo.profile';
/* كل بيانات المستخدم في مفتاح واحد: اختيارات التعريف + التقدم (XP/ستريك/دروس/جواهر) */
function profileRaw(){
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}') || {};
    const inner = (raw && raw.state && typeof raw.state === 'object') ? raw.state : {};
    const merged = Object.assign({}, raw, inner);
    delete merged.state;
    if (raw && raw.gems != null) merged.gems = raw.gems;   /* مصدر واحد للجواهر */
    return merged;
  } catch (e) { return {}; }
}
const state = Object.assign({lang:null, level:null, reasons:[], goal:null, start:null, onboarded:false}, profileRaw());
const save = () => {
  if (window.__PEEK__) return;
  try {
    /* save() بيكتب اختيارات التعريف بس. أرقام التقدم (XP/جواهر/دروس/ستريك)
       بتتكتب من profileState() الحالية، عشان نسخة قديمة من state ما ترجّعش التقدم لورا. */
    const PROG = ['xp','todayXp','lessons','gems','streak','bestStreak','lastDay','lastActive','days','goalDays','goalDay',
                  'wxp','wk','qd','freeze','hearts','heartsReadyAt','boostUntil','quizDone','placement','placementStart','brokenStreak','brokeFrom','brokeDay'];
    const fresh = Object.assign({}, state);
    for (let i = 0; i < PROG.length; i++) delete fresh[PROG[i]];
    profileWrite(fresh);   /* profileWrite بيدمج على المحفوظ الحالي وبيحفظ الكائن المتداخل state */
  } catch(e) {}
  if (typeof sbSchedulePush === 'function') sbSchedulePush();
};


/* ===== الصوت: مؤثرات مولّدة في الكود + نطق الكلمة + موسيقى هادية ===== */
const AUDIO = { ctx:null, music:null, armed:false, streak:0, log:[] };
function noteIt(type, extra){ AUDIO.log.push(Object.assign({type:type, t:Math.round(performance.now())}, extra||{})); if (AUDIO.log.length > 200) AUDIO.log.splice(0, AUDIO.log.length - 200); }

function actx(){
  try{
    if (!AUDIO.ctx) {
      const C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      AUDIO.ctx = new C();
    }
    if (AUDIO.ctx.state === 'suspended') AUDIO.ctx.resume();
    return AUDIO.ctx;
  }catch(e){ return null; }
}

function tone(freq, at, dur, type, peak, dest){
  try { if (!settingsGet().sound) return; } catch(e){}
  const ctx = actx(); if (!ctx) return;
  const t0 = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(peak || 0.12, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g); g.connect(dest || ctx.destination);
  osc.start(t0); osc.stop(t0 + dur + 0.03);
}

function sfxTap(){ if(!settingsGet().sound) return; noteIt('tap'); tone(587.33, 0, 0.07, 'sine', 0.06); }

function sfxCorrect(){
  try { if (settingsGet().sound && navigator.vibrate) navigator.vibrate(15); } catch(e){}
  noteIt('correct');
  tone(659.25, 0.00, 0.16, 'sine', 0.14);
  tone(880.00, 0.09, 0.20, 'sine', 0.13);
  tone(1318.51, 0.18, 0.30, 'sine', 0.10);
}

function sfxWrong(){
  try { if (settingsGet().sound && navigator.vibrate) navigator.vibrate([40,30,40]); } catch(e){}
  noteIt('wrong');
  tone(233.08, 0.00, 0.20, 'triangle', 0.11);
  tone(174.61, 0.14, 0.32, 'triangle', 0.10);
}

function sfxComplete(){
  noteIt('complete');
  [523.25, 659.25, 783.99, 1046.50].forEach((f, i) => tone(f, i * 0.11, 0.36, 'sine', 0.12));
}

function sfxCombo(n){
  noteIt('combo', {n:n});
  const step = Math.min(n - 1, 7);
  tone(523.25 * Math.pow(2, step / 12), 0, 0.16, 'sine', 0.11);
  tone(783.99 * Math.pow(2, step / 12), 0.07, 0.20, 'sine', 0.07);
}

function ttsRescue(text){
  try{
    if (document.getElementById('ttsNote')) return;
    /* في تمرين السماع فيه ملاحظة نصية تحت الزرار، مش محتاجين بلوك كبير كمان */
    if (document.querySelector('#lesson .listenfb')) return;
    const host = document.querySelector('#lesson .listenrow') || document.querySelector('#lesson .lessonq');
    if (!host) return;
    const d = document.createElement('div');
    d.id = 'ttsNote'; d.className = 'sentar';
    d.innerHTML = '<span dir="ltr" style="font-weight:800;font-size:22px">' + text + '</span>' +
      '<div class="ttsnote">الصوت مش شغال على الجهاز ده</div>';
    host.insertAdjacentElement('afterend', d);
  }catch(e){}
}
function audioSlug(v){
  return String(v || '').toLowerCase().trim()
    .replace(/[\u2019'`]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
function curUnitNo(){
  try{
    const us = contentUnits();
    const no = (typeof lessonState !== 'undefined' && lessonState && lessonState.no) || 1;
    let gi = 0;
    for (let i = 0; i < us.length; i++){
      const n = (us[i].lessons || []).length;
      if (no <= gi + n) return i + 1;
      gi += n;
    }
  }catch(e){}
  return 1;
}
function ensureUnitAudio(u){
  const un = u || curUnitNo();
  if (!un) return;
  if (document.getElementById('audjs' + un)) return;
  const sc2 = document.createElement('script');
  sc2.id = 'audjs' + un;
  sc2.src = 'audio-u' + un + '.js';
  sc2.async = true;
  document.head.appendChild(sc2);
}
function playAudioFor(text){
  try{
    const k = audioSlug(text);
    const A = window.__AUDIO__ || {};
    if (A[k]) {
      const a = new Audio(A[k]);
      AUDIO.lastAudio = a;
      a.play().then(function(){ AUDIO.ttsStarted = true; }).catch(function(){
        AUDIO.playRejected = true;
        AUDIO.pendingAudio = a;
        if (!AUDIO.gestureArmed) {
          AUDIO.gestureArmed = true;
          document.addEventListener('pointerdown', function once(){
            document.removeEventListener('pointerdown', once);
            AUDIO.gestureArmed = false;
            try { if (AUDIO.pendingAudio) { AUDIO.pendingAudio.play().catch(function(){}); AUDIO.pendingAudio = null; } } catch(e){}
          }, { once: true });
        }
      });
      return true;
    }
    ensureUnitAudio();
  }catch(e){}
  return false;
}
function speak(text, lang){
  noteIt('speak', {text:text});
  AUDIO.playRejected = false;
  AUDIO.ttsError = false;
  AUDIO.ttsDead = false;
  /* كل play() جديدة بتصفّر حالة الفشل: نشيل رسالة «الصوت مش شغال» وزرار المحاولة */
  try { var _tn = document.getElementById('ttsNote'); if (_tn && _tn.parentNode) _tn.parentNode.removeChild(_tn); } catch(e){}
  try { var _rt = document.querySelectorAll('#lesson .ttsretry'); for (var _q = 0; _q < _rt.length; _q++) _rt[_q].setAttribute('hidden',''); } catch(e){}
  try { if (typeof L !== 'undefined' && L && L.i != null) { window['ttsFails_' + L.i] = 0; window['ttsTries_' + L.i] = 0; } } catch(e){}
  if (playAudioFor(text)) return;
  try{
    if (!('speechSynthesis' in window)) { AUDIO.ttsDead = true; AUDIO.ttsError = true; ttsRescue(text); return; }
    speechSynthesis.cancel();
    try { speechSynthesis.resume(); } catch(e){}
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang || 'en-US';
    u.rate = 0.85; u.pitch = 1;
    const vs = speechSynthesis.getVoices() || [];
    const want = (lang || 'en-US').toLowerCase();
    let v = vs.find(x => (x.lang || '').replace('_', '-').toLowerCase().indexOf(want) === 0);
    if (!v) v = vs.find(x => /^en/i.test(x.lang || ''));
    if (!v) v = vs.find(x => (x.lang || '').toLowerCase().indexOf('en') >= 0);
    if (v) u.voice = v;
    AUDIO.ttsStarted = false;
    u.onstart = function(){ AUDIO.ttsStarted = true; AUDIO.ttsDead = false; };
    u.onerror = function(){ AUDIO.ttsDead = true; AUDIO.ttsError = true; ttsRescue(text); };
    speechSynthesis.speak(u);
    setTimeout(function(){ if (!AUDIO.ttsStarted) { AUDIO.ttsDead = true; AUDIO.ttsError = true; ttsRescue(text); } }, 900);
  }catch(e){ AUDIO.ttsDead = true; AUDIO.ttsError = true; ttsRescue(text); }
}

function startMusic(){
  if (!settingsGet().music) return;
  const ctx = actx(); if (!ctx || AUDIO.music) return;
  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, ctx.currentTime);
  master.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 2.5);
  master.connect(ctx.destination);
  const pads = [130.81, 164.81, 196.00, 261.63].map((f, i) => {
    const o = ctx.createOscillator();
    o.type = i === 3 ? 'sine' : 'triangle';
    o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.value = i === 3 ? 0.22 : 0.34;
    o.connect(g); g.connect(master); o.start();
    return o;
  });
  const scale = [523.25, 587.33, 659.25, 783.99, 880.00, 1046.50];
  let k = 0;
  const timer = setInterval(() => {
    if (!AUDIO.music) return;
    const f = scale[k % scale.length];
    k += (Math.random() < 0.35) ? 2 : 1;
    const t0 = ctx.currentTime;
    const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.045, t0 + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.7);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + 1.8);
  }, 1900);
  AUDIO.music = {master:master, pads:pads, timer:timer};
  noteIt('music-start');
}

function stopMusic(){
  const m = AUDIO.music; if (!m) return;
  AUDIO.music = null;
  clearInterval(m.timer);
  try{
    const ctx = actx();
    const now = ctx.currentTime;
    m.master.gain.cancelScheduledValues(now);
    m.master.gain.setValueAtTime(Math.max(m.master.gain.value, 0.0001), now);
    m.master.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    setTimeout(() => { m.pads.forEach(o => { try{ o.stop(); }catch(e){} }); }, 800);
  }catch(e){}
  noteIt('music-stop');
}

function armAudio(){
  const fire = () => {
    if (AUDIO.armed) return;
    AUDIO.armed = true;
    actx();
    if ((window.current || 'splash') !== 'lesson') startMusic();
    window.removeEventListener('pointerdown', fire, true);
  };
  window.addEventListener('pointerdown', fire, true);
}

const ICONS = {
  chev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  chevUp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 15l-6-6-6 6"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'
};

const FLAGS = {
  us: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><g fill="#D22F27"><rect width="30" height="2"/><rect y="4" width="30" height="2"/><rect y="8" width="30" height="2"/><rect y="12" width="30" height="2"/><rect y="16" width="30" height="2"/></g><rect width="13" height="11" fill="#2B3C82"/></svg>',
  fr: '<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#0055A4"/><rect x="10" width="10" height="20" fill="#F4F4F4"/><rect x="20" width="10" height="20" fill="#EF4135"/></svg>',
  de: '<svg viewBox="0 0 30 20"><rect width="30" height="6.67" fill="#141414"/><rect y="6.67" width="30" height="6.67" fill="#DD0000"/><rect y="13.33" width="30" height="6.67" fill="#FFCE00"/></svg>',
  sv: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#2B5FA8"/><rect x="9" width="5" height="20" fill="#F2C31D"/><rect y="8" width="30" height="5" fill="#F2C31D"/></svg>',
  ja: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#D22F27"/></svg>',
  es: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#D22F27"/><rect y="5" width="30" height="10" fill="#F2C31D"/></svg>',
  it: '<svg viewBox="0 0 30 20"><rect width="10" height="20" fill="#7A2FC9"/><rect x="10" width="10" height="20" fill="#fff"/><rect x="20" width="10" height="20" fill="#D22F27"/></svg>',
  zh: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#D22F27"/><path d="M7 4l1.6 4.3 4.4.2-3.5 2.7 1.2 4.3L7 12.9 3.3 15.5l1.2-4.3L1 8.5l4.4-.2z" fill="#F2C31D"/></svg>',
  ko: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="5" fill="#D22F27"/><path d="M15 5a5 5 0 0 0 0 10 2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 0 0-5z" fill="#2B5FA8"/></svg>',
  pt: '<svg viewBox="0 0 30 20"><rect width="30" height="20" fill="#7A2FC9"/><path d="M15 2l7 8-7 8-7-8z" fill="#F2C31D"/><circle cx="15" cy="10" r="3.4" fill="#2B5FA8"/></svg>',
  chess: '<svg viewBox="0 0 30 20"><rect width="30" height="20" rx="3" fill="#1F7A6B"/><path d="M10 15h9l-1.2-2.4h-6.6z" fill="#fff"/><path d="M11.6 11.6h5.8l.9-3.2h-7.6z" fill="#fff"/><circle cx="14.5" cy="6.4" r="2" fill="#fff"/></svg>'
};

const REASON_ICONS = {
  book: '<svg viewBox="0 0 24 24"><path d="M4 5.5c2.5-1 5.5-1 8 .8v13c-2.5-1.8-5.5-1.8-8-.8z" fill="#F2C31D"/><path d="M20 5.5c-2.5-1-5.5-1-8 .8v13c2.5-1.8 5.5-1.8 8-.8z" fill="#E8A21B"/></svg>',
  brain: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8" fill="#F08AB4"/><path d="M9 9c0-1.5 1.3-2.5 3-2.5s3 1 3 2.5-1.3 2-3 3.5C10.3 11 9 10.5 9 9z" fill="#fff" opacity=".55"/></svg>',
  plane: '<svg viewBox="0 0 24 24"><path d="M21 4L3 11l6 2 2 6z" fill="#B9C2CC"/><path d="M21 4L9 13l2 6z" fill="#8FA0B2"/></svg>',
  people: '<svg viewBox="0 0 24 24"><circle cx="9" cy="9" r="3.4" fill="#F2C31D"/><circle cx="16.5" cy="10" r="2.8" fill="#E8A21B"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5z" fill="#F2C31D"/><path d="M14 19c0-2.4 1.8-4 4-4s4 1.6 4 4z" fill="#E8A21B"/></svg>',
  party: '<svg viewBox="0 0 24 24"><path d="M5 19l4-12 8 8z" fill="#C46BE0"/><circle cx="17" cy="6" r="1.6" fill="#F2C31D"/><circle cx="20" cy="10" r="1.3" fill="#C9A2FF"/><circle cx="15" cy="3" r="1.2" fill="#6BB8F0"/></svg>',
  case: '<svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="11" rx="2.5" fill="#A9662F"/><path d="M9 8V6.5A1.5 1.5 0 0110.5 5h3A1.5 1.5 0 0115 6.5V8" stroke="#7A4519" stroke-width="1.6" fill="none"/></svg>',
  dots: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#B06BE8"/><circle cx="8" cy="12" r="1.5" fill="#fff"/><circle cx="12" cy="12" r="1.5" fill="#fff"/><circle cx="16" cy="12" r="1.5" fill="#fff"/></svg>'
};

const GROUPS = ['لمتحدثي العربية','لمتحدثي الإنجليزية','لمتحدثي البنغالية','لمتحدثي الصينية','لمتحدثي التشيكية','لمتحدثي الهولندية','لمتحدثي الفرنسية','لمتحدثي الألمانية','لمتحدثي اليونانية','لمتحدثي الهندية','لمتحدثي المجرية','لمتحدثي الإندونيسية'];

const COURSES = [
  {id:'en', name:'الإنجليزية', flag:'us'},
  {id:'fr', name:'الفرنسية', flag:'fr'},
  {id:'de', name:'الألمانية', flag:'de'},
  {id:'sv', name:'السويدية', flag:'sv'},
  {id:'ja', name:'اليابانية', flag:'ja'},
  {id:'es', name:'الإسبانية', flag:'es'},
  {id:'it', name:'الإيطالية', flag:'it'},
  {id:'zh', name:'الصينية', flag:'zh'},
  {id:'ko', name:'الكورية', flag:'ko'},
  {id:'pt', name:'البرتغالية', flag:'pt'}
];

const LEVELS = ['لسه بادئ في الإنجليزي','أعرف بعض الكلمات الشائعة','أقدر أعمل محادثات بسيطة','أقدر أتكلم في مواضيع متعددة','أقدر أتكلم بتفصيل عن معظم المواضيع'];

const REASONS = [
  {id:'edu', name:'دعم تعليمي', icon:'book'},
  {id:'time', name:'الاستفادة من الوقت', icon:'brain'},
  {id:'travel', name:'الاستعداد للسفر', icon:'plane'},
  {id:'people', name:'التواصل مع الآخرين', icon:'people'},
  {id:'fun', name:'الاستمتاع فقط', icon:'party'},
  {id:'work', name:'دفعة في العمل', icon:'case'},
  {id:'other', name:'أخرى', icon:'dots'}
];

const GOALS = [
  {id:3,  dur:'3 دقائق', unit:'/ يوميًا', tag:'عادي'},
  {id:10, dur:'10 دقائق', unit:'/ يوميًا', tag:'منتظم'},
  {id:15, dur:'15 دقيقة', unit:'/ يوميًا', tag:'جاد'},
  {id:30, dur:'30 دقيقة', unit:'/ يوميًا', tag:'مكثف'}
];

const coachHead = (p, text) => `
  <div class="topline">
    <button class="skip" data-back>${ICONS.arrow}</button>
    <div class="progress"><i style="width:${p}%"></i></div>
  </div>
  <div class="coachhead">
    <img class="vio-lg" src="img-vio-book.webp" alt="فيو">
    <div class="bubble">${text}</div>
  </div>`;

const footer = (enabled, label) => `
  <div class="actions">
    <button class="primary${enabled ? '' : ' disabled'}" ${enabled ? 'data-next' : 'data-need'} >${label || 'المتابعة'}</button>
  </div>`;

const SCREENS = {
  splash: () => `
    <div class="hero">
      <div class="owl-wrap"><img src="img-vio-wave.webp" alt="فيو" width="258" height="233"><div class="shadow"></div></div>
      <div class="wordmark" dir="ltr">violingo</div>
      <p class="tagline">تعلّم مجانًا. إلى الأبد.</p>
    </div>
    <div class="actions">
      <button class="primary" data-next>ابدأ الآن</button>
      <button class="secondary" data-tab="login">لدي حساب بالفعل</button>
    </div>`,

  welcome: () => `
    <div class="topline"><span class="spacer"></span><button class="skip" data-next>${ICONS.arrow}</button></div>
    <div class="talk">
      <div class="bubble nowrap">أهلًا! أنا فيو!</div>
      <img class="vio" src="img-vio-wave.webp" alt="فيو" width="258" height="233">
    </div>
    <div class="actions"><button class="primary" data-next>المتابعة</button></div>`,

  intro: () => `
    <div class="topline"><span class="spacer"></span><button class="skip" data-next>${ICONS.arrow}</button></div>
    <div class="talk">
      <div class="bubble" style="max-width:250px">كمّل خطوات بسيطة عشان نجهّز لك أول درس!</div>
      <img class="vio" src="img-vio-wave.webp" alt="فيو" width="258" height="233">
    </div>
    <div class="actions"><button class="primary" data-next>المتابعة</button></div>`,

  groups: () => `
    ${coachHead(4, 'عايز تتعلم إيه؟')}
    <div class="list">
      ${GROUPS.map((g, i) => (i === 0
        ? `<button class="group-row" data-group="${i}">
        <span class="chev">${ICONS.chev}</span><span class="gname">${g}</span></button>`
        : `<button class="group-row soon" disabled aria-disabled="true">
        <span class="chev">${ICONS.chev}</span><span class="gname">${g}</span><span class="csoon">قريبًا</span></button>`)).join('')}
    </div>
    ${footer(false)}`,

  courses: () => `
    ${coachHead(6, 'اختار الكورس بتاعك')}
    <div class="list">
      <div class="group-row open"><span class="chev">${ICONS.chevUp}</span><span class="gname">الكورسات المتاحة لمتحدثي العربية</span></div>
      ${COURSES.map(c => (c.id === 'en'
        ? `<button class="course-row${state.lang === c.id ? ' sel' : ''}" data-lang="${c.id}">
        <span class="flag">${FLAGS[c.flag]}</span><span class="cname">${c.name}</span></button>`
        : `<button class="course-row soon" disabled aria-disabled="true">
        <span class="flag">${FLAGS[c.flag]}</span><span class="cname">${c.name}</span><span class="csoon">قريبًا</span></button>`)).join('')}
    </div>
    ${footer(!!state.lang)}`,

  loading: () => `
    <div class="topline"><span class="spacer"></span><button class="skip" data-next>${ICONS.arrow}</button></div>
    <div class="loading">
      <div class="readwrap"><img src="img-vio-book.webp" alt="فيو"><div class="disc"></div></div>
      <p class="loadtext" id="loadtext">بنجهّز منهجك...</p>
      <div class="loadsteps" id="loadsteps">
        <span class="lstep" data-s="0">نختار كلماتك الأولى</span>
        <span class="lstep" data-s="1">نجهّز تمارين النطق والاستماع</span>
        <span class="lstep" data-s="2">نضبط هدفك اليومي</span>
      </div>
      <div class="loadbar"><i id="loadfill"></i><span id="loadpct">0%</span></div>
    </div>`,

  level: () => `
    ${coachHead(22, 'إيه مستواك في الإنجليزي؟')}
    <div class="list">
      ${LEVELS.map((l, i) => `<button class="level-row${state.level === i ? ' sel' : ''}" data-level="${i}">
        <span class="bars">${[0,1,2,3,4].map(b => `<i class="${b <= i ? 'on' : ''}" style="height:${8 + b * 2.6}px"></i>`).join('')}</span>
        <span class="lname">${l}</span></button>`).join('')}
    </div>
    ${footer(state.level !== null)}<div class="lvlbeg"><button class="secondary" data-beginner type="button">أنا مبتدئ، ابدأ من الأول</button></div>`,

  ack: () => `
    ${coachHead(30, 'تمام! هنرفّع مستوى كلماتك!')}
    <div class="list"></div>
    ${footer(true)}`,

  reasons: () => `
    ${coachHead(44, state.reasons.length ? 'كل دي أسباب حلوة للتعلّم!' : 'مش عايز تتعلم إنجليزي؟')}
    <div class="list">
      ${REASONS.map(r => `<button class="reason-row${state.reasons.includes(r.id) ? ' sel' : ''}" data-reason="${r.id}">
        <span class="checkbox">${state.reasons.includes(r.id) ? ICONS.check : ''}</span>
        <span class="ricon">${REASON_ICONS[r.icon]}</span><span class="rname">${r.name}</span></button>`).join('')}
    </div>
    ${footer(state.reasons.length > 0)}`,

  start: () => `
    ${coachHead(46, 'تعالى نبدأ عادة تعلّم كل يوم!')}
    <div class="list"></div>
    ${footer(true)}`,

  goal: () => `
    ${coachHead(55, 'هدفك اليومي إيه؟')}
    <div class="list">
      ${GOALS.map(g => `<button class="goal-row${state.goal === g.id ? ' sel' : ''}" data-goal="${g.id}">
        <span class="gtag">${g.tag}</span>
        <span class="gdur">${g.dur} <span class="gunit">${g.unit}</span></span></button>`).join('')}
    </div>
    ${footer(state.goal !== null, 'تمام، هلتزم')}`,

  words: () => `
    ${coachHead(62, 'يعني <b>50 كلمة</b> في أسبوعك الأول!')}
    <div class="list"></div>
    ${footer(true)}`,

  widget: () => `
    ${coachHead(70, 'ثبّت ڤيولينجو على شاشتك')}
    <div class="phonewrap">
      <div class="phone">
        <div class="grid">
          <div class="app"></div><div class="app"></div><div class="app"></div>
          <div class="app"></div><div class="app"></div><div class="app"></div>
          <div class="app"></div><div class="app"></div><div class="app"></div>
        </div>
        <div class="widget">
          <div class="flame">${FLAME}</div>
          <img src="img-vio-book.webp" alt="">
        </div>
      </div>
    </div>
    <div class="actions">
      <button class="primary" data-sheet>ثبّت ڤيولينجو على شاشتك</button>
      <button class="secondary" data-onboard-done>كمّل من غير التثبيت</button>
    </div>
    <div class="backdrop" id="backdrop"></div>
    <div class="sheet" id="sheet">
      <h2>ثبّت ڤيولينجو على شاشتك</h2>
      <p id="installsteps">من قائمة المتصفح اختار «إضافة إلى الشاشة الرئيسية» (آيفون: زر المشاركة ← إضافة إلى الشاشة الرئيسية).</p>
      <div class="preview"><b>هيا نبدأ!</b><img src="img-vio-book.webp" alt=""></div>
      <div class="appname">violingo</div>
      <div class="size">1 × 2</div>
      <div class="note">التطبيق بيفتح بعد كده من غير شريط المتصفح.</div>
      <div class="row">
        <button data-add>ثبّت</button>
        <span class="divider"></span>
        <button data-cancel>إلغاء</button>
      </div>
    </div>`
};

const FLAME = '<svg viewBox="0 0 24 24"><path d="M12 2c1 4-2 5-2 8a2 2 0 004 0c0-1 0-2-1-3 3 1 5 4 5 7a6 6 0 11-12 0c0-5 4-7 6-12z" fill="#F7A81B"/></svg>';

const ORDER = ['splash','welcome','intro','groups','courses','loading','level','ack','reasons','start','goal','words','widget'];

const app = document.getElementById('app');

function render(id) {
  try { if (typeof openSheet === 'function') openSheet(false); } catch(e) {}
  try { var _dups = document.querySelectorAll('#app > .sheet, #app > .backdrop'); for (var _d = 0; _d < _dups.length; _d++) { _dups[_d].parentNode.removeChild(_dups[_d]); } } catch(e) {}
  try{
    if (id === 'board' && typeof sbUser === 'function' && sbUser() && !SB.board && !SB.boardBusy && typeof sbLoadBoard === 'function') {
      SB.boardBusy = 1; sbLoadBoard().then(function(){ SB.boardBusy = 0; }, function(){ SB.boardBusy = 0; });
    }
    if (id === 'feed' && typeof sbUser === 'function' && sbUser() && !SB.friends && !SB.friendsBusy && typeof sbLoadFriends === 'function') {
      SB.friendsBusy = 1; sbLoadFriends().then(function(){ SB.friendsBusy = 0; }, function(){ SB.friendsBusy = 0; });
    }
  }catch(e){}
  const el = document.getElementById(id);
  if (!el) return;
  if (id === 'lesson' && !L.checkpoint && window.current !== 'lesson' && !(REVIEW_MODE && L.plan && L.plan.length)) {
    /* الدرس بيتفتح برقمه بالظبط: مفيش زيادة تلقائية عند كل فتح */
    const unlockedTo = Math.min(lessonTotal(), Math.max(progDone() + 1, Number(profileState().placementStart || 1)));
    if (!lessonState.no) lessonState.no = unlockedTo;
    if (lessonState.no > unlockedTo) lessonState.no = unlockedTo;   /* ممنوع درس في وحدة مقفولة */
    if (lessonState.no < 1) lessonState.no = 1;
    try { localStorage.setItem('violingo_last_opened', String(lessonState.no)); } catch(e) {}   /* آخر درس اتفتح — مش التقدم */
    if (!window.__OPEN_NO) startLesson();      /* openLesson() بادئ الدرس خلاص */
    window.__OPEN_NO = 0;
  }
  el.innerHTML = SCREENS[id]();
  /* تمرين الدرس: لف الكتلة وتحديد ارتفاع صريح لتحت الفوتر، مع إعادة حساب عند تغيّر المقاس */
  if (id === 'lesson') {
    try { window.__vioFitEx = function(){
      try {
        var elx = document.getElementById('lesson');
        if (!elx) return;
        var actsx = elx.querySelector('.actions');
        var qx = elx.querySelector('.lessonq');
        if (!actsx || !qx) return;
        var wrapx = elx.querySelector('.vioexwrap');
        if (!wrapx) {
          wrapx = document.createElement('div');
          wrapx.className = 'vioexwrap';
          var nx = qx, g = 0;
          while (nx && nx !== actsx && g++ < 40) { var n2 = nx.nextElementSibling; wrapx.appendChild(nx); nx = n2; }
          if (wrapx.children.length) elx.insertBefore(wrapx, actsx);
        }
        var headx = elx.querySelector('.lessonhead');
        var headH = headx ? Math.round(headx.getBoundingClientRect().bottom - elx.getBoundingClientRect().top) : 0;
        var actsH = actsx.offsetHeight || 0;
        wrapx.style.top = Math.max(0, headH) + 'px';
        wrapx.style.bottom = Math.max(0, actsH) + 'px';
      } catch(e){}
    }; requestAnimationFrame(function(){ requestAnimationFrame(function(){ try { window.__vioFitEx(); } catch(e){} }); }); setTimeout(function(){ try { window.__vioFitEx(); } catch(e){} }, 140); } catch(e){}
  }
  if (id === 'complete') {
    try { tipMark('done'); } catch(e){}
    /* مفيش توست بيفضل على شاشة التمام */
    try {
      clearTimeout(window.__toastT);
      const tEl = document.getElementById('toast');
      if (tEl) { tEl.classList.remove('on'); tEl.textContent = ''; }
    } catch(e){}
  }
  if (id === 'path') {
    try {
      setTimeout(function(){
        try {
          const n = el.querySelector('.pnode.cur') || el.querySelector('.pnode');
          if (n && n.scrollIntoView) n.scrollIntoView({ block: 'center' });
        } catch(e){}
      }, 320);
    } catch(e){}
  }
  if (id === 'lesson') {
    try {
      const st = el.querySelector('[data-lstrip]');
      if (st) { setTimeout(function(){ try { tipMark('lesson'); if (st.parentNode) st.remove(); } catch(e){} }, 3200); }
    } catch(e){}
    try {
      const exL = (typeof currentEx === 'function') ? currentEx() : null;
      /* ممنوع نص الكلمة يظهر قبل الإجابة — لو الصوت مش شغال بنعرض «جرّب تاني» وبعد ٣ محاولات بنعدّي التمرين */
      if (exL && exL.t === 'listen') {
        /* الصوت مش شغال = play() اترفض فعلًا أو الـTTS رمى خطأ. البطء لوحده مش فشل. */
        const skipListen = function(){
          try {
            const ex0 = currentEx();
            const k0 = (ex0 && ex0.ex && ex0.ex.id) ? ex0.ex.id : ('i' + L.i);
            if (!L.firstSeen) L.firstSeen = {};
            if (!L.firstSeen[k0]) { L.firstSeen[k0] = 1; L.firstTry = (L.firstTry || 0) + 1; }
            toast('الصوت مش شغال — اتخطى التمرين، مش هيتحسب غلط');
            L.checked = null; L.pick = null;
            nextExercise();
          } catch(e){}
        };
        if (!('speechSynthesis' in window) && !(window.__AUDIO__ && Object.keys(window.__AUDIO__).length)) {
          setTimeout(skipListen, 600);
        } else {
          AUDIO.ttsStarted = false;
          const tries = 'ttsTries_' + L.i;
          window[tries] = (window[tries] || 0);
          const delay = [8000, 5000, 5000][Math.min(window[tries], 2)];
          setTimeout(function(){
            try {
              if (AUDIO.ttsStarted) return;
              const hard = (AUDIO.ttsError === true) || (!('speechSynthesis' in window) && AUDIO.playRejected === true);
              const rt = document.querySelector('#lesson .ttsretry');
              if (!hard) { if (rt) rt.removeAttribute('hidden'); return; }   /* بطء: منعدّيهوش */
              const k = 'ttsFails_' + L.i;
              window[k] = (window[k] || 0) + 1;
              window[tries] = window[tries] + 1;
              if (window[k] >= 3) { window[k] = 0; skipListen(); return; }
              if (rt) rt.removeAttribute('hidden');
            } catch(e){}
          }, delay);
        }
      }
    } catch(e){}
    try {
      const op = el.querySelector('.opts');
      if (op) { op.style.flex = '0 0 auto'; op.style.overflow = 'visible'; op.style.maxHeight = 'none'; }
    } catch(e){}
  }
  ORDER.forEach(s => {
    const n = document.getElementById(s);
    if (n) n.classList.toggle('active', s === id);
  });
  window.current = id;
  if (id === 'lesson') stopMusic();
  else if (AUDIO.armed) startMusic();
  history.replaceState(null, '', '#' + id);
  if (id === 'loading') startLoading();
  el.scrollTop = 0;
}

function go(id) { render(id); try { var sc = document.querySelector('#app section.active'); if (sc && window.__vioEnter) window.__vioEnter(sc); } catch(e){} }

function next() {
  const SKIP = { ack: 1, reasons: 1, start: 1, words: 1 };
  let i = ORDER.indexOf(window.current || 'splash');
  let n = ORDER[Math.min(i + 1, ORDER.length - 1)];
  let g = 0;
  while (SKIP[n] && g++ < 20) { i = ORDER.indexOf(n); n = ORDER[Math.min(i + 1, ORDER.length - 1)]; }
  go(n);
}

function openSheet(on) {
  const b = document.getElementById('backdrop');
  const sh = document.getElementById('sheet');
  /* ننقل الديالوج لمستوى #app عشان يتثبت على الشاشة مهما كان طول المحتوى */
  if (b && sh && sh.parentElement !== app) { try { app.appendChild(b); app.appendChild(sh); } catch(e){} }
  if (b) b.classList.toggle('show', on);
  if (sh) sh.classList.toggle('show', on);
}

function finishOnboarding(){
  try {
    state.onboarded = true;
    if (state.level === null || state.level === undefined) state.level = 0;
    save();
  } catch(e){}
  try {
    const pr = profileState();
    pr.onboarded = true;
    if (pr.level === null || pr.level === undefined) pr.level = 0;
    if (!pr.goal) pr.goal = 20;
    profileWrite(pr);
  } catch(e){}
  if (window.current === 'loading') go(state.levelPicked ? 'widget' : 'level'); else if (window.current === 'milestones') go('path');
}
function startLoading() {
  const fill = document.getElementById('loadfill');
  const pct = document.getElementById('loadpct');
  if (!fill) return;
  clearTimeout(window.__loadGuard);
  window.__loadGuard = setTimeout(function(){ finishOnboarding(); }, 5000);
  if (location.search.indexOf('still') >= 0) {
    fill.style.width = '91%'; pct.textContent = '91%'; return;
  }
  const steps = document.querySelectorAll('#loadsteps .lstep');
  const STEPS = [
    {p: 34, t: 'نختار كلماتك الأولى…'},
    {p: 68, t: 'نجهّز تمارين النطق والاستماع…'},
    {p: 100, t: 'نجهّز قصتك وهدفك اليومي…'}
  ];
  const txt = document.getElementById('loadtext');
  let i = 0, base = 0;
  const tick = function(){
    if (i >= STEPS.length) {
      clearTimeout(window.__loadGuard);
      setTimeout(function(){ if (window.current === 'loading') { finishOnboarding(); } }, 60);
      return;
    }
    const st = STEPS[i];
    if (txt) txt.textContent = st.t;
    let val = base;
    const iv = setInterval(function(){
      val = Math.min(st.p, val + Math.max(3, Math.round((st.p - base) / 5)));
      fill.style.width = val + '%';
      pct.textContent = val + '%';
      if (val >= st.p) {
        clearInterval(iv);
        if (steps[i]) steps[i].classList.add('done');
        base = st.p; i++;
        setTimeout(tick, 40);
      }
    }, 14);
  };
  tick();
}

document.addEventListener('input', function(ev){
  const el = ev.target;
  if (!el || !el.classList || !el.classList.contains('typein')) return;
  L.typed = el.value;
  L.checked = null;
  const btn = document.querySelector('.screen.active .actions .primary') || document.querySelector('#lesson .actions .primary');
  if (btn) {
    const ok = !!(L.typed && L.typed.trim());
    if (ok) { btn.classList.remove('disabled'); btn.setAttribute('data-lcheck', ''); btn.removeAttribute('disabled'); }
    else { btn.classList.add('disabled'); btn.removeAttribute('data-lcheck'); btn.setAttribute('disabled', ''); }
  }
});
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-need]')) { sfxTap(); toast('اختار حاجة الأول عشان تكمّل'); return; }
  if (t.closest('[data-next]') && !t.closest('[data-lcheck],[data-lnext],[data-check]')) { next(); return; }
  if (t.closest('[data-back]')) {
    if (window.current === 'lesson') { L.plan = []; L.done = true; render('path'); return; }
    if (window.current === 'complete') { L.plan = []; render('path'); return; }
    const i = ORDER.indexOf(window.current);
    if (i > 0) go(ORDER[i - 1]);
    return;
  }
  const lang = t.closest('[data-lang]');
  if (lang) {
    const next = lang.dataset.lang;
    if (next !== courseKey() && progDone() > 0) {
      const okGo = window.confirm('هتبدأ الكورس ده من الأول. تقدّمك في الكورس الحالي (' + progDone() + ' درس) هيتخزن ومش هيتمسح — ترجعله في أي وقت. نكمّل؟');
      if (!okGo) return;
      switchCourse(next); return;
    }
    if (next !== courseKey()) { switchCourse(next); return; }
    state.lang = next; save(); render('loading'); return;
  }
  const beg = t.closest('[data-beginner]');
  if (beg) { state.level = 0; state.levelPicked = 1; save(); render('goal'); return; }
  const lvl = t.closest('[data-level]');
  if (lvl) { state.levelPicked = 1; }
  if (lvl) { state.level = Number(lvl.dataset.level); save(); render('level'); return; }
  const rs = t.closest('[data-reason]');
  if (rs) {
    const id = rs.dataset.reason;
    const i = state.reasons.indexOf(id);
    if (i >= 0) state.reasons.splice(i, 1); else state.reasons.push(id);
    save(); render('reasons'); return;
  }
  const gl = t.closest('[data-goal]');
  if (gl) {
    const raw = Number(gl.dataset.goal) || 20;
    /* الأزرار دقايق — بنحوّلها XP (10 XP لكل 5 دقايق، بحد أدنى 10) */
    const gv = raw <= 5 ? 10 : (raw <= 10 ? 20 : (raw <= 15 ? 30 : 50));
    state.goal = gv; save();
    const pr = profileState(); pr.goal = gv; profileWrite(pr);
    go('widget'); return;
  }
  const st = t.closest('[data-start]');
  if (st) {
    state.start = st.dataset.start;
    state.onboarded = true;
    if (st.dataset.start === 'some') { state.quiz = {i: 0, score: 0, order: null}; state.place = {i: 0, answers: []}; save(); go(placementBank() ? 'placementquiz' : 'quiz'); return; }
    state.level = 0; state.quiz = null; save(); go('path'); return;
  }
  if (t.closest('.capsule')) { speak('coffee', 'en-US'); return; }
  if (t.closest('[data-opt]')) { const o = t.closest('[data-opt]'); sfxTap(); if (L.checked !== null && L.checked !== undefined) return; L.pick = o.dataset.opt; L.checked = null; repaintPick(o, 'opt'); return; }
  if (t.closest('[data-say]')) { const d = t.closest('[data-say]'); sfxTap(); speak(d.dataset.say, 'en-US'); return; }
  if (t.closest('[data-chip]')) { const c = t.closest('[data-chip]'); sfxTap(); L.bank.push(Number(c.dataset.chip)); L.checked = null; render('lesson'); return; }
  if (t.closest('[data-slot]')) { const c = t.closest('[data-slot]'); sfxTap(); L.bank = L.bank.filter(function(k){ return k !== Number(c.dataset.slot); }); L.checked = null; render('lesson'); return; }
  if (t.closest('[data-mtile]')) {
    const b = t.closest('[data-mtile]'), pr = b.dataset.mtile.split(':'), side = pr[0], id = pr[1];
    const ex = currentEx(); sfxTap();
    if (!L.mSel) { L.mSel = { side: side, id: id }; L.mBad = null; }
    else if (L.mSel.side === side) { L.mSel = { side: side, id: id }; L.mBad = null; }
    else if (L.mSel.id === id) {
      if (L.mSolved.indexOf(id) < 0) L.mSolved.push(id);
      L.mSel = null; L.mBad = null; sfxCorrect();
      if (ex && L.mSolved.length >= ex.words.length) {
        L.checked = true; L.xp += 1;
        /* match_pairs كان بيعدّي من غير حساب الدقة/الإتقان */
        try {
          const k = (ex && ex.ex && ex.ex.id) ? ex.ex.id : ('i' + L.i);
          if (!L.firstSeen) L.firstSeen = {};
          if (!L.firstSeen[k]) { L.firstSeen[k] = 1; if (!L.matchBad) L.firstTry = (L.firstTry || 0) + 1; }
          markMastery(ex && ex.ex ? ex.ex.item_id : null, !L.matchBad);
          window.__accLog = window.__accLog || [];
          window.__accLog.push({i: L.i, t: 'match', id: k, ok: !L.matchBad, seen: Object.keys(L.firstSeen).length, try: L.firstTry || 0});
        } catch(e){}
      }
    } else {
      L.mBad = { ar: side === 'ar' ? id : L.mSel.id, en: side === 'en' ? id : L.mSel.id };
      L.matchBad = true;
      L.mSel = null; sfxWrong();
    }
    render('lesson'); return;
  }
  if (t.closest('[data-mic]')) {
    const ex = currentEx(); sfxTap();
    startMic(ex && ex.sent ? ex.sent.en : (ex && ex.word ? ex.word.en : ''));
    return;
  }
  if (t.closest('[data-heard]')) {
    sfxTap();
    const _sx = currentEx();
    /* المايك مش موجود على الجهاز: التمرين مش قابل للتنفيذ، فبيتحسب في المهمة.
       المايك شغال والطالب اختار يعدّي: التمرين بيعدّي من غير عقوبة، ومش بيتحسب. */
    if (_sx && _sx.t === 'speak' && !L.isReplaySession && L.micUnavailable && !L.speakCounted) {
      L.speakCounted = 1;
      try { questBump('speak'); } catch(e){}
      toast('المايك مش متاح على الجهاز ده، والتمرين اتحسب');
    } else if (_sx && _sx.t === 'speak' && !L.isReplaySession) {
      toast('عدّينا التمرين — مش بيتحسب في مهمة الكلام');
    }
    L.said = null; L.micOff = true; L.skipSpeak = true; nextExercise(); return;
  }
  if (t.closest('[data-review-start]')) { sfxTap(); startReview(); return; }
  if (t.closest('[data-review-clear]')) { wrongSave([]); toast('اتمسحت قائمة الأخطاء'); render('review'); return; }
  if (t.closest('[data-review]')) {
    const items = [];
    L.wrong.forEach(function(w){ if (w && w.t !== 'match') items.push(w); });
    if (!items.length) return;
    L.plan = items; L.i = 0; L.xp = 0; L.wrong = []; L.done = false; L.checked = null;
    loadExercise(); render('lesson'); return;
  }
  if (t.closest('[data-story]')) { sfxTap(); storyPick = null; storyGap = null; go('story'); return; }
  const gp = t.closest('[data-gap]');
  if (gp) { sfxTap(); storyGap = gp.dataset.gap; render('story'); return; }
  const so = t.closest('[data-story-opt]');
  if (so) {
    const i = Number(so.dataset.storyOpt); sfxTap();
    if (storyPick === null) {
      storyPick = i;
      if (storyToday().opts[i].ok) {
        sfxCorrect();
        const pr = profileState(), d = dayKey(new Date());
        if (pr.storyDone === d) { toast('خدت مكافأة قصة النهاردة خلاص — قصة جديدة بكره'); }
        else {
          if (pr.lastDay !== d) { pr.lastDay = d; pr.todayXp = 0; }
          pr.todayXp = (pr.todayXp || 0) + 10; pr.xp = (pr.xp || 0) + 10;
          pr.storyDone = d;
          profileWrite(pr);
          toast('+10 XP على القصة');
        }
      }
      else { sfxWrong(); }
    }
    render('story'); return;
  }
  if (t.closest('[data-placement-start]')) { sfxTap(); state.place = { i: 0, answers: [] }; state.start = null; save(); render('placement'); return; }
  if (t.closest('[data-checkpoint]')) { sfxTap(); startCheckpoint(t.closest('[data-checkpoint]').dataset.checkpoint); return; }
  if (t.closest('[data-tipmap]')) { tipMark('map'); sfxTap(); render('path'); return; }
  if (t.closest('[data-tipgo]')) { L.tipDone = true; render('lesson'); return; }
  if (t.closest('[data-lcheck]')) { checkAnswer(); return; }
  if (t.closest('[data-lnext]')) { nextExercise(); return; }
  if (t.closest('[data-refill]')) {
    const p = profileState(), ready = Number(p.heartsReadyAt || 0), now = Date.now();
    if (now >= ready) { heartsSet(5); L.hearts = 5; L.checked = null; render('lesson'); }
    else { const m = Math.max(1, Math.ceil((ready - now) / 60000)); toast('القلوب بترجع بعد ' + m + ' دقيقة'); }
    return;
  }
  if (t.closest('[data-hearts-refill]')) {
    const g = gemsGet();
    if (g < 50) { sfxTap(); toast('محتاج 50 جوهرة — معاك ' + g); return; }
    gemsSet(g - 50);
    heartsSet(5); L.hearts = 5; L.checked = null;
    sfxComplete(); toast('اتملأت القلوب · باقي معاك ' + gemsGet() + ' جوهرة');
    render('lesson');
    return;
  }
  if (t.closest('[data-exit]')) { L.plan = []; L.done = true; go('path'); return; }
  if (t.closest('[data-finish]')) {
    if (L.checkpoint) {
      const uid = L.checkpoint, total = Math.max(1, L.plan.length);
      const acc = Math.min(100, Math.round(((L.firstTry || 0) / total) * 100));
      L.checkpoint = null;
      const firstPass = (acc >= 80) && !cpXpPaid()[uid];   /* مرة واحدة لكل وحدة، مهما اتمسح سجل النتايج */
      if (acc >= 80) cpMark(uid, acc);
      if (firstPass) { cpXpMark(uid);
        try {
          const p = profileState();
          p.todayXp = (p.todayXp || 0) + 10; p.xp = (p.xp || 0) + 10;   /* ١٠ XP مرة واحدة لكل وحدة */
          profileWrite(p);
        } catch(e){}
      }
      toast(acc >= 80 ? ('عدّيت اختبار الوحدة — ' + acc + '٪') : ('محتاج تراجع — ' + acc + '٪، ذاكر الوحدة وجرّب تاني'));
      L.plan = []; L.done = true; go('path'); return;
    }
    if (L.reviewSession) { L.reviewSession = false; L.plan = []; L.done = true; go('path'); return; }
    if (L.done) { try { finishLesson(); } catch(e){} } L.plan = []; L.done = true; go('path'); return;
  }
  const tile = t.closest('[data-tile]');
  if (tile) { sfxTap(); lessonState.pick = tile.dataset.tile; lessonState.checked = null; repaintPick(tile, 'tile'); return; }
  if (t.closest('[data-check]')) {
    lessonState.checked = lessonState.pick === 'coffee';
    render('lesson');
    if (lessonState.checked) {
      AUDIO.streak += 1;
      if (AUDIO.streak >= 2) sfxCombo(AUDIO.streak); else sfxCorrect();
    } else {
      AUDIO.streak = 0;
      sfxWrong();
    }
    return;
  }
  if (t.closest('[data-retry]')) {
    if (lessonState.checked === true) sfxComplete();
    lessonState.pick = null; lessonState.checked = null; render('lesson'); return;
  }
  if (t.closest('[data-sheet]')) { openSheet(true); return; }
  if (t.closest('[data-add]')) { tryInstall(); return; }
  if (t.closest('[data-cancel]') || t.id === 'backdrop') { openSheet(false); return; }
  if (t.closest('[data-groups]')) { go('groups'); return; }
  if (t.closest('[data-group]')) { go('courses'); return; }
});

window.addEventListener('DOMContentLoaded', () => {
  ORDER.forEach(id => {
    const s = document.createElement('section');
    s.className = 'screen';
    s.id = id;
    app.appendChild(s);
  });
  const h = location.hash.replace('#', '');
  const qs = new URLSearchParams(location.search);
  if (qs.get('pick')) lessonState.pick = qs.get('pick');
  if (qs.get('check')) lessonState.checked = qs.get('check') === 'right';
  if (qs.get('nohearts')) { window.NOHEARTS = true; }
  if (qs.get('start')) { lessonState.no = lessonState.no || 1; }
  if (qs.get('done')) { lessonState.no = lessonState.no || 1; startLesson(); L.xp = 80; L.hearts = 4; if (qs.get('miss')) L.wrong = L.plan.slice(0, 2); render('complete'); }
  else if (qs.get('deep') && ORDER.indexOf(h) >= 0) render(h);
  else if (profileRaw().onboarded || (profileRaw().lang && profileRaw().goal) || progDone() > 0 || (profileRaw().lessons || 0) > 0) render('path');
  else if (qs.get('start')) render('lesson');
  else if (profileRaw().onboarded || (profileRaw().lang && profileRaw().goal)) render('path');
  else render('splash');
  try { streakState(); } catch(e){}
  armAudio();
  if (qs.get('sheet')) openSheet(true);
  if (qs.get('typed')) {
    L.typed = qs.get('typed');
    const inp = document.querySelector('.typein');
    if (inp) { inp.value = L.typed; inp.dispatchEvent(new Event('input', { bubbles: true })); }
  }
});

window.addEventListener('resize', function(){ try { if (window.__vioFitEx) window.__vioFitEx(); } catch(e){} });
window.addEventListener('orientationchange', function(){ try { setTimeout(function(){ if (window.__vioFitEx) window.__vioFitEx(); }, 250); } catch(e){} });
try { if (window.visualViewport) window.visualViewport.addEventListener('resize', function(){ try { if (window.__vioFitEx) window.__vioFitEx(); } catch(e){} }); } catch(e){}

window.addEventListener('hashchange', function(){
  var h = location.hash.replace('#', '');
  if (h && ORDER.indexOf(h) >= 0 && h !== window.current) render(h);
});

const FEATURES = [
  {icon:'chat', title:'تحدث بثقة', sub:'تدريبات تحدث واستماع يسيرة وسلسة'},
  {icon:'abc', title:'ابنِ قاعدة كلماتك', sub:'كلمات شائعة وعبارات عملية'},
  {icon:'clock', title:'اجعل من تعلمك عادة', sub:'تذكيرات ذكية، تحديات ممتعة، وأكثر'}
];

const FEATURE_ICONS = {
  chat: '<svg viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="14" rx="4" fill="#6BB8F0"/><path d="M8 18l-2 3 5-3z" fill="#6BB8F0"/><circle cx="8" cy="11" r="1.6" fill="#fff"/><circle cx="12" cy="11" r="1.6" fill="#fff"/><circle cx="16" cy="11" r="1.6" fill="#fff"/></svg>',
  abc: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="18" rx="4" fill="#F2C31D"/><text x="12" y="16" font-size="9" font-weight="700" text-anchor="middle" fill="#7A4519" font-family="sans-serif">Aa</text></svg>',
  clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="#F08AB4"/><path d="M12 7v5l3 2" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>'
};

const PICS = {
  milk: '<svg viewBox="0 0 100 100"><path d="M34 26l8-10h16l8 10v52a6 6 0 01-6 6H40a6 6 0 01-6-6z" fill="#F4F1EA"/><path d="M34 26h32l-4-10H38z" fill="#DCD6C8"/><rect x="40" y="42" width="20" height="22" rx="3" fill="#6BB8F0"/><path d="M42 44l6 6-4 6" stroke="#fff" stroke-width="2" fill="none"/></svg>',
  tea: '<svg viewBox="0 0 100 100"><path d="M30 34h36v28a16 16 0 01-16 16h-4a16 16 0 01-16-16z" fill="#E9E3D6"/><path d="M66 40h6a7 7 0 010 14h-6" fill="none" stroke="#E9E3D6" stroke-width="6"/><path d="M30 40h36v10a18 18 0 01-36 0z" fill="#B9793E"/><path d="M30 74h36v6H30z" fill="#E9E3D6"/></svg>',
  sugar: '<svg viewBox="0 0 100 100"><path d="M32 30h36l6 46a6 6 0 01-6 6H32a6 6 0 01-6-6z" fill="#F4F1EA"/><path d="M32 30h36l2 14H30z" fill="#DCD6C8"/><rect x="38" y="50" width="24" height="16" rx="3" fill="#F2C31D"/></svg>',
  water: '<svg viewBox="0 0 100 100"><path d="M50 12c14 20 22 30 22 42a22 22 0 11-44 0c0-12 8-22 22-42z" fill="#6BB8F0"/><path d="M42 56c0 8 4 12 9 14" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7"/></svg>',
  bread: '<svg viewBox="0 0 100 100"><path d="M18 52c0-16 14-26 32-26s32 10 32 26v18a6 6 0 01-6 6H24a6 6 0 01-6-6z" fill="#D9A05B"/><path d="M28 40c4-6 12-9 22-9s18 3 22 9" stroke="#B87E3C" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M34 58h32" stroke="#B87E3C" stroke-width="4" stroke-linecap="round" opacity=".6"/></svg>',
  apple: '<svg viewBox="0 0 100 100"><path d="M50 30c-12-8-30-4-30 18 0 20 14 38 22 38 4 0 6-2 8-2s4 2 8 2c8 0 22-18 22-38 0-22-18-26-30-18z" fill="#E2453F"/><path d="M50 30c0-8 4-14 12-16" stroke="#5E3010" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M56 16c6-4 12-2 14 2-6 4-12 4-14-2z" fill="#A855F7"/></svg>',
  book: '<svg viewBox="0 0 100 100"><path d="M18 22h26a8 8 0 018 8v54a8 8 0 00-8-8H18z" fill="#F2C31D"/><path d="M82 22H56a8 8 0 00-8 8v54a8 8 0 018-8h26z" fill="#E0AF12"/><path d="M50 30v54" stroke="#B8890A" stroke-width="3"/></svg>',
  coffee: '<svg viewBox="0 0 100 100"><path d="M28 40h44l-5 34a8 8 0 01-8 7H41a8 8 0 01-8-7z" fill="#8B4A17"/><path d="M70 44h6a8 8 0 010 16h-6" fill="none" stroke="#8B4A17" stroke-width="6"/><path d="M32 40h36l-2 12H34z" fill="#5E3010"/><path d="M22 84h56" stroke="#8B4A17" stroke-width="6" stroke-linecap="round"/></svg>'
};
/* إيموجي ثابت لكل كلمة ملموسة — نفس الكلمة دايمًا نفس الصورة */
Object.assign(PICS, {
  "mother": '👩',
  "father": '👨',
  "brother": '👦',
  "sister": '👧',
  "family": '👨‍👩‍👧',
  "orange": '🍊',
  "house": '🏠',
  "room": '🚪',
  "kitchen": '🍳',
  "window": '🪟',
  "table": '🪑',
  "bed": '🛏️',
  "water": '💧',
  "bread": '🍞',
  "milk": '🥛',
  "tea": '🍵',
  "coffee": '☕',
  "rice": '🍚',
  "egg": '🥚',
  "cheese": '🧀',
  "apple": '🍎',
  "plate": '🍽️',
  "cup": '🥤',
  "spoon": '🥄',
  "fork": '🍴',
  "knife": '🔪',
  "salt": '🧂',
  "sugar": '🍬',
  "salad": '🥗',
  "soup": '🍲',
  "teacher": '👩‍🏫',
  "student": '🧑‍🎓',
  "doctor": '👨‍⚕️',
  "school": '🏫',
  "book": '📖',
  "pen": '🖊️',
  "computer": '💻',
  "shop": '🏪',
  "money": '💰',
  "shirt": '👕',
  "trousers": '👖',
  "dress": '👗',
  "bag": '👜',
  "chicken": '🍗',
  "meat": '🍖',
  "fish": '🐟',
  "juice": '🧃',
  "bank": '🏦',
  "car": '🚗',
  "bus": '🚌',
  "train": '🚆',
  "taxi": '🚕',
  "plane": '✈️',
  "ticket": '🎫',
  "station": '🚉',
  "airport": '🛫',
  "street": '🛣️',
  "hotel": '🏨',
  "country": '🗺️',
  "key": '🔑',
  "floor": '🪵',
  "towel": '🧻',
  "soap": '🧼',
  "lunch": '🍱'
});


const LESSON_OPTS = [
  {id:'milk', ar:'حليب'},
  {id:'tea', ar:'شاي'},
  {id:'sugar', ar:'سكر'},
  {id:'coffee', ar:'قهوة'}
];

const lessonState = {step:0, pick:null, checked:null,
  no: (function(){ try { return Number(localStorage.getItem('violingo_last_opened') || localStorage.getItem('violingo_lesson') || 0) || 0; } catch(e) { return 0; } })()};
const VIOS = [
  {n:'vio1', src:'img-vio1.webp'},
  {n:'vio2', src:'img-vio2.webp'},
  {n:'vio3', src:'img-vio3.webp'},
  {n:'vio4', src:'img-vio4.webp'}
];
const VIO_PIN = new URLSearchParams(location.search).get('vio');
/* ===== حيوانات المدرّس: حيوان لكل درس من شيت علي ===== */
const ANIMALS = [
  {n:'owl',      src:'img-animal-owl.webp'},
  {n:'fox',      src:'img-animal-fox.webp'},
  {n:'cat',      src:'img-animal-cat.webp'},
  {n:'panda',    src:'img-animal-panda.webp'},
  {n:'bear',     src:'img-animal-bear.webp'},
  {n:'penguin',  src:'img-animal-penguin.webp'},
  {n:'rabbit',   src:'img-animal-rabbit.webp'},
  {n:'deer',     src:'img-animal-deer.webp'},
  {n:'elephant', src:'img-animal-elephant.webp'},
  {n:'cow',      src:'img-animal-cow.webp'}
];
function tutorNow(){
  /* الماسكوت الرسمي الوحيد: فيو (البومة) — علي وافق عليها بنفسه */
  const pin = new URLSearchParams(location.search).get('animal');
  if (pin === 'sheet') return ANIMALS[Math.abs(Number(lessonState.no) || 0) % ANIMALS.length];
  return {n: 'vio', src: 'img-vio2.webp'};
}
if (DEV_MODE && new URLSearchParams(location.search).get('seedxp')) {
  const n = Number(new URLSearchParams(location.search).get('seedxp'));
  const d = new Date();
  try { localStorage.setItem('violingo.profile', JSON.stringify({ state: { streak: 3, lastDay: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(), todayXp: n, xp: 120, goal: 20 } })); } catch (e) {}
}
function vioNow() {
  if (VIO_PIN !== null) return VIOS[Math.abs(Number(VIO_PIN) || 0) % VIOS.length];
  return VIOS[lessonState.no % VIOS.length];
}

const SPK = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M4 9h4l5-4v14l-5-4H4z" fill="#A855F7"/><path d="M16 8a5 5 0 010 8" stroke="#A855F7" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';
const STAR = '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 2l2.6 6.3L21 9l-5 4.4L17.4 21 12 17.4 6.6 21 8 13.4 3 9l6.4-.7z" fill="#fff"/></svg>';

Object.assign(SCREENS, {
  milestones: () => `
    ${coachHead(76, 'ده اللي تقدر تعمله في 3 شهور')}
    <div class="list">
      ${FEATURES.map(f => `<div class="feature">
        <span class="ficon">${FEATURE_ICONS[f.icon]}</span>
        <div class="ftxt"><b>${f.title}</b><span>${f.sub}</span></div>
      </div>`).join('')}
    </div>
    ${footer(true)}`,

  placement: () => `
    ${coachHead(80, 'تعالى نلاقي نقطة البداية المناسبة ليك!')}
    <div class="list">
      <button class="big-opt${state.start === 'new' ? ' sel' : ''}" data-start="new">
        <span class="oicon">${PICS.coffee}</span>
        <span class="otxt"><b>تعلم الإنجليزية لأول مرة</b><span>ابدأ من الصفر</span></span>
        <span class="badge">المقترح</span>
      </button>
      <button class="big-opt${state.start === 'some' ? ' sel' : ''}" data-start="some">
        <span class="oicon">${PICS.tea}</span>
        <span class="otxt"><b>تعرف بالفعل بعض الإنجليزية؟</b><span>لنعثر على نقطة البدء المناسبة لك!</span></span>
      </button>
    </div>
    ${footer(!!state.start)}`,

  gauge: () => {
    const lv = state.level == null ? 0 : state.level;
    const LABELS = ['مبتدئ', 'أساسي', 'متوسط', 'متقدم'];
    const NAMES = ['لسه بادئ في الإنجليزي', 'أعرف بعض الكلمات الشائعة', 'أقدر أعمل محادثات بسيطة', 'أقدر أتكلم في مواضيع متعددة'];
    const pos = 8 + lv * 28;
    return `<div class="topline">
      <button class="skip" data-back>${ICONS.arrow}</button>
      <div class="progress"><i style="width:12%"></i></div>
    </div>
    <div class="gaugewrap">
      <div class="gaugetext">${NAMES[lv]} — هتبدأ من المستوى ${lv + 1}</div>
      <div class="gauge">
        <svg viewBox="0 0 270 152">
          <path d="M20 130A115 115 0 01250 130" fill="none" stroke="#2A2533" stroke-width="20" stroke-linecap="round"/>
          <path d="M250 130A115 115 0 0020 130" fill="none" stroke="#A855F7" stroke-width="20" stroke-linecap="round" stroke-dasharray="3 999"/>
          <circle cx="${20 + pos * 2.3}" cy="${130 - pos * 1.4}" r="9" fill="#A855F7"/>
        </svg>
        <div class="gaugecenter"><span class="gnum">${lv + 1}</span><span class="gflag">${FLAGS.us}</span></div>
        <span class="glabel gright">مبتدئ</span>
        <span class="glabel gleft">متقدم</span>
      </div>
      <div class="gaugelevel">مستواك: <b>${LABELS[lv]}</b>${(CUR && CUR.units && CUR.units[Math.min(CUR.units.length - 1, Math.max(0, lv - 1))]) ? ' · هتبدأ من «' + CUR.units[Math.min(CUR.units.length - 1, Math.max(0, lv - 1))].title + '»' : ''}</div>
    </div>
    ${footer(true)}`;
  },

  lesson: () => `
    <div class="lessonhead">
      <div class="progress"><i style="width:${8 + lessonState.step * 12}%"></i></div>
      <button class="skip close" data-back>${ICONS.close}</button>
    </div>
    <div class="lessonnew"><span class="star">${STAR}</span>كلمة جديدة</div>
    <h1 class="lessonq">اختار الصورة الصح</h1>
    <div class="wordrow has-tutor">
      <img class="tutor" src="${vioNow().src}" alt="">
      <div class="hint">دي كلمة جديدة. دوس عليها تعرف معناها.</div>
      <div class="capsule"><span class="spk">${SPK}</span><span class="word" dir="ltr">coffee</span></div>
    </div>
    <div class="tiles">
      ${LESSON_OPTS.map(o => `<button class="tile${lessonState.pick === o.id ? ' sel' : ''}" data-tile="${o.id}">
        <span class="pic">${PICS[o.id]}</span><span class="tname">${o.ar}</span></button>`).join('')}
    </div>
    ${lessonState.checked === null
      ? `<div class="actions">
           <button class="primary${lessonState.pick ? '' : ' disabled'}" ${lessonState.pick ? 'data-check' : 'disabled'}>تحقق</button>
         </div>`
      : `<div class="feedback ${lessonState.checked ? 'good' : 'bad'}">
           <div class="fbmsg">${lessonState.checked ? 'صح!' : 'الإجابة الصحيحة: قهوة'}</div>
           <button class="fbnext" data-retry>${lessonState.checked ? 'متابعة' : 'حاول مرة أخرى'}</button>
         </div>`}`
});


/* ===== محرك الدروس: أنواع التمارين ===== */
const WORDS = [
  {id:'coffee', en:'coffee', ar:'قهوة'},
  {id:'tea',    en:'tea',    ar:'شاي'},
  {id:'milk',   en:'milk',   ar:'حليب'},
  {id:'sugar',  en:'sugar',  ar:'سكر'},
  {id:'water',  en:'water',  ar:'ماء'},
  {id:'bread',  en:'bread',  ar:'خبز'},
  {id:'apple',  en:'apple',  ar:'تفاحة'},
  {id:'book',   en:'book',   ar:'كتاب'}
];
const SENTENCES = [
  {ar:'أنا أشرب القهوة.', en:'I drink coffee'},
  {ar:'هذا كتاب جديد.',  en:'This is a new book'},
  {ar:'أريد ماء من فضلك.', en:'I want water please'},
  {ar:'التفاحة حمراء.',   en:'The apple is red'}
];
const EXTRA_WORDS = ['want','please','red','new','this','is'];

function shuffle(a, seed) {
  const r = a.slice();
  let x = (seed || 1) * 2654435761 % 2147483647;
  const rnd = () => { x = (x * 16807) % 2147483647; return x / 2147483647; };
  for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = r[i]; r[i] = r[j]; r[j] = t; }
  return r;
}

const TYPE_PIN = (function(){
  if (!DEV_MODE) return null;
  const v = new URLSearchParams(location.search).get('type');
  const alias = {listening:'listen', listen_choice:'listen', image:'img', img:'img', pic:'img',
                 translation:'word', meaning_choice:'word', writing:'write', type_answer:'write',
                 bank:'bank', word_bank:'bank', match:'match', match_pairs:'match',
                 fill:'fill', fill_blank:'fill', speak:'speak'};
  return v ? (alias[v] || v) : null;
})();
const LESSON_PIN = (function(){
  const v = new URLSearchParams(location.search).get('lesson');
  if (v === null || v === '') return null;
  const n = Number(v);
  return isFinite(n) && n > 0 ? Math.floor(n) : null;
})();
const XP_PIN = DEV_MODE ? Number(new URLSearchParams(location.search).get('xp') || 0) : 0;
const MISS_PIN = DEV_MODE ? new URLSearchParams(location.search).get('miss') : null;
const SEED_PIN = DEV_MODE ? new URLSearchParams(location.search).get('seedxp') : null;

function blankWordOf(sent) {
  const toks = sent.en.split(' ');
  for (let i = 0; i < toks.length; i++) {
    const pool = (typeof activeWords === 'function') ? activeWords(lessonState && lessonState.no) : WORDS;
    const hit = pool.filter(function(x){ return x.en === toks[i]; })[0];
    if (hit) return hit;
  }
  const pool2 = (typeof activeWords === 'function') ? activeWords(lessonState && lessonState.no) : WORDS;
  return pool2[0];
}

function buildPlan(seed) {
  const w = shuffle(activeWords(lessonState.no), seed);
  const s = shuffle(activeSentences(lessonState.no), seed + 7);
  const f1 = blankWordOf(s[0]), f2 = blankWordOf(s[1]);
  const plan = [
    {t:'img',    word:w[0]},
    {t:'word',   word:w[1]},
    {t:'listen', word:w[2]},
    {t:'fill',   word:f1, sent:s[0]},
    {t:'bank',   word:w[4], sent:s[2]},
    {t:'write',  sent:s[4] || s[2]},
    {t:'match',  words:w.slice(0, 5)},
    {t:'img',    word:w[5]},
    {t:'speak',  word:w[3], sent:s[3]},
    {t:'word',   word:w[6]},
    {t:'fill',   word:f2, sent:s[1]}
  ];
  return TYPE_PIN ? plan.filter(function(e){ return e.t === TYPE_PIN; }) : plan;
}

const L = { plan: [], i: 0, pick: null, checked: null, hearts: 5, xp: 0, bank: [], pool: [], wrong: [], done: false, mSel: null, mSolved: [], mBad: null, said: null, typed: '' };

const AR_DIGITS = {'٠':'0','١':'1','٢':'2','٣':'3','٤':'4','٥':'5','٦':'6','٧':'7','٨':'8','٩':'9','۰':'0','۱':'1','۲':'2','۳':'3','۴':'4','۵':'5','۶':'6','۷':'7','۸':'8','۹':'9'};
function hasArabic(v){ return /[\u0600-\u06FF]/.test(String(v || '')); }
function normTyped(v) {
  const s = String(v || '')
    .replace(/[\u2018\u2019\u02BC\u2032]/g, "'")
    .replace(/[٠-٩۰-۹]/g, function(d){ return AR_DIGITS[d] || d; });
  const canon = (window.CT && typeof window.CT.canonicalEnglish === 'function') ? window.CT.canonicalEnglish : null;
  if (canon) return canon(s);
  return s.toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
}

let LESSON_T0 = 0;
function lessonMinutes(){
  const sec = Math.max(30, Math.round((Date.now() - (LESSON_T0 || Date.now())) / 1000));
  return Math.max(1, Math.round(sec / 60));
}
function heartsLeft(){
  const p = profileState();
  let h = (p.hearts == null ? 5 : Number(p.hearts));
  const ready = Number(p.heartsReadyAt || 0);
  if (h <= 0 && ready && Date.now() >= ready) { h = 5; p.hearts = 5; p.heartsReadyAt = 0; profileWrite(p); }
  return Math.max(0, Math.min(5, h));
}
function heartsSet(n){
  const p = profileState();
  p.hearts = Math.max(0, Math.min(5, n));
  if (p.hearts === 0 && !p.heartsReadyAt) p.heartsReadyAt = Date.now() + 20 * 60000;
  if (p.hearts === 5) p.heartsReadyAt = 0;
  profileWrite(p);
}
function startLesson() {
  LESSON_T0 = Date.now();
  L.plan = (typeof contentPlan === 'function' && contentPlan(lessonState.no)) || buildPlan(lessonState.no + 3);
  L.i = 0; L.pick = null; L.checked = null; L.hearts = window.NOHEARTS ? 0 : heartsLeft();
  L.checkpoint = null;   /* درس عادي: نصفّر علم اختبار الوحدة (كان بيفضل شغال لو خرجت من الاختبار) */
  L.rewarded = false; L.reviewSession = false; L.xp = 0; L.wrong = []; L.done = false; L.mSel = null; L.mSolved = []; L.mBad = null; L.said = null; L.heard = null; L.micOff = false; L.micMsg = null; L.completed = 0;
  L.tipDone = false;   /* كارت القاعدة بيظهر في أول كل درس، مش مرة واحدة في العمر */
  if (XP_PIN) L.xp = XP_PIN;
  if (MISS_PIN && L.plan.length) L.wrong = L.plan.slice(0, 2);
  loadExercise();
}

function loadExercise() {
  try { stopMic(); } catch(e){}
  /* لو الكلمة دي اتغلطت قبل كده مرتين، نعيدها بنوع مختلف */
  try {
    const cur = L.plan[L.i];
    const iid = cur && cur.ex ? cur.ex.item_id : null;
    if (iid && !cur.variant) {
      const m = masteryAll()[iid] || {};
      if (Number(m.bad || 0) >= 2 && Number(m.ok || 0) < Number(m.bad || 0)) {
        const v = variantOf(iid, cur.t);
        if (v) { v.variant = true; L.plan[L.i] = v; L.repeatSoon = true; }
      }
    }
  } catch(e){}
  const ex = L.plan[L.i];
  L.pick = null; L.checked = null; L.bank = []; L.mSel = null; L.mSolved = []; L.mBad = null; L.said = null; L.typed = ''; L.speakCounted = 0;
  /* من غير SpeechRecognition مفيش نطق ممكن — يبقى ده قيد جهاز، مش تخطي */
  L.micUnavailable = !(window.SpeechRecognition || window.webkitSpeechRecognition);
  /* جلسة إعادة درس خلص: مفيش مهام ولا نقاط بتتحرك */
  L.isReplaySession = (lessonState.no || 1) < progDone() + 1;
  L.repeatSoon = false; L.hardHit = false;
  L.answerId = (ex && ex.ex && ex.ex.answer_option_id) ? ex.ex.answer_option_id : (ex && ex.word ? ex.word.id : null);
  if (ex && ex.t === 'match') L.matchBad = false;
  if (!L.firstSeen) L.firstSeen = {};
  if (!L.firstTry) L.firstTry = 0;
  if (ex && ex.t === 'write') { setTimeout(function(){ speak(ex.sent.en, 'en-US'); }, 260); }
  if (ex && ex.t === 'listen') { setTimeout(function(){ speak(ex.word.en, 'en-US'); }, 320); }
  if (ex && ex.t === 'bank') {
    if (ex.tokens && ex.tokens.length) {
      L.pool = ex.tokens.map(function(t){ return {id: t.id, text: t.text}; });
    } else {
      const words = ex.sent.en.split(' ');
      const need = Math.max(0, 6 - words.length);
      const extra = EXTRA_WORDS.filter(function(x){ return words.indexOf(x) < 0; });
      L.pool = shuffle(words.concat(shuffle(extra, L.i + 5).slice(0, Math.min(need, 3))), L.i + 11);
    }
  } else { L.pool = []; }
}

function currentEx() { return L.plan[L.i]; }

function isRight() {
  const ex = currentEx(); if (!ex) return false;
  /* النطق بيتقاس من المايك مش من اختيار، فلازم يتقرر قبل فحص بنك المحتوى */
  if (ex.t === 'speak') return L.said === true;
  if (ex.ex && window.CT && CT.checkAnswer) {
    try {
      let resp = null;
      if (ex.t === 'bank') {
        /* بنك الكلمات بيتقارن بالنص مش بالمعرّف — عشان لو نفس الكلمة متكررة في الجملة أي ترتيب صحيح يتقبل */
        const built = L.bank.map(function(k){ return (L.pool[k] && L.pool[k].text) || L.pool[k] || ''; }).join(' ');
        if (normTyped(built) === normTyped(ex.sent.en)) return true;
        resp = {tokenIds: L.bank.map(function(k){ return (L.pool[k] || {}).id; }).filter(Boolean)};
      }
      else if (ex.t === 'write') resp = {text: L.typed};
      else if (ex.t === 'match') resp = {matches: (ex.words || []).map(function(w){ return [w.id, w.id]; })};
      else resp = {optionId: L.pick};
      return !!CT.checkAnswer(ex.ex, resp).correct;
    } catch(e) {}
  }
  if (ex.t === 'match') return L.mSolved.length >= ex.words.length;
  if (ex.t === 'speak') return L.said === true;
  if (ex.t === 'bank' && !(ex.ex)) return L.bank.map(function(k){ return (L.pool[k] && L.pool[k].text) || L.pool[k]; }).join(' ') === ex.sent.en;
  if (ex.t === 'write') return normTyped(L.typed) === normTyped(ex.sent.en);
  return L.pick === ex.word.id;
}

function answerLabel() {
  const ex = currentEx(); if (!ex) return '';
  if (ex.ex && ex.ex.options && ex.ex.answer_option_id) {
    const ok = ex.ex.options.filter(function(o){ return o.id === ex.ex.answer_option_id; })[0];
    if (ok) return ok.text;
  }
  if (ex.t === 'match') return 'كل الأزواج';
  if (ex.t === 'speak') return ex.sent ? ex.sent.en : ex.word.en;
  if (ex.t === 'write') return ex.sent.en;
  return ex.t === 'bank' ? ex.sent.en : ex.word.en;
}

function canCheck() {
  const ex = currentEx(); if (!ex) return false;
  if (ex.t === 'match') return L.mSolved.length >= ex.words.length;
  if (ex.t === 'speak') return L.said !== null;
  if (ex.t === 'bank') return L.bank.length > 0;
  if (ex.t === 'write') return !!(L.typed && L.typed.trim());
  return !!L.pick;
}

function checkAnswer() {
  if (!canCheck()) return;
  if (L.checked === true || L.checked === false) return;   /* حارس: مينفعش نفس الخطوة تتحسب مرتين */
  if (currentEx() && currentEx().t === 'write') {
    const raw = String(L.typed || '');
    if (hasArabic(raw)) { toast('اكتب بالإنجليزي — حوّل الكيبورد من زرار 🌐'); return; }
    if (!normTyped(raw)) { toast('اكتب الكلمة الأول'); return; }
  }
  L.checked = isRight();
  (function(){
    const ex = currentEx();
    const k = (ex && ex.ex && ex.ex.id) ? ex.ex.id : ('i' + L.i);
    if (!L.firstSeen) L.firstSeen = {};
    if (!L.firstSeen[k]) { L.firstSeen[k] = 1; if (L.checked) L.firstTry = (L.firstTry || 0) + 1; }
    try {
      window.__accLog = window.__accLog || [];
      window.__accLog.push({i: L.i, t: (ex && ex.t) || '?', id: k, ok: !!L.checked, seen: Object.keys(L.firstSeen || {}).length, try: L.firstTry || 0});
    } catch(e){}
    try {
      if (!L.mmarked) L.mmarked = {};
      if (!L.mmarked[k]) { L.mmarked[k] = 1; markMastery(ex && ex.ex ? ex.ex.item_id : null, !!L.checked); }
    } catch(e){}
  })();
  if (L.checked && currentEx() && currentEx().variant) { try { toast('رجعت زي الفل ✅'); } catch(e){} }
  if (L.checked) { L.xp += 1; AUDIO.streak += 1; if (AUDIO.streak >= 2) sfxCombo(AUDIO.streak); else sfxCorrect();
    const _ex = currentEx(); if (_ex && _ex.t === 'speak' && !L.isReplaySession && !L.speakCounted) { L.speakCounted = 1; questBump('speak'); } }
  else {
    if (!L.checkpoint) { L.hearts = Math.max(0, L.hearts - 1); heartsSet(L.hearts); }   /* checkpoint مبيخصمش قلوب */
    AUDIO.streak = 0; sfxWrong();
    if (L.hearts === 0) { heartsSet(0); }
    const ex0 = currentEx();
    L.wrong.push(ex0);
    try {
      const iid = ex0 && ex0.ex ? ex0.ex.item_id : null;
      const m = iid ? (masteryAll()[iid] || {}) : {};
      const badN = Number(m.bad || 0);
      if (iid && badN >= 3) { hardAdd(iid); L.hardHit = true; }
      else if (ex0 && L.plan.filter(function(e){ return e === ex0; }).length < 2) {
        L.plan.push(ex0);   /* الكلمة ترجع في آخر الدرس (نفس النوع أول مرة) */
      }
    } catch(e){}
  }
  render('lesson');
  /* ورّي الخيار الصح لو الخيارات بتسكرول */
  try {
    const sc = document.querySelector('.screen.active .opts');
    const bar = document.querySelector('.screen.active .feedback');
    const opts = document.querySelectorAll('.screen.active .opts [data-opt]');
    if (sc && bar && opts.length) {
      const barTop = bar.getBoundingClientRect().top;
      const last = opts[opts.length - 1].getBoundingClientRect();
      const over = last.bottom - (barTop - 12);
      if (over > 0) sc.scrollTop += over;
    }
  } catch(e){}
}

function nextExercise() {
  if (L.checked === false) {   /* «حاول مرة أخرى» تعيد نفس السؤال */
    if (L.checked === true) { L.completed = (L.completed || 0) + 1; }
  L.checked = null; L.pick = null; L.bank = []; L.typed = ''; L.said = null; L.mSel = null; L.mSolved = []; L.mBad = null;
    loadExercise(); render('lesson'); return;
  }
  if (L.checked === true) sfxComplete();
  L.checked = null; L.pick = null; L.bank = [];
  if (L.i + 1 >= L.plan.length) {
    L.done = true;
    if (REVIEW_MODE) {
      const doneIds = L.plan.map(function(e){ return e && e.ex ? e.ex.id : null; }).filter(Boolean);
      const rest = wrongStore().filter(function(w){ return doneIds.indexOf(w.exId) < 0; });
      wrongSave(rest); REVIEW_MODE = false;
      render('complete'); return;
    }
    if (!L.checkpoint) { try { finishLesson(); } catch(e){} }   /* اختبار الوحدة مش درس: مفيش XP درس ولا جواهر ولا ستريك */
    render('complete'); return;
  }
  L.i += 1; loadExercise(); render('lesson');
}

function optionList(ex, n) {
  if (ex && ex.opts && ex.opts.length) return ex.opts;
  const inSent = ex.sent ? ex.sent.en.split(' ') : [];
  const others = shuffle(WORDS.filter(function(w){
    return w.id !== ex.word.id && inSent.indexOf(w.en) < 0;
  }), L.i + 2).slice(0, n - 1);
  return shuffle([ex.word].concat(others), L.i + 4);
}

function renderOptions(ex, mode) {
  let opts = optionList(ex, 4);
  if (mode === 'pic' && opts.filter(function(o){ return PICS[o.id]; }).length < 2) { mode = 'txt'; }
  if (mode === 'pic') opts = opts.filter(function(o){ return PICS[o.id]; });
  return opts.map(function(o){
    let sel;
    if (L.checked === null || L.checked === undefined) sel = (L.pick === o.id ? ' sel' : '');
    else if (L.answerId && o.id === L.answerId) sel = ' correct';
    else if (L.pick === o.id) sel = ' wrong';
    else sel = ' dim';
    if (mode === 'pic') {
      if (!PICS[o.id] || !(o.ar || o.text)) return '';
      return '<button class="tile' + sel + '" data-opt="' + o.id + '"><span class="pic">' + PICS[o.id] + '</span><span class="tname">' + (o.ar || o.text) + '</span></button>';
    }
    if (o.text) return '<button class="opt' + sel + '" data-opt="' + o.id + '"><span class="optword" dir="' + (o.lang === 'en' ? 'ltr' : 'rtl') + '">' + o.text + '</span></button>';
    return '<button class="opt' + sel + '" data-opt="' + o.id + '"><span class="optword" dir="ltr">' + o.en + '</span></button>';
  }).join('');
}

/* تحديث البلاطة المختارة في مكانها — من غير إعادة رسم الشاشة كلها
   عشان الضغطات السريعة ورا بعضها متضيعش */
function repaintPick(el, kind) {
  if (!el) return;
  const wrap = el.parentElement;
  if (wrap) {
    Array.from(wrap.querySelectorAll('[data-opt],[data-tile]')).forEach(function(x){
      x.classList.toggle('sel', x === el);
    });
  }
  const scr = (el && el.closest) ? el.closest('.screen') : null;
  const acts = (scr && scr.querySelector('.actions')) || document.querySelector('#lesson .actions') || document.querySelector('.screen.active .actions');
  const b = acts ? acts.querySelector('button.primary') : null;
  if (!b) return;
  b.classList.remove('disabled');
  b.removeAttribute('disabled');
  b.setAttribute(kind === 'tile' ? 'data-check' : 'data-lcheck', '');
}

function lessonHead() {
  const total = Math.max(1, L.plan.length);
  const pct = Math.round((L.i / total) * 100);
  let hearts = '';
  if (!L.checkpoint) {                              /* اختبار الوحدة: مفيش قلوب خالص */
    for (let k = 0; k < 5; k++) hearts += '<span class="heart' + (k < L.hearts ? '' : ' off') + '">' + HEART + '</span>';
  }
  return '<div class="lessonhead">' +
      '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
      (L.checkpoint ? '' : '<div class="hearts" role="img" aria-label="القلوب: ' + L.hearts + ' من 5">' + hearts + '</div>') +
      (REVIEW_MODE ? '<span class="revbadge">مراجعة</span>' : '') +
      '<button class="skip close" data-back aria-label="اقفل الدرس وارجع">' + ICONS.close + '</button>' +
    '</div>';
}

function lessonFoot() {
  if (L.checked === null) {
    const ok = canCheck();
    return '<div class="actions"><button class="primary' + (ok ? '' : ' disabled') + '" ' + (ok ? 'data-lcheck' : 'disabled') + '>تحقق</button></div>';
  }
  return '<div class="feedback ' + (L.checked ? 'good' : 'bad') + '">' +
      '<div class="fbmsg">' + (L.checked ? 'صح!' : 'الإجابة الصحيحة: ' + answerLabel()) + '</div>' +
      (function(){
        if (L.checked) return '';
        const ex = currentEx(); const it = exItem(ex);
        let line = explainLine();
        if (!line && it) line = '<span dir="ltr">' + (it.en || '') + '</span> = ' + (it.ar || '');
        if (!line || line === answerLabel()) return '';
        return '<div class="fbexp">' + line + '</div>';
      })() +
      ((!L.checked && currentEx() && currentEx().t === 'write' && !currentExplain() && currentEx().ex && currentEx().ex.answer_text_ar)
        ? '<div class="fbexp"><span dir="ltr">' + (currentEx().ex.answer_text_en || currentEx().sent.en) + '</span> = ' + currentEx().ex.answer_text_ar + '</div>' : '') +
      ((!L.checked || !exExample(currentEx())) ? '' : '<div class="newex" dir="auto"><b dir="ltr">' + exExample(currentEx()).en + '</b> · ' + (exExample(currentEx()).ar || '') + '</div>') +
      ((L.checked === true && L.repeatSoon) ? '<div class="soonline">هنرجعها لك كمان شوية</div>' : '') +
      ((L.checked === true && L.hardHit) ? '<div class="soonline hard">الكلمة دي محتاجة شغل — هنفتحلك مثالها</div>' : '') +
      '<button class="fbnext" data-lnext>' + (L.checked ? 'متابعة' : 'حاول مرة أخرى') + '</button>' +
    '</div>';
}

function contentItem(id){
  if (!id) return null;
  const us = contentUnits();
  for (let i = 0; i < us.length; i++) {
    const ls = us[i].lessons || [];
    for (let j = 0; j < ls.length; j++) {
      const items = ls[j].items || [];
      for (let k = 0; k < items.length; k++) { if (items[k].id === id) return items[k]; }
    }
  }
  return null;
}
function exItem(ex){
  return (ex && ex.ex && ex.ex.item_id) ? contentItem(ex.ex.item_id) : null;
}
function exExample(ex){
  const it = exItem(ex);
  return (it && it.example && it.example.en) ? it.example : null;
}
function explainLine(){
  const ex = currentEx();
  if (!ex) return '';
  const direct = currentExplain();
  if (direct) return direct;
  const it = exItem(ex);
  const ar = (ex.ex && ex.ex.answer_text_ar) || (it && it.ar) || (ex.sent && ex.sent.ar) || (ex.word && ex.word.ar) || '';
  const en = (ex.ex && ex.ex.answer_text_en) || (it && it.en) || (ex.sent && ex.sent.en) || (ex.word && ex.word.en) || '';
  const exAr = (it && it.ex_ar) || (ex.ex && ex.ex.explain_ar) || '';
  if (exAr) return exAr;
  if (en && ar) return '<span dir="ltr">' + en + '</span> = ' + ar;
  return '';
}
function currentExplain(){
  const ex = currentEx();
  if (!ex) return '';
  if (ex.ex && ex.ex.explain_ar) return ex.ex.explain_ar;
  const it = exItem(ex);
  if (it && it.ex_ar) return it.ex_ar;
  /* مفيش شرح في المنهج — نعرض الزوج اللي بيتعلمه */
  if (ex.ex) {
    const en = ex.ex.answer_text_en || ex.ex.prompt_en || (ex.sent && ex.sent.en) || '';
    const ar = ex.ex.answer_text_ar || (ex.sent && ex.sent.ar) || '';
    if (en && ar && en !== ar) return '<span dir="ltr">' + en + '</span> = ' + ar;
  }
  if (ex.word && ex.word.en && ex.word.ar) return '<span dir="ltr">' + ex.word.en + '</span> = ' + ex.word.ar;
  if (ex.sent && ex.sent.en && ex.sent.ar) return '<span dir="ltr">' + ex.sent.en + '</span> = ' + ex.sent.ar;
  return '';
}

function outOfHearts() {
  return '<div class="nohearts">' +
    '<div class="nhart">' + HEART + '</div>' +
    '<h1 class="ctitle">خلصت القلوب</h1>' +
    '<div class="nhcount">قلوبك: <b dir="ltr">' + heartsLeft() + ' / 5</b></div>' +
    '<div class="csub">القلوب بترجع كل 20 دقيقة — أو املأها بالجواهر</div>' +
    '<button class="primary" data-hearts-refill>' + HEART + ' املأ القلوب · 50 جوهرة</button>' +
    '<div class="nhnote">معاك <b dir="ltr">' + gemsGet() + '</b> جوهرة</div>' +
    '<button class="secondary" data-refill>جرّب تاني</button>' +
    '<div class="nhnote" data-nhnote>' + (function(){
      const p = profileState(), ready = Number(p.heartsReadyAt || 0), left = ready - Date.now();
      if (!left || left <= 0) return 'القلوب جاهزة — دوس جرّب تاني';
      return 'القلوب بترجع بعد ' + Math.max(1, Math.ceil(left / 60000)) + ' دقيقة';
    })() + '</div>' +
    '<button class="secondary" data-exit>رجوع للمسار</button>' +
  '</div>';
}

function isReviewWord(ex){
  if (!ex || !ex.ex || !ex.ex.item_id) return false;
  const id = ex.ex.item_id;
  if (wrongStore().some(function(w){ return w.exId === ex.ex.id; })) return true;
  return weakIds().indexOf(id) >= 0;
}
function reviewChip(ex){
  if (ex && ex.variant) return '<div class="revchip">' + T6.check + ' بنعيدها بطريقة تانية — دي كانت من أخطاءك</div>';
  if (!isReviewWord(ex)) return '';
  return '<div class="revchip">' + T6.check + ' بتراجع كلمة غلطت فيها قبل كده</div>';
}

function tipSplit(t){
  let s = String(t == null ? '' : t);
  s = s.replace(/([\u0600-\u06FF])([A-Za-z])/g, '$1 $2').replace(/([A-Za-z])([\u0600-\u06FF])/g, '$1 $2');
  const out = [];
  s.split(/\n+/).forEach(function(line){
    const m = line.match(/[A-Za-z][A-Za-z0-9 ,.'"?!\/-]*[?.!]/g);
    if (m && m.length) {
      let rest = line;
      m.forEach(function(ex){
        const i = rest.indexOf(ex);
        if (i > 0) {
          const before = rest.slice(0, i).replace(/[\s:،-]+$/, '').trim();
          if (before) out.push({dir:'rtl', text:before});
          rest = rest.slice(i + ex.length).replace(/^[\s:،-]+/, '').trim();
        }
        out.push({dir:'ltr', text:ex.trim()});
      });
      if (rest.trim()) out.push({dir:'rtl', text:rest.trim()});
    } else {
      const t2 = line.trim();
      if (t2) out.push({dir:'rtl', text:t2});
    }
  });
  return out;
}
function tipHTML(t){
  return tipSplit(t).map(function(l){
    return '<div dir="' + l.dir + '"' + (l.dir === 'ltr' ? ' style="text-align:left;font-weight:600"' : '') + '>' + l.text + '</div>';
  }).join('');
}
function bidiIsolate(str){
  try{
    return String(str == null ? '' : str).replace(/[^\u0600-\u06FF\u0750-\u077F]+/g, function(m){
      return /[A-Za-z]/.test(m) ? '<bdi dir="ltr">' + m + '</bdi>' : m;
    });
  }catch(e){ return String(str == null ? '' : str); }
}
function lessonTipCard(){
  if (L.checkpoint) return '';                      /* اختبار الوحدة: مفيش كارت قاعدة من درس تاني */
  if (REVIEW_MODE || L.i !== 0 || L.tipDone) return '';
  const rec = contentLessonFor(lessonState.no);
  const l = rec ? (rec.lesson || rec) : null;
  const tip = l && l.tip_ar;
  if (!tip) return '';
  const title = (l && l.title_ar) || '';
  return '<div class="tipscreen">' +
      '<div class="tipcard">' +
        '<span class="tipic">' + T6.book + '</span>' +
        '<div class="tipk">قاعدة الدرس' + (title ? ' · ' + title : '') + '</div>' +
        '<div class="tiptext">' + tipHTML(tip) + '</div>' +
        '<div class="tiphint">القاعدة دي مرة واحدة في الدرس — تقدر تكمل على طول.</div>' +
        (tipSeen('lesson') ? '' : '<div class="tipstrip">8 كلمات في الدرس ده · عندك 5 قلوب · الغلط مش بيوقفك، بنرجّع الكلمة لك.</div>') +
        '<button class="primary" data-tipgo>فهمت، يلا نبدأ</button>' +
      '</div>' +
    '</div>';
}

function lessonBody() {
  if (!L.checkpoint && L.hearts === 0 && L.checked !== true) return outOfHearts();
  const ex = currentEx();
  if (!ex) return '<div class="lessonq">خلص الدرس</div>';
  const tipCard = lessonTipCard();
  if (tipCard) { try { tipMark('lesson'); } catch(e){} return lessonHead() + tipCard; }
  /* الشريط في الدرس العادي (أول سؤال) — وفي اختبار الوحدة مبيظهرش خالص */
  const strip = (L.checkpoint || L.i > 0) ? '' : '<div class="lstrip" data-lstrip>8 كلمات في الدرس ده · عندك 5 قلوب · الغلط مش بيوقفك، بنرجّع الكلمة لك.</div>';
  const head = lessonHead() + strip + reviewChip(ex);
  const animal = '<img class="tutor" src="' + tutorNow().src + '" alt="">';

  if (ex.t === 'img') {
    return head +
    '<div class="lessonnew"><span class="star">' + STAR + '</span>كلمة جديدة</div>' +
    '<h1 class="lessonq">اختار الصورة الصح</h1>' +
    '<div class="wordrow has-tutor">' + animal +
      '<div class="hint">دي كلمة جديدة. دوس عليها تعرف معناها.</div>' +
      '<div class="capsule" data-say="' + ex.word.en + '"><span class="spk">' + SPK + '</span><span class="word" dir="ltr">' + ex.word.en + '</span></div>' +
    '</div>' +
    '<div class="tiles">' + renderOptions(ex, 'pic') + '</div>' + lessonFoot();
  }

  if (ex.t === 'word') {
    const wEn = (ex.ex && ex.ex.prompt_en) ? ex.ex.prompt_en : ex.word.en;
    const wAr = (ex.ex && ex.ex.type === 'meaning_choice') ? '' : (ex.word.ar || '');
    return head +
    '<h1 class="lessonq">اختار الترجمة الصح</h1>' +
    '<div class="wordrow has-tutor">' + animal +
      '<div class="capsule big" data-say="' + wEn + '"><span class="spk">' + SPK + '</span><span class="word" dir="ltr">' + wEn + '</span></div>' +
    '</div>' +
    (wAr ? '<div class="sentar">' + wAr + '</div>' : '') +
    (function(){
      const exm = exExample(ex);
      if (!exm) return '';
      /* قبل الإجابة: الإنجليزي بس — عشان الترجمة متبقاش هي الإجابة */
      if (L.checked === null) return '<div class="newex"><b dir="ltr">' + exm.en + '</b></div>';
      return '<div class="newex"><b dir="ltr">' + exm.en + '</b><br><span class="nexar">' + (exm.ar || '') + '</span></div>';
    })() +
    '<div class="opts">' + renderOptions(ex, 'text') + '</div>' + lessonFoot();
  }

  if (ex.t === 'listen') {
    const noAudio = !('speechSynthesis' in window) || AUDIO.ttsDead;
    return head +
    '<h1 class="lessonq">اسمع واختار الكلمة</h1>' +
    '<div class="listenrow">' + animal +
      '<button class="bigspk" data-say="' + ex.word.en + '" aria-label="اسمع الكلمة">' + SPK + '</button>' +
    '</div>' +
    '<div class="listenreplay"><button class="mini" data-say="' + ex.word.en + '">' + SPK + ' اسمع تاني</button></div>' +
    (L.checked === null ? '' : '<div class="listenfb show"><span class="lbl">النص</span><span class="val" dir="ltr">' + ex.word.en + '</span></div>') +
    '<div class="ttsretry" data-ttsretry hidden><span>الصوت مش شغال</span><button class="mini" type="button" data-say="' + ex.word.en + '">' + SPK + ' جرّب تاني</button></div>' +
    '<div class="opts">' + renderOptions(ex, 'text') + '</div>' + lessonFoot();
  }

  if (ex.t === 'fill') {
    const parts = ex.sent.en.split(' ');
    const idx = parts.indexOf(ex.word.en);
    let shown = parts.map(function(w, k){ return k === idx ? '<span class="blank"></span>' : w; }).join(' ');
    if (ex.ex && ex.ex.prompt_en && /_{2,}|\[\s*\]/.test(ex.ex.prompt_en)) {
      shown = String(ex.ex.prompt_en).replace(/_{2,}|\[\s*\]/g, '<span class="blank"></span>');
    }
    /* مفيش مسافة قبل أي علامة ترقيم */
    shown = shown.replace(/\s+([,.;:!?])/g, '$1').replace(/(<span class="blank"><\/span>)\s+([,.;:!?])/g, '$1$2');
    return head +
    '<h1 class="lessonq">كمّل الجملة</h1>' +
    '<div class="sentwrap"><div class="sent" dir="ltr">' + shown + '</div><div class="sentar">' + ex.sent.ar + '</div>' +
      '<button class="sentspk" data-say="' + ex.sent.en + '" aria-label="اسمع الجملة">' + SPK + '</button></div>' +
    '<div class="opts">' + renderOptions(ex, 'text') + '</div>' + lessonFoot();
  }

  if (ex.t === 'bank') {
    const chips = L.pool.map(function(w, k){
      const used = L.bank.indexOf(k) >= 0;
      const raw = String((w && w.text != null) ? w.text : w);
      const pm = raw.match(/^(.*?)([.,!?;:\u061F\u060C]+)$/);
      const lbl = pm ? '<span class="cw" dir="ltr">' + pm[1] + '</span><i class="pun">' + pm[2] + '</i>' : '<span class="cw" dir="ltr">' + raw + '</span>';
      return '<button class="chip' + (used ? ' used' : '') + '" data-chip="' + k + '">' + lbl + '</button>';
    }).join('');
    const slots = L.bank.map(function(k){
      const raw2 = String((L.pool[k] && L.pool[k].text != null) ? L.pool[k].text : L.pool[k]);
      const pm2 = raw2.match(/^(.*?)([.,!?;:\u061F\u060C]+)$/);
      const lbl2 = pm2 ? '<span class="cw" dir="ltr">' + pm2[1] + '</span><i class="pun">' + pm2[2] + '</i>' : '<span class="cw" dir="ltr">' + raw2 + '</span>';
      return '<button class="chip in" data-slot="' + k + '">' + lbl2 + '</button>';
    }).join('');
    return head +
    '<h1 class="lessonq">ترجم الجملة دي</h1>' +
    '<div class="wordrow has-tutor">' + animal +
      '<div class="capsule big"><span class="word ar" dir="rtl">' + ex.sent.ar + '</span></div>' +
    '</div>' +
    '<div class="answerline">' + (slots || '<span class="ph">اكتب الترجمة هنا</span>') + '</div>' +
    '<div class="bank">' + chips + '</div>' + lessonFoot();
  }

  if (ex.t === 'write') {
    const okNow = !!(L.typed && L.typed.trim());
    return head +
      '<h1 class="lessonq">اكتب اللي بتسمعه</h1>' +
      '<div class="listenrow">' + animal + '<button class="bigspk" data-say="' + ex.sent.en + '">' + SPK + '</button></div>' +
      '<div class="typewrap"><input class="typein" dir="ltr" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="اكتب بالإنجليزي…" value="' + String(L.typed || '').replace(/"/g, '&quot;') + '">' +
      '<div class="typehint">دوس على السماعة تسمع الجملة تاني</div></div>' +
      (L.checked === null
        ? '<div class="actions"><button class="primary' + (okNow ? '' : ' disabled') + '" ' + (okNow ? 'data-lcheck' : 'disabled') + '>تحقق</button></div>'
        : '<div class="feedback ' + (L.checked ? 'good' : 'bad') + '"><div class="fbmsg">' + (L.checked ? 'صح!' : 'الإجابة الصحيحة: ' + ex.sent.en) + '</div>' +
          (L.checked ? '' : (function(){
            const it = exItem(ex);
            const line = explainLine() || (it ? '<span dir="ltr">' + (it.en || '') + '</span> = ' + (it.ar || '') : '');
            return line ? '<div class="fbexp">' + line + '</div>' : '';
          })()) +
          '<button class="fbnext" data-lnext>' + (L.checked ? 'متابعة' : 'حاول مرة أخرى') + '</button></div>');
  }

  if (ex.t === 'match') {
    const ars = shuffle(ex.words, 3), ens = shuffle(ex.words, 11);
    const col = function(arr, side){
      return arr.map(function(w){
        const solved = L.mSolved.indexOf(w.id) >= 0;
        const sel = L.mSel && L.mSel.side === side && L.mSel.id === w.id;
        const bad = L.mBad && L.mBad[side] === w.id;
        return '<button class="mtile' + (solved ? ' ok' : '') + (sel ? ' sel' : '') + (bad ? ' bad' : '') + '" data-mtile="' + side + ':' + w.id + '"' + (solved ? ' disabled' : '') + '>' +
          (side === 'ar' ? '<span dir="rtl">' + w.ar + '</span>' : '<span dir="ltr">' + w.en + '</span>') + '</button>';
      }).join('');
    };
    return head +
      '<h1 class="lessonq">وصّل كل كلمة بترجمتها</h1>' +
      '<div class="matchwrap"><div class="matchgrid"><div class="mcol">' + col(ens, 'en') + '</div><div class="mcol">' + col(ars, 'ar') + '</div></div>' +
      '<div class="mprog">' + L.mSolved.length + ' من ' + ex.words.length + '</div>' +
      (L.mBad ? '<div class="mfb">مش صح، جرّب تاني</div>' : '') + '</div>' + lessonFoot();
  }

  if (ex.t === 'speak') {
    const target = ex.sent ? ex.sent.en : ex.word.en;
    const arHint = ex.sent ? ex.sent.ar : ex.word.ar;
    const msg = listening ? 'بسمعك… اتكلم بوضوح'
      : (L.said === true ? 'نطقك صح!' : (L.said === false ? 'مش واضح، جرّب تاني'
      : (L.micOff ? 'مش قادر أسمعك دلوقتي' : 'دوس على المايك واتكلم')));
    return head +
      '<h1 class="lessonq">انطق الجملة</h1>' +
      '<div class="speaktop"><img class="tutor" src="' + tutorNow().src + '" alt=""></div>' +
      '<div class="speakcard">' +
        (L.said === null ? '' : '<div class="stgt" dir="ltr">' + target + '</div>') +
        '<div class="sar">' + arHint + '</div>' +
        '<button class="micbtn' + (listening ? ' live' : '') + '" data-mic>' + MIC + '</button>' +
        '<div class="mtxt' + (L.said === true ? ' good' : (L.said === false ? ' bad' : '')) + '">' + msg + '</div>' +
        (L.heard ? '<div class="heard" dir="ltr">' + L.heard + '</div>' : '') +
        (L.micOff ? '<div class="micnote">' + (L.micMsg || 'مش قادر أفتح المايك — اسمع النطق وجرّب تقلده، أو دوس «قلتها صح».') + '</div>' : '') +
        '<div class="srow">' +
          '<button class="mini" data-say="' + target + '"><span class="spk">' + SPK + '</span>اسمع النطق</button>' +
          '<button class="mini" data-heard>' + (L.micUnavailable ? 'المايك مش متاح — عدّي التمرين' : 'مش قادر أتكلم دلوقتي') + '</button>' +
        '</div>' +
      '</div>' + lessonFoot();
  }
  return head;
}

const MIC = '<svg viewBox="0 0 24 24" width="40" height="40"><rect x="9" y="2.6" width="6" height="11.6" rx="3" fill="#fff"/><path d="M6 11.6a6 6 0 0012 0" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M12 17.8V21" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>';
const HEART = '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M12 21s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 6-8 11-8 11z" fill="#F0728E"/></svg>';

/* ===== profile: streak / xp / daily goal ===== */
/* localStorage['violingo.profile'] = {"state":{streak,lastDay,todayXp,xp,goal}} */
function profileState(){
  return profileRaw();
}
function profileWrite(st){
  if (window.__PEEK__) return;
  try {
    const prev = profileRaw();
    const merged = Object.assign({}, prev, st || {});
    /* حماية: التقدم ما ينقصش. أي كتابة بأرقام أقل من المحفوظة بترجع للمحفوظ. */
    /* الجواهر بتنقص فعلًا لما تشتري — الحماية للتقدم بس */
    ['xp', 'lessons'].forEach(function(k){
      const a = Number(prev[k] || 0), b = Number(merged[k] || 0);
      if (a > b) { try { console.warn('[violingo] منع نقصان ' + k + ': ' + a + ' -> ' + b); } catch(e){} merged[k] = a; }
    });
    if (prev.lastDay && prev.lastDay === merged.lastDay) {
      const a = Number(prev.todayXp || 0), b = Number(merged.todayXp || 0);
      if (a > b) { try { console.warn('[violingo] منع نقصان todayXp: ' + a + ' -> ' + b); } catch(e){} merged.todayXp = a; }
    }
    merged.streak = merged.streak || 0;
    merged.lastDay = merged.lastDay || '';
    merged.lastActive = merged.lastActive || merged.lastDay || '';
    merged.xp = merged.xp || 0;
    merged.todayXp = merged.todayXp || 0;
    merged.goal = merged.goal || 20;
    /* نسخة متداخلة (state) عشان أي قارئ بيقرا الشكل القديم يلاقي نفس القيم */
    merged.state = {streak: merged.streak, lastDay: merged.lastDay, lastActive: merged.lastActive, xp: merged.xp, todayXp: merged.todayXp, goal: merged.goal, lessons: merged.lessons || 0, gems: merged.gems == null ? 25 : merged.gems};
    localStorage.setItem(KEY, JSON.stringify(merged));
  } catch (e) {}
  try { if (typeof sbSchedulePush === 'function') sbSchedulePush(); } catch(e){}
}
function dayKey(d){ return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function yesterdayKey(){ const y = new Date(); y.setDate(y.getDate() - 1); return dayKey(y); }
function dayBeforeYesterdayKey(){ const y = new Date(); y.setDate(y.getDate() - 2); return dayKey(y); }
function syncStreak(){
  /* لو الستريك اتكسر فعلًا، صفّره في التخزين كمان (مش عرض بس) */
  try {
    const p = profileState();
    if (!p.lastDay) return;
    const t = dayKey(new Date());
    const ok = p.lastDay === t || p.lastDay === yesterdayKey() || ((p.freeze || 0) > 0 && p.lastDay === dayBeforeYesterdayKey());
    if (!ok && (p.streak || 0) > 0) {
      p.brokenStreak = p.streak; p.streak = 0; profileWrite(p);
      setTimeout(function(){ try { toast('ستريكك (' + p.brokenStreak + ' يوم) اتكسر — ابدأ من جديد النهاردة'); } catch(e){} }, 1200);
    }
  } catch(e){}
}
function streakState(){
  try {
    const p = profileState(), t = dayKey(new Date());
    if (p.lastDay === t || p.lastDay === yesterdayKey()) return;
    if ((p.freeze || 0) > 0 && p.lastDay === dayBeforeYesterdayKey()) {
      p.freeze = Math.max(0, (p.freeze || 0) - 1);
      p.lastDay = yesterdayKey();
      profileWrite(p);
      setTimeout(function(){ toast('التجميد حافظ على ستريكك'); }, 1200);
    }
  } catch(e){}
}
function liveStreak(){
  const p = profileState(), t = dayKey(new Date());
  if (p.lastDay === t || p.lastDay === yesterdayKey()) return p.streak || 0;
  if ((p.freeze || 0) > 0 && p.lastDay === dayBeforeYesterdayKey()) return p.streak || 0;
  return 0;
}
function weekDates(){
  /* بداية الأسبوع = السبت (تقاليد مصر) */
  const now = new Date();
  const dow = now.getDay();               /* 0=الأحد */
  const back = (dow + 1) % 7;             /* السبت = 6 → 0 */
  const start = new Date(now); start.setDate(now.getDate() - back);
  const out = [];
  for (let i = 0; i < 7; i++) { const d = new Date(start); d.setDate(start.getDate() + i); out.push(d); }
  return out;
}
function weekStrip(){
  const p = profileState(), days = p.days || {}, goals = p.goalDays || {}, today = dayKey(new Date());
  const names = ['س','ح','ن','ث','ر','خ','ج'];
  return '<div class="weekstrip">' + weekDates().map(function(d, i){
    const k = dayKey(d), on = !!(goals[k] || days[k]), isToday = k === today;
    return '<div class="wd' + (on ? ' on' : '') + (isToday ? ' now' : '') + '"><span class="wdot">' + (on ? T6.flame : '') + '</span><span class="wnm">' + names[i] + '</span></div>';
  }).join('') + '</div>';
}
function todayXp(){ const p = profileState(); return p.lastDay === dayKey(new Date()) ? (p.todayXp || 0) : 0; }
function masteryAll(){ try { return JSON.parse(localStorage.getItem('vio.mastery') || '{}'); } catch(e){ return {}; } }
function masterySave(m){ try { localStorage.setItem('vio.mastery', JSON.stringify(m)); } catch(e){} }
function markMastery(id, correct){
  if (!id) return;
  const m = masteryAll();
  const e = m[id] || (m[id] = {ok: 0, bad: 0, last: null});
  if (correct) e.ok++; else e.bad++;
  e.last = dayKey(new Date());
  masterySave(m);
}
function masteredCount(){
  const m = masteryAll();
  return Object.keys(m).filter(function(k){ return (m[k].ok || 0) >= 2 && (m[k].ok || 0) > (m[k].bad || 0); }).length;
}
function weakIds(){
  const m = masteryAll();
  return Object.keys(m).filter(function(k){ const e = m[k]; return (e.bad || 0) > (e.ok || 0); });
}
function wrongStore(){
  try {
    const p = profileState();
    if (Array.isArray(p.mistakes)) return p.mistakes;
  } catch(e){}
  try { return JSON.parse(localStorage.getItem('vio.wrong') || '[]'); } catch(e){ return []; }
}
function wrongSave(list){
  const trimmed = list.slice(0, 40);
  try { localStorage.setItem('vio.wrong', JSON.stringify(trimmed)); } catch(e){}
  try { const p = profileState(); p.mistakes = trimmed; profileWrite(p); } catch(e){}
}
function wrongAdd(ex){
  if (!ex || !ex.ex) return;
  const list = wrongStore();
  if (list.some(function(w){ return w.exId === ex.ex.id; })) return;
  list.push({exId: ex.ex.id, no: lessonState.no, t: ex.t, en: (ex.ex.prompt_en || (ex.sent && ex.sent.en) || (ex.word && ex.word.en) || ''), ar: (ex.ex.answer_text_ar || (ex.word && ex.word.ar) || ''), snap: ex});
  wrongSave(list);
}
let REVIEW_MODE = false;
function startReview(){
  const list = wrongStore();
  if (!list.length) { toast('مفيش أخطاء محتاجة مراجعة'); go('path'); return; }
  const items = list.map(function(w){ return w && w.snap && w.snap.ex ? w.snap : null; }).filter(Boolean);
  if (!items.length) { toast('مفيش أخطاء محتاجة مراجعة'); go('path'); return; }
  REVIEW_MODE = true;
  L.plan = items; L.i = 0; L.pick = null; L.checked = null; L.hearts = 5; L.xp = 0; L.wrong = []; L.done = false;
  L.reviewSession = true;
  L.mSel = null; L.mSolved = []; L.mBad = null; L.said = null; L.heard = null; L.micOff = false; L.micMsg = null; L.completed = 0;
  loadExercise(); go('lesson');
}

function finishLesson(){
  if (L.rewarded) return;
  L.rewarded = true;
  /* إعادة درس خلص: مفيش XP ولا جواهر ولا ستريك ولا مهام ولا هدف يومي */
  const _replay = (lessonState.no || 1) < progDone() + 1;
  L.replay = _replay;
  if (_replay) {
    const seenN0 = Object.keys(L.firstSeen || {}).length;
    L.acc = Math.max(0, Math.min(100, Math.round(((L.firstTry || 0) / Math.max(1, seenN0)) * 100)));
    return;
  }
  const p = profileState(), t = dayKey(new Date());
  if (p.lastDay !== t) {
    const usedFreeze = (p.lastDay === dayBeforeYesterdayKey() && (p.freeze || 0) > 0);
    if (!usedFreeze && p.lastDay !== yesterdayKey() && (p.streak || 0) > 1) { p.brokeFrom = p.streak; p.brokeDay = t; }
    p.streak = (p.lastDay === yesterdayKey() || usedFreeze) ? (p.streak || 0) + 1 : 1;
  p.bestStreak = Math.max(Number(p.bestStreak || 0), p.streak);
    if (usedFreeze) { p.freeze = Math.max(0, (p.freeze || 0) - 1); setTimeout(function(){ toast('التجميد حافظ على ستريكك'); }, 900); }
    p.lastDay = t; p.lastActive = t; p.todayXp = 0;
  }
  p.lastActive = p.lastDay;
  const boostOn = Number(p.boostUntil || 0) > Date.now();
  const gained = boostOn ? L.xp * 2 : L.xp;
  p.todayXp = (p.todayXp || 0) + gained;
  p.xp = (p.xp || 0) + gained;
  p.goal = p.goal || 20;
  p.lessons = (p.lessons || 0) + 1;
  p.days = p.days || {}; p.days[t] = true;
  p.gems = (p.gems == null ? 25 : p.gems) + 5;
  const goalNow = p.goal || 20;
  if ((p.todayXp || 0) >= goalNow) {
    p.goalDays = p.goalDays || {}; p.goalDays[t] = true;
    if (p.goalDay !== t) { p.goalDay = t; L.goalHit = true; try { if (window.__vioGoalCelebrate) window.__vioGoalCelebrate(liveStreak()); } catch(e){} }
  }
  profileWrite(p);
  const seenN = Object.keys(L.firstSeen || {}).length;
  L.acc = Math.max(0, Math.min(100, Math.round(((L.firstTry || 0) / Math.max(1, seenN)) * 100)));
  if ((lessonState.no || 1) >= progDone() + 1) {
    progBump();
    /* التقدم/الاستكمال بيتكتب لما درس جديد يخلص — إعادة درس قديم مبتلمسوش */
    try { localStorage.setItem('violingo_lesson', String(lessonState.no || 1)); } catch(e) {}
  }
  questBump('lessons');
  if (!L.wrong.length) questBump('perfect');
  weekAdd(L.xp);
  L.wrong.forEach(function(w){ try { wrongAdd(w); } catch(e){} });
}

if(/[?&]qa=1(&|$)/.test(location.search)){window.__T={finishLesson,profileState,profileWrite,profileRaw,todayXp,liveStreak,L,state,go,render,startLesson,nextExercise,checkAnswer,contentUnits,progDone,lessonState,contentPlan,questBump,questData,openLesson:function(n){window.__OPEN_NO=1;lessonState.no=n;startLesson();go('lesson');}};}
/* ===== toast ===== */
function toast(msg){
  let el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; (document.getElementById('app') || document.body).appendChild(el); }
  el.textContent = msg; el.classList.add('on');
  clearTimeout(window.__toastT);
  window.__toastT = setTimeout(function(){ el.classList.remove('on'); }, 2400);
}
function gemsGet(){ const p = profileState(); const v = (p.gems == null ? 25 : Number(p.gems)); return isNaN(v) ? 25 : v; }
function gemsSet(v){
  const n = Math.max(0, Math.round(Number(v) || 0));
  const p = profileState();
  p.gems = n;
  profileWrite(p);
  return n;
}

/* ===== تهيئة الصوت عند أول لمسة (كروم أندرويد محتاج تفاعل) ===== */
let AUDIO_PRIMED = false;
function primeAudio(){
  if (AUDIO_PRIMED) return;
  AUDIO_PRIMED = true;
  try { if (window.CT && CT.primeSpeech) CT.primeSpeech(); } catch(e){}
  try { if ('speechSynthesis' in window) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } } catch(e){}
}
document.addEventListener('click', function(e){
  const x = e.target && e.target.closest ? e.target.closest('[data-tipx]') : null;
  if (!x) return;
  e.preventDefault(); e.stopPropagation();
  const box = x.closest('.tipbox');
  if (box) box.remove();
}, true);
document.addEventListener('pointerdown', primeAudio, true);
document.addEventListener('touchstart', primeAudio, true);
document.addEventListener('click', primeAudio, true);

/* ===== mic ===== */
let REC = null, listening = false;
function normWords(x){ return String(x || '').toLowerCase().replace(/[^a-z' ]/g, ' ').split(/\s+/).filter(Boolean); }
function scoreSpeech(heard, target){
  const h = normWords(heard), t = normWords(target);
  if (!t.length) return false;
  let hit = 0; t.forEach(function(w){ if (h.indexOf(w) >= 0) hit++; });
  return hit / t.length >= 0.6;
}
function stopMic(){
  try{
    if (REC) { REC.onresult = null; REC.onerror = null; REC.onend = null; REC.stop(); }
  }catch(e){}
  REC = null; listening = false;
}
function startMic(target){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { L.micOff = true; L.micUnavailable = true; L.micMsg = 'المايك مش متاح على الجهاز ده — تقدر تعدّي التمرين، وبيتحسب في مهمة الكلام'; render('lesson'); return; }
  try {
    REC = new SR(); REC.lang = 'en-US'; REC.interimResults = false; REC.maxAlternatives = 1;
    listening = true; L.micOff = false; render('lesson');
    REC.onresult = function(ev){
      try { clearTimeout(window.__micT); } catch(e){}
      listening = false;
      const heard = (ev.results && ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || '';
      L.heard = heard; L.said = scoreSpeech(heard, target);
      render('lesson');
    };
    REC.onerror = function(ev){
      try { clearTimeout(window.__micT); } catch(e){}
      listening = false; L.micOff = true;
      const code = (ev && ev.error) || '';
      if (code === 'not-allowed' || code === 'service-not-allowed' || code === 'audio-capture') L.micUnavailable = true;
      L.micMsg = (code === 'not-allowed' || code === 'service-not-allowed')
        ? 'الميكروفون مقفول — تقدر تعدّي التمرين، وبيتحسب في مهمة الكلام'
        : (code === 'no-speech' ? 'مس معايا الكلام — دوس واتكلم تاني'
        : 'مش لاقي ميكروفون شغال — تقدر تدوس «قلتها صح» وتكمّل');
      render('lesson');
    };
    REC.onend = function(){
      if (listening) {
        try { clearTimeout(window.__micT); } catch(e){}
        listening = false; L.micOff = true;
        L.micMsg = 'مس معايا الكلام — دوس «قلتها صح» وتكمّل';
        render('lesson');
      }
    };
    REC.start();
    try {
      clearTimeout(window.__micT);
      window.__micT = setTimeout(function(){
        if (listening) {
          try { stopMic(); } catch(e){}
          listening = false; L.micOff = true;
          L.micMsg = 'مس معايا الكلام — دوس «قلتها صح» وتكمّل';
          render('lesson');
        }
      }, 6000);
    } catch(e) {}
  } catch (e) { listening = false; L.micOff = true; render('lesson'); }
}

SCREENS.lesson = function(){ return lessonBody(); };

SCREENS.streak = function(){
  const p = profileState(), st = liveStreak(), best = Math.max(Number(p.bestStreak || 0), st);
  const days = p.days || {};
  return '<div class="hubscroll">' +
    '<div class="sbar"><button class="ava" data-tab="path" aria-label="رجوع">' + ICONS.arrow + '</button><b style="font-size:15px">الستريك</b><span></span></div>' +
    '<div class="streakhero"><span class="shflame">' + T6.flame + '</span><b>' + st + '</b><small>يوم متتالي</small></div>' +
    '<div class="cstatrow">' +
      '<div class="cstat"><span class="cnum">' + st + '</span><span class="clab">الستريك الحالي</span></div>' +
      '<div class="cstat"><span class="cnum">' + best + '</span><span class="clab">أطول ستريك</span></div>' +
      '<div class="cstat"><span class="cnum">' + (p.freeze || 0) + '</span><span class="clab">تجميد</span></div>' +
    '</div>' +
    weekStrip() +
    '<p class="boardfoot">كل يوم بتدرس فيه بيتحسب — والتجميد بيحميك لو غبت يوم.</p>' +
  '</div>' + tabbar('path');
};

SCREENS.review = function(){
  const list = wrongStore();
  const hard = hardList().slice(0, 3).map(function(id){ return contentItem(id); }).filter(Boolean);
  const hardBlock = hard.length ? '<div class="reviewbox" style="margin:14px"><div class="rvhead">كلمات صعبة — راجعها بالمعنى</div>' +
    hard.map(function(it){
      const exm = it.example && it.example.en ? '<div class="rvhardex"><b dir="ltr">' + it.example.en + '</b> · ' + (it.example.ar || '') + '</div>' : '';
      return '<div class="rvhard"><div class="rvrow"><span class="rven" dir="ltr">' + it.en + '</span><span class="rvar">' + (it.ar || '') + '</span></div>' + exm + '</div>';
    }).join('') + '</div>' : '';
  const rows = list.slice(0, 12).map(function(w){
    const en = String(w.en || '').replace(/_{2,}|\[\s*\]/g, '…').trim();
    return '<div class="rvrow"><span class="rven" dir="ltr">' + en + '</span><span class="rvar">' + (w.ar || '') + '</span></div>';
  }).join('');
  return '<div class="hubscroll">' +
    '<div class="sbar"><button class="ava" data-tab="path" aria-label="رجوع">' + ICONS.arrow + '</button><b style="font-size:15px">مراجعة أخطائك</b><span></span></div>' +
    hardBlock +
    (list.length
      ? '<div class="reviewbox" style="margin:14px">' + '<div class="rvhead">' + list.length + ' كلمة محتاجة مراجعة</div>' + rows + '</div>' +
        '<button class="primary" data-review-start style="margin:0 14px">ابدأ المراجعة (' + Math.min(5, list.length) + ')</button>' +
        '<button class="secondary" data-review-clear style="margin:10px 14px">امسح القائمة</button>'
      : '<div class="soonwrap"><img class="soonbird" src="img-vio2.webp" alt=""><h1>مفيش أخطاء</h1><p>لما تغلط في تمرين، الكلمة بتتحفظ هنا وتراجعها.</p><button class="vbtn" data-tab="path" style="margin:0 18px">ارجع للمسار</button></div>') +
  '</div>' + tabbar('path');
};

SCREENS.complete = function(){
  if (L.checkpoint) {
    const total = Math.max(1, L.plan.length);
    const acc = Math.min(100, Math.round(((L.firstTry || 0) / total) * 100));
    const passed = acc >= 80;
    const first = passed && !cpXpPaid()[L.checkpoint];
    return '<div class="complete">' +
      '<div class="cstar">' + STAR + '</div>' +
      '<h1 class="ctitle">' + (passed ? 'عدّيت اختبار الوحدة' : 'محتاج تراجع شوية') + '</h1>' +
      '<div class="csub">' + acc + '٪ صح — ' + (passed ? 'الوحدة خلصت' : 'ذاكر كلمات الوحدة وجرّب تاني') + '</div>' +
      '<div class="cstats">' +
        '<div class="cstat"><span class="cnum" dir="ltr">' + (first ? '+10' : '+0') + '</span><span class="clab">XP</span></div>' +
        '<div class="cstat"><span class="cnum" dir="ltr">' + Math.min(L.firstTry || 0, total) + '/' + total + '</span><span class="clab">صح</span></div>' +
        '<div class="cstat"><span class="cnum">' + total + '</span><span class="clab">أسئلة</span></div>' +
      '</div>' +
      (first ? '' : '<div class="csub" style="margin-top:6px">' + (passed ? 'الوحدة دي خدت مكافأتها قبل كده — إعادة الاختبار مش بتدي XP.' : 'مفيش XP غير لما تخلص الوحدة بـ80٪ أو أكتر.') + '</div>') +
      '<button class="primary" data-finish>ارجع للمسار</button>' +
    '</div>';
  }
  if (L.reviewSession) {
    return '<div class="complete">' +
      '<div class="cstar">' + STAR + '</div>' +
      '<h1 class="ctitle">خلصت مراجعة ' + L.plan.length + ' كلمة</h1>' +
      '<div class="csub">بتراجع كلمات غلطت فيها قبل كده — واللي خلص صح اتشال من قائمة أخطائك</div>' +
      '<button class="primary" data-finish>ارجع للمسار</button>' +
    '</div>';
  }
  if (L.replay) {
    const seenR = Object.keys(L.firstSeen || {}).length;
    const accR = Math.max(0, Math.min(100, Math.round(((L.firstTry || 0) / Math.max(1, seenR)) * 100)));
    return '<div class="complete replaydone">' +
      '<div class="cstar">' + STAR + '</div>' +
      '<h1 class="ctitle">خلصت المراجعة</h1>' +
      '<div class="csub">مراجعة — مش بتتحسب في النقط</div>' +
      '<div class="cstats">' +
        '<div class="cstat"><span class="cnum" dir="ltr">' + accR + '%</span><span class="clab">دقة</span></div>' +
        '<div class="cstat"><span class="cnum">' + L.hearts + '</span><span class="clab">قلوب باقية</span></div>' +
        '<div class="cstat"><span class="cnum" dir="ltr">' + L.plan.length + '</span><span class="clab">تمارين</span></div>' +
      '</div>' +
      '<button class="primary" data-finish>تم</button>' +
    '</div>';
  }
  const p0 = profileState();
  const boostNow = Number(p0.boostUntil || 0) > Date.now();
  const xp = boostNow ? L.xp * 2 : L.xp;
  const p = p0, st = liveStreak(), goal = p.goal || 20;
  /* finishLesson حفظ XP الدرس جوّه todayXp خلاص — متحسبهوش مرتين */
  const tx = L.rewarded ? (p.todayXp || 0) : ((p.todayXp || 0) + xp);
  const wrongRaw = L.wrong.filter(function(w){ return w && w.t !== 'match'; });
  const seenRow = {}, wrong = [];
  wrongRaw.forEach(function(w){
    const k = (w.ex && w.ex.id) ? w.ex.id : JSON.stringify([w.word && w.word.en, w.sent && w.sent.en]);
    if (seenRow[k]) { seenRow[k].n += 1; return; }
    w.n = 1; seenRow[k] = w; wrong.push(w);
  });
  const rows = wrong.map(function(w){
    const sentFirst = w.t === 'bank' || w.t === 'speak' || w.t === 'write';
    const a = sentFirst ? (w.sent || w.word || {}) : (w.word || w.sent || {});
    const b = sentFirst ? (w.word || w.sent || {}) : (w.sent || w.word || {});
    const en = a.en || b.en || '';
    const ar = a.ar || b.ar || '';
    if (!en && !ar) return '';
    return '<div class="rvrow"><span class="rven" dir="ltr">' + en + '</span><span class="rvar">' + ar + '</span></div>';
  }).join('');
  return '<div class="complete">' +
    '<div class="cstar">' + STAR + '</div>' +
    '<h1 class="ctitle">' + (REVIEW_MODE ? 'خلصت مراجعة ' + L.plan.length + ' كلمة' : 'صح!') + '</h1>' +
    '<div class="csub">خلصت الدرس</div>' +
    ((tipSeen('done') || (profileState().lessons || 0) > 1) ? '' : '<div class="firstdone"><b>كسبت أول <span dir="ltr">XP!</span></b><span>XP بيتراكم وبيحسب هدف النهاردة. والستريك بيزيد كل يوم تتعلم فيه.</span></div>') +
    '<div class="cstreak small">' + T6.flame + ' ستريك <b>' + st + '</b> يوم · ' + T6.clock + ' <b>' + lessonMinutes() + '</b> دقيقة · ' + T6.gem + ' <b>+5</b></div>' +
    '<div class="xpdiff">' + (tx >= goal
      ? '<span class="xpline">خلصت هدف النهاردة</span><span class="xpline">إجمالي النهاردة <b dir="ltr">' + tx + ' XP</b></span>'
      : 'هدف النهاردة: <b dir="ltr">' + tx + '</b> من <b dir="ltr">' + goal + ' XP</b>') + '</div>' +
    '<div class="cstats">' +
      '<div class="cstat"><span class="cnum" dir="ltr">+' + xp + '</span><span class="clab">XP الدرس</span></div>' +
      '<div class="cstat"><span class="cnum">' + L.hearts + '</span><span class="clab">قلوب باقية</span></div>' +
      '<div class="cstat"><span class="cnum">' + Math.max(0, Math.min(100, Math.round(((L.firstTry || 0) / Math.max(1, Object.keys(L.firstSeen || {}).length)) * 100))) + '%</span><span class="clab">دقة</span></div>' +
    '</div>' +
    '<div class="cgoal"><span class="cglab">هدف اليوم</span><span class="cgnum" dir="ltr">' + Math.min(tx, goal) + '/' + goal + ' XP</span>' +
      '<span class="cgbar"><i style="width:' + Math.min(100, Math.round(tx / goal * 100)) + '%"></i></span></div>' +
    '<button class="primary" data-finish>تم</button>' +
    (wrong.length ? '<button class="secondary" data-review>راجع الأخطاء (' + wrong.length + ')</button>' +
      '<div class="reviewbox"><div class="rvhead">الأخطاء في الدرس</div>' + rows + '</div>' : '') +
  '</div>';
};

ORDER.push('milestones','placement','gauge','lesson','complete');

/* ===== HUB TABS (pages outside the questions) ===== */
const T6 = {
  home: '<svg viewBox="0 0 24 24"><path d="M12 3.2l9 7.9h-3.2V21h-4.3v-6.2h-3V21H6.2v-9.9H3z" fill="#F0663C"/><path d="M12 3.2l9 7.9h-4.6L12 7.3z" fill="#F58B5C"/></svg>',
  chest: '<svg viewBox="0 0 24 24"><rect x="2.5" y="9" width="19" height="10" rx="2" fill="#F2C31D"/><path d="M2.5 11.2h19" stroke="#C99A0B" stroke-width="1.4"/><rect x="10" y="11" width="4" height="5" rx="1" fill="#8A6B0B"/><path d="M5 9c0-2 1.6-3.2 3.4-3.2h7.2C17.4 5.8 19 7 19 9z" fill="#FFD84D"/></svg>',
  bear: '<svg viewBox="0 0 24 24"><circle cx="6.2" cy="7" r="3" fill="#A9662F"/><circle cx="17.8" cy="7" r="3" fill="#A9662F"/><circle cx="12" cy="12.4" r="8" fill="#B97640"/><ellipse cx="12" cy="15.4" rx="4.2" ry="3" fill="#E8C39A"/><circle cx="9.2" cy="10.6" r="1" fill="#3B2A18"/><circle cx="14.8" cy="10.6" r="1" fill="#3B2A18"/></svg>',
  bubble: '<svg viewBox="0 0 24 24"><path d="M5 4.5h14a2.5 2.5 0 012.5 2.5v8a2.5 2.5 0 01-2.5 2.5H9.6L4.4 21v-3.5A2.5 2.5 0 012 15V7a2.5 2.5 0 012.5-2.5z" fill="#F58FC0"/><path d="M12 15.4s-3.6-2.2-3.6-4.7A2.1 2.1 0 0112 9.2a2.1 2.1 0 013.6 1.5c0 2.5-3.6 4.7-3.6 4.7z" fill="#fff" opacity=".85"/></svg>',
  paw: '<svg viewBox="0 0 24 24"><ellipse cx="12" cy="15.6" rx="5.4" ry="4.7" fill="#BFE9FF"/><circle cx="6.2" cy="10.2" r="2.2" fill="#BFE9FF"/><circle cx="9.9" cy="6.6" r="2.2" fill="#BFE9FF"/><circle cx="14.1" cy="6.6" r="2.2" fill="#BFE9FF"/><circle cx="17.8" cy="10.2" r="2.2" fill="#BFE9FF"/></svg>',
  trophy: '<svg viewBox="0 0 24 24"><path d="M8 3.2h8v5a4 4 0 01-8 0z"/><path d="M8 4.4H5.3v1.3a3.3 3.3 0 003.3 3.3z"/><path d="M16 4.4h2.7v1.3a3.3 3.3 0 01-3.3 3.3z"/><rect x="11.1" y="11.5" width="1.8" height="4.3" rx=".9"/><rect x="7.4" y="15.8" width="9.2" height="2.2" rx="1.1"/><rect x="6.2" y="18.8" width="11.6" height="2.2" rx="1.1"/></svg>',
  medal: '<svg viewBox="0 0 24 24"><rect x="3.4" y="13" width="4.6" height="7.4" rx="1.4" fill="#7A2FC9"/><rect x="9.7" y="9" width="4.6" height="11.4" rx="1.4" fill="#A855F7"/><rect x="16" y="5" width="4.6" height="15.4" rx="1.4" fill="#C9A2FF"/></svg>',
  news: '<svg viewBox="0 0 24 24"><circle cx="8.4" cy="8" r="3.1"/><path d="M3.1 19.6c0-2.9 2.4-5.3 5.3-5.3s5.3 2.4 5.3 5.3z"/><circle cx="16.7" cy="9.4" r="2.4"/><path d="M14.9 19.6c0-2.1 1.4-3.7 3.4-3.7 1.1 0 2.1.5 2.7 1.5v2.2z"/></svg>',
  crown: '<svg viewBox="0 0 24 24"><path d="M3.8 8.2l3.7 3.1L12 5.2l4.5 6.1 3.7-3.1-1.5 9.2a2.2 2.2 0 01-2.1 1.8H7.4a2.2 2.2 0 01-2.1-1.8z" fill="#A855F7"/><circle cx="12" cy="5.6" r="1.5" fill="#E3C7FF"/><path d="M8.6 16.4h6.8" stroke="#7A2FC9" stroke-width="1.4" stroke-linecap="round"/></svg>',
  gem: '<svg viewBox="0 0 24 24"><path d="M7.6 3.4h8.8L21 9.2 12 21 3 9.2z" fill="#4DC3F5"/><path d="M7.6 3.4L12 9.2H3z" fill="#9FE4FF"/><path d="M16.4 3.4L21 9.2h-9z" fill="#2FA8DC"/><path d="M12 9.2h4.6L12 21z" fill="#7FD6F7" opacity=".75"/></svg>',
  flame: '<svg viewBox="0 0 24 24"><path d="M12 2c1 4-2 5-2 8a2 2 0 004 0c0-1 0-2-1-3 3 1 5 4 5 7a6 6 0 11-12 0c0-5 4-7 6-12z" fill="#F7A81B"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="9" r="3.6" fill="#CFE4F7"/><path d="M4.5 20c0-4 3.4-6.2 7.5-6.2s7.5 2.2 7.5 6.2z" fill="#CFE4F7"/></svg>',
  book: '<svg viewBox="0 0 24 24"><rect x="4" y="3" width="16" height="18" rx="2.5" fill="#fff" opacity=".9"/><path d="M7.5 8h9M7.5 12h9M7.5 16h5.5" stroke="#A855F7" stroke-width="1.8" stroke-linecap="round"/></svg>',
  lock: '<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10" rx="2.6" fill="#6F6A7D"/><path d="M8.2 10.5V8a3.8 3.8 0 017.6 0v2.5" stroke="#6F6A7D" stroke-width="2.2" fill="none"/></svg>',
  star: '<svg viewBox="0 0 24 24"><path d="M12 3l2.6 5.6 6.1.7-4.5 4.2 1.2 6-5.4-3-5.4 3 1.2-6L3.3 9.3l6.1-.7z" fill="#fff"/></svg>',
  chestBig: '<svg viewBox="0 0 48 42"><rect x="4" y="17" width="40" height="21" rx="4" fill="#3B3548"/><path d="M4 22h40" stroke="#2A2533" stroke-width="2.5"/><rect x="20" y="22" width="8" height="10" rx="2" fill="#2A2533"/><path d="M10 17c0-4 3.4-6.6 7.4-6.6h13.2C34.6 10.4 38 13 38 17z" fill="#484154"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="#8A8496" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/></svg>',
  qchest: '<svg viewBox="0 0 48 42"><rect x="5" y="15" width="38" height="21" rx="4" fill="#F2C31D"/><path d="M5 20h38" stroke="#C99A0B" stroke-width="2"/><rect x="20" y="19" width="8" height="11" rx="2" fill="#8A6B0B"/><path d="M11 15c0-4 3-6.4 6.8-6.4h12.4C34 8.6 37 11 37 15z" fill="#FFD84D"/><circle cx="24" cy="24" r="2.4" fill="#FFF0A8"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5" stroke="#3FA9F5" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  cloud: '<svg viewBox="0 0 24 24"><path d="M7 18a4.5 4.5 0 010-9 5.5 5.5 0 0110.4 1.4A3.8 3.8 0 0117 18z" fill="#4DC3F5"/></svg>'
};

const tabbar = (on) => {
  const items = [['path','home','المسار'],['quests','trophy','المهام'],['board','medal','الترتيب'],['feed','news','الأصدقاء'],['gems','gem','الجواهر']];
  return '<nav class="tabbar" role="tablist" aria-label="التنقل الرئيسي">' + items.map(function(it){
    const id = it[0], ic = it[1], lab = it[2];
    return '<button class="tab' + (on === id ? ' on' : '') + '" role="tab" aria-selected="' + (on === id ? 'true' : 'false') + '" data-tab="' + id + '" aria-label="' + lab + '">' + T6[ic] + '<span class="tablbl">' + lab + '</span></button>';
  }).join('') + '</nav>';
};

function ensureCurriculum(){
  if (window.__CURRICULUM__ && window.__CURRICULUM__.units) return;
  if (window.__CURRICULUM__ && window.__CURRICULUM__.units) return;
  if (window.__CURR_LOADING__) return;
  const src = window.__CURR_SRC__;
  if (!src) return;
  window.__CURR_LOADING__ = true;
  const sc = document.createElement('script');
  sc.src = src;
  sc.async = true;
  sc.onload = function(){
    window.__CURR_LOADING__ = false;
    try { loadCurriculum(); if (typeof window.current === 'string') render(window.current); } catch(e){}
  };
  sc.onerror = function(){ window.__CURR_LOADING__ = false; };
  document.head.appendChild(sc);
}
function lessonTotal(){
  const n = (typeof contentLessons === 'function') ? contentLessons().length : 0;
  if (n > 0) return n;
  return (CUR && CUR.lessons) ? CUR.lessons.length : 20;
}
function tipSeen(k){ try { return localStorage.getItem('vio.tip.' + k) === '1'; } catch(e){ return true; } }
function tipMark(k){ try { localStorage.setItem('vio.tip.' + k, '1'); } catch(e){} }
function courseKey(){ return (state && state.lang) || 'en'; }
function saveCourseSnapshot(){
  try {
    const p = profileState(), key = courseKey();
    localStorage.setItem('vio.course.' + key, JSON.stringify({
      prog: progDone(), xp: p.xp || 0, lessons: p.lessons || 0, gems: p.gems == null ? 25 : p.gems,
      streak: p.streak || 0, bestStreak: p.bestStreak || 0, lastDay: p.lastDay || '', todayXp: p.todayXp || 0,
      mistakes: p.mistakes || [], mastery: masteryAll()
    }));
  } catch(e){}
}
function loadCourseSnapshot(key){
  try {
    const raw = JSON.parse(localStorage.getItem('vio.course.' + key) || 'null');
    const p = profileState();
    if (raw) {
      p.xp = raw.xp || 0; p.lessons = raw.lessons || 0; p.gems = raw.gems == null ? 25 : raw.gems;
      p.streak = raw.streak || 0; p.bestStreak = raw.bestStreak || 0; p.lastDay = raw.lastDay || '';
      p.todayXp = raw.todayXp || 0; p.mistakes = raw.mistakes || [];
      localStorage.setItem('violingo.progress', String(raw.prog || 0));
      localStorage.setItem('vio.mastery', JSON.stringify(raw.mastery || {}));
    } else {
      p.xp = 0; p.lessons = 0; p.streak = 0; p.todayXp = 0; p.mistakes = [];
      localStorage.setItem('violingo.progress', '0');
      localStorage.setItem('vio.mastery', '{}');
    }
    profileWrite(p);
  } catch(e){}
}
function switchCourse(next){
  const cur = courseKey();
  if (next === cur) return;
  saveCourseSnapshot();
  state.lang = next; save();
  loadCourseSnapshot(next);
  const p = profileState(); p.lang = next; p.course = next; profileWrite(p);
  toast('اتنقلت لكورس ' + next.toUpperCase() + ' — تقدّمك القديم محفوظ');
  go('path');
}
function progDone() {
  const q = DEV_MODE ? new URLSearchParams(location.search).get('prog') : null;
  const cap = lessonTotal();
  if (q !== null) return Math.max(0, Math.min(cap, Number(q) || 0));
  try { return Math.max(0, Math.min(cap, Number(localStorage.getItem('violingo.progress') || 0))); } catch (e) { return 0; }
}
function progBump() {
  try { localStorage.setItem('violingo.progress', String(Math.min(lessonTotal(), progDone() + 1))); } catch (e) {}
}


SCREENS.gems = () => {
  const p = profileState(), g = gemsGet(), st = liveStreak(), tx = todayXp(), goal = p.goal || 20, lessons = p.lessons || 0;
  const ACH = [
    {ok: lessons >= 1, ic: T6.trophy, t: 'أول درس', s: 'خلّص درس واحد'},
    {ok: st >= 3, ic: T6.flame, t: '3 أيام متتالية', s: 'وصّل ستريك 3 أيام'},
    {ok: lessons >= 5, ic: T6.check, t: '5 دروس', s: 'خلّص 5 دروس'},
    {ok: tx >= goal, ic: T6.gem, t: 'هدف اليوم', s: 'وصّل ' + goal + ' XP في يوم'}
  ];
  return `
  <div class="hubscroll">
    <div class="gemhead">
      <span class="gbig">${T6.gem}</span>
      <div class="gtxt"><b dir="ltr">${g}</b><small>جوهرة</small></div>
    </div>
    <div class="gstats">
      <div class="gstat"><span>${T6.flame}</span><b dir="ltr">${st}</b><small>ستريك</small></div>
      <div class="gstat"><span>${T6.trophy}</span><b dir="ltr">${tx}/${goal}</b><small>XP اليوم</small></div>
      <div class="gstat"><span>${T6.check}</span><b dir="ltr">${lessons}</b><small>دروس</small></div>
    </div>
    ${storeBlock()}
    <h2 class="gsec">إنجازاتك</h2>
    <div class="achgrid">
      ${ACH.map(a => `<div class="ach${a.ok ? ' ok' : ''}">
        <span class="aic">${a.ic}</span>
        <b>${a.t}</b>
        <small>${a.ok ? 'اتفتح' : a.s}</small>
        ${a.ok ? '' : '<span class="alock">' + T6.lock + '</span>'}
      </div>`).join('')}
    </div>
    <h2 class="gsec">إزاي تكسب جواهر</h2>
    <div class="grow"><span>${T6.check}</span><b>خلّص أي درس</b><i dir="ltr">+5</i></div>
    <div class="grow"><span>${T6.chest}</span><b>افتح صناديق المسار</b><i dir="ltr">+10</i></div>
    <button class="bluebtn" data-tab="path" style="margin:14px">كمّل درس</button>
    <button class="setrow" data-tab="subs" style="margin:0 14px 18px;width:calc(100% - 28px)">
      <span class="sic">${T6.crown}</span><span class="stx"><b>الاشتراكات</b><small>شوف خطط ڤيولينجو</small></span>
    </button>
  </div>
  ${tabbar('gems')}`;
};

/* مدة الدرس بتتحسب من عدد تمارينه: 20 ثانية للتمرين (نفس اللي مكتوب في التطبيق: 15 تمرين في 5 دقايق) */
const __LMIN = {};
function lessonMins(no){
  if (__LMIN[no] != null) return __LMIN[no];
  let n = 0;
  try { const p = (typeof contentPlan === 'function') ? contentPlan(no) : null; n = (p && p.length) || 0; } catch(e) { n = 0; }
  const m = n > 0 ? Math.max(1, Math.round(n * 20 / 60)) : 5;
  __LMIN[no] = m;
  return m;
}
SCREENS.path = () => {
  const done = progDone();
  const NODE = (i, off) => {
    const cls = i < done ? 'done' : (i === done ? 'cur' : 'lock');
    const inner = i < done ? T6.check : (i === done ? T6.star : T6.lock);
    const tip = i === done ? '<span class="tip">ابدأ</span>' : (i === done + 1 && state.lockTip === i ? '<span class="tip locktip">اتعلم الدرس اللي قبله الأول</span>' : '');
    const act = i === done ? 'data-begin' : (i < done ? 'data-replay="' + (i + 1) + '"' : 'data-locked="' + i + '"');
    const arrow = (i === done && !tipSeen('map')) ? '<span class="patip">هنا 👆</span>' : '';
    const mins = lessonMins(i + 1);
    return '<div class="prow' + (i === done ? ' has-tip' : '') + '">' + arrow + '<button type="button" class="pnode ' + cls + '" style="margin-right:' + off + '%" ' + act + ' aria-label="درس ' + (i + 1) + ' · ' + mins + ' دقايق">' + tip + inner + '<span class="pmin" aria-hidden="true">' + mins + ' د</span></button></div>';
  };
  const node = (cls, off, inner, attr) => '<div class="prow"><button type="button" class="pnode ' + cls + '" style="margin-right:' + off + '%" ' + (attr || '') + ' aria-label="صندوق مكافأة">' + inner + '</button></div>';
  const locked = (off) => node('lock', off, T6.lock);
  return '<div class="hubscroll">' +
    '<div class="sbar">' +
      '<div class="sgrp"><button class="ava" data-tab="settings" aria-label="الإعدادات">' + T6.user + '</button><span class="flag" dir="ltr">' + FLAGS.us + '</span><span>1</span></div>' +
      '<button class="sgrp sgrpbtn" data-tab="streak" aria-label="الستريك">' + liveStreak() + ' ' + T6.flame + '</button>' +
      '<button class="sgrp sgrpbtn" data-tab="gems" aria-label="القلوب: ' + heartsLeft() + ' من 5">' + heartsLeft() + ' ' + HEART + '</button>' +
      '<div class="sgrp">' + gemsGet() + ' ' + T6.gem + '</div>' +
    '</div>' +
    '<div class="quickrow">' +
    '<button class="placecard" data-placement-start aria-label="اختبار تحديد المستوى">' +
      '<span class="pct"><b>مش عارف تبدأ منين؟</b><small>اختبار سريع يحدد مستواك</small></span>' +
      '<span class="pcgo" aria-hidden="true">‹</span>' +
    '</button>' +
    (function(){
      const cp = cpReady();
      if (!cp) return '';
      if (!cp.ready) {
        return '<div class="cpcard locked" aria-disabled="true" aria-label="اختبار الوحدة ' + cp.index + ' — لسه مقفول">' +
          '<span class="cpi" aria-hidden="true">' + T6.lock + '</span>' +
          '<span class="pct"><b>اختبار الوحدة ' + cp.index + '</b><small>خلّص دروس الوحدة الأول (' + cp.done + '/' + cp.total + ')</small></span>' +
        '</div>';
      }
      return '<button class="cpcard" data-checkpoint="' + cp.id + '" aria-label="اختبار مراجعة الوحدة ' + cp.index + '">' +
        '<span class="cpi" aria-hidden="true">' + T6.medal + '</span>' +
        '<span class="pct"><b>اختبار الوحدة ' + cp.index + '</b><small>راجع كلمات «' + cp.title + '» واختبر نفسك</small></span>' +
        '<span class="pcgo" aria-hidden="true">‹</span>' +
      '</button>';
    })() +
    '</div>' +
    (function(){ if (contentUnits().length) return ''; const l = curLesson(progDone() + 1); const sub = l ? l.unitSubtitle : 'القسم 1، الوحدة 1'; const ttl = l ? l.unitTitle : 'قدم واقبل المشروبات'; return '<div class="unit"><span class="utx"><small>' + sub + '</small><b>' + ttl + '</b></span><span class="uic">' + T6.book + '</span></div>'; })() +
    (function(){
      const p = profileState(), g = (p.goal || 20), t = todayXp();
      const doneToday = t >= g;
      const extra = Math.max(0, t - g);
      const cells = Math.max(1, Math.ceil(g / 5));
      const filled = Math.min(cells, Math.floor(Math.min(t, g) / 5));
      const near = !doneToday && (g - t) <= 5 && t > 0;
      let txt;
      if (doneToday) txt = 'هدف النهاردة خلص ✅' + (extra > 0 ? ' — النهاردة <span dir="ltr">+' + t + ' XP</span>' : '');
      else if (g - t <= 10) txt = 'فاضل درس واحد وهدفك يخلص';
      else txt = 'هدف النهاردة: <bdi dir="ltr">' + t + '</bdi> من <bdi dir="ltr">' + g + ' XP</bdi>';
      let bars = '';
      for (let i = 0; i < cells; i++) bars += '<i class="' + (i < filled ? 'on' : '') + '"></i>';
      return '<div class="goalcard' + (doneToday ? ' done' : '') + (near ? ' near' : '') + '">' +
        '<span class="gico">' + (doneToday ? T6.check : T6.flame) + '</span>' +
        '<span class="gtx">' + txt + '</span>' +
        '<span class="gbar seg">' + bars + '</span></div>';
    })() +
    (function(){
      const left = Number(profileState().boostUntil || 0) - Date.now();
      if (left <= 0) return '';
      const m = Math.floor(left / 60000), sec = Math.floor((left % 60000) / 1000);
      return '<div class="boostchip" data-boost>' + T6.star + ' XP مضاعف · <b dir="ltr">' + m + ':' + (sec < 10 ? '0' : '') + sec + '</b></div>';
    })() +
    (function(){ const n = wrongStore().length; return n ? '<button class="reviewcard" data-tab="review"><span class="rvic">' + T6.check + '</span><span class="rvt"><b>راجع أخطاءك</b><small>' + n + ' كلمة محتاجة مراجعة</small></span></button>' : ''; })() +
    ((tipSeen('map') || (profileState().lessons || 0) > 0) ? '' : '<div class="maptip"><b>دي خريطة طريقك 🗺️</b><span>كل دايرة درس 5 دقايق. الدرس الأول مفتوح، دوس عليه.</span><button class="maptipx" data-tipmap>تمام</button></div>') +
    '<div class="levelnote">مستواك A1 · بتتقن ' + masteredCount() + ' كلمة</div>' +
    weekStrip() +
    (function(){
      const p = profileState();
      const brokeToday = p.brokeDay === dayKey(new Date()) && Number(p.brokeFrom || 0) > 1 && p.brokeSeen !== dayKey(new Date());
      const broken = brokeToday || (p.lastDay && p.lastDay !== dayKey(new Date()) && p.lastDay !== yesterdayKey() &&
                     p.lastDay !== dayBeforeYesterdayKey() && (p.streak || 0) > 0 && p.brokeSeen !== dayKey(new Date()));
      if (broken) {
        try { const pp = profileState(); pp.brokeSeen = dayKey(new Date()); profileWrite(pp); } catch(e){}
        const lostN = brokeToday ? Number(p.brokeFrom || 0) : Number(p.streak || 0);
        return '<div class="broke">' + T6.flame + '<span>ستريكك (' + lostN + ' يوم) اتكسر — ابدأ سلسلة جديدة بدرس النهاردة</span></div>';
      }
      if (p.lastDay === yesterdayKey() && todayXp() === 0 && liveStreak() > 0) {
        return '<div class="riskbar"><span>' + T6.flame + '</span>درس واحد النهاردة وستريكك (' + liveStreak() + ') بيكمل</div>';
      }
      return '';
    })() +
    '<button class="storycard" data-story><span class="scic">' + T6.book + '</span>' +'<span class="sctx"><b>قصة اليوم</b><small>' + storyToday().title + ' · 3 دقايق</small></span>' +'<span class="scgo">اقرأ</span></button>' +
    '<div class="pathmap">' +
      '<img class="ghost" src="img-vio1.webp" width="192" height="173" alt="" style="width:96px;right:-8px;top:210px">' +
      '<img class="ghost" src="img-vio3.webp" width="208" height="230" alt="" style="width:104px;left:-14px;top:390px">' +
      (function(){
        const units = contentUnits();
        if (!units.length) {
          try { ensureCurriculum(); } catch(e){}
          return '<div class="pathload"><span class="spin"></span><b>بنجهّز الدروس…</b></div>';
        }
        const offs = [16, -14, -16, 14];
        let gi = 0, html = '';
        units.forEach(function(u, ui){
          const lessons = u.lessons || [];
          const uStart = gi, uLen = lessons.length;
          const uDone = Math.max(0, Math.min(uLen, done - uStart));
          const uState = uDone >= uLen ? ['done', 'خلصتها'] : (uDone > 0 || done === uStart ? ['now', uDone + '/' + uLen] : ['locked', 'مقفولة']);
          html += '<div class="unit ' + uState[0] + '"><span class="utx"><small>الوحدة ' + (ui + 1) + ' · ' + uLen + ' دروس</small><b>' + (u.title_ar || u.title_en || '') + '</b></span><span class="ustat">' + (uState[0] === 'locked' ? '\uD83D\uDD12 ' : '') + uState[1] + '</span><span class="uic">' + T6.book + '</span></div>';
          if (u.goal_ar) html += '<div class="ugoal">' + u.goal_ar + '</div>';
          lessons.forEach(function(ls, li){
            const i = gi++;
            html += NODE(i, offs[li % offs.length]);
          });
          const claimed = (profileState().claimed || []).indexOf(ui + 1) >= 0;
          const chestOpen = uDone >= uLen;
          html += '<div class="prow"><button type="button" class="pnode chest' + (claimed ? ' opened' : '') + (chestOpen ? '' : ' lock') + '" style="margin-right:-6%" ' + (claimed ? 'data-chest-done aria-label="صندوق اتفتح"' : 'data-chest="' + (ui + 1) + '" aria-label="صندوق مكافأة"') + '>' + (claimed ? T6.check : T6.chestBig) + '</button></div>';
        });
        return html;
      })() +
    '</div>' +
  '</div>' + tabbar('path');
};


/* ===== قصة اليوم (Story) — ٧ قصص، واحدة كل يوم ===== */
const STORIES = [
  { title: 'في الكافيه', lines: [
      {who:'vio',  en:'Hello! Welcome to the café.',            ar:'أهلًا! مرحبًا بيك في الكافيه.'},
      {who:'nour', en:'Thank you. Can I have a coffee, please?', ar:'شكرًا. ممكن قهوة من فضلك؟'},
      {who:'vio',  en:'Sure. Small or large?',                   ar:'أكيد. صغيرة ولا كبيرة؟'},
      {who:'nour', en:'Large, please. And some water.',          ar:'كبيرة من فضلك. وميّة كمان.'}
    ], q:'إيه اللي طلبه نور؟', opts:[{t:'قهوة وميّة',ok:true},{t:'شاي وسكر',ok:false},{t:'عصير ولبن',ok:false}],
    gap:{ en:'Can I have a ___, please?', answer:'coffee', opts:['coffee','bread','ticket'], ar:'ممكن قهوة من فضلك؟' } },
  { title: 'أول يوم في الشغل', lines: [
      {who:'vio',  en:'Good morning! Are you new here?',         ar:'صباح الخير! إنت جديدة هنا؟'},
      {who:'nour', en:'Yes. My name is Nour. I am an engineer.',  ar:'أيوه. اسمي نور. أنا مهندسة.'},
      {who:'vio',  en:'Welcome. Your desk is near the window.',   ar:'أهلًا بيك. مكتبك جنب الشباك.'},
      {who:'nour', en:'Thank you. What time is the break?',       ar:'شكرًا. الاستراحة الساعة كام؟'}
    ], q:'نور بتشتغل إيه؟', opts:[{t:'مهندسة',ok:true},{t:'مدرّسة',ok:false},{t:'دكتورة',ok:false}],
    gap:{ en:'I am an ___.', answer:'engineer', opts:['engineer','apple','evening'], ar:'أنا مهندسة.' } },
  { title: 'في السوق', lines: [
      {who:'vio',  en:'How much is this bag?',                   ar:'الشنطة دي بكام؟'},
      {who:'nour', en:'It is two hundred pounds.',               ar:'ميتين جنيه.'},
      {who:'vio',  en:'It is too expensive. Is there a discount?', ar:'غالية أوي. فيه خصم؟'},
      {who:'nour', en:'Yes, ten percent. Do you want it?',       ar:'أيوه، عشرة في المية. عايزها؟'}
    ], q:'الشنطة بكام؟', opts:[{t:'ميتين جنيه',ok:true},{t:'مية جنيه',ok:false},{t:'خمسين جنيه',ok:false}],
    gap:{ en:'It is too ___.', answer:'expensive', opts:['expensive','early','clean'], ar:'غالية أوي.' } },
  { title: 'رحلة لبورسعيد', lines: [
      {who:'vio',  en:'I want a ticket to Port Said, please.',   ar:'عايز تذكرة لبورسعيد من فضلك.'},
      {who:'nour', en:'One way or return?',                      ar:'ذهاب فقط ولا ذهاب وعودة؟'},
      {who:'vio',  en:'Return. The train leaves at eight.',      ar:'ذهاب وعودة. القطر بيقوم الساعة تمانية.'},
      {who:'nour', en:'Here is your ticket. Have a good trip!',  ar:'اتفضل تذكرتك. رحلة سعيدة!'}
    ], q:'القطر بيقوم الساعة كام؟', opts:[{t:'تمانينة',ok:true},{t:'سبعة',ok:false},{t:'عشرة',ok:false}],
    gap:{ en:'I want a ___ to Port Said.', answer:'ticket', opts:['ticket','pillow','salad'], ar:'عايز تذكرة لبورسعيد.' } },
  { title: 'في الفندق', lines: [
      {who:'vio',  en:'Good evening. I have a reservation.',     ar:'مساء الخير. عندي حجز.'},
      {who:'nour', en:'What is your name, please?',              ar:'اسمك إيه لو سمحت؟'},
      {who:'vio',  en:'Ali. A single room for two nights.',      ar:'علي. أوضة فردية لليلتين.'},
      {who:'nour', en:'Your key is 204. Breakfast is at seven.', ar:'مفتاحك 204. الفطار الساعة سبعة.'}
    ], q:'علي حجز كام ليلة؟', opts:[{t:'ليلتين',ok:true},{t:'ليلة واحدة',ok:false},{t:'ثلاث ليالي',ok:false}],
    gap:{ en:'I have a ___.', answer:'reservation', opts:['reservation','discount','minute'], ar:'عندي حجز.' } },
  { title: 'يوم في البيت', lines: [
      {who:'vio',  en:'Good morning. What do you eat for breakfast?', ar:'صباح الخير. بتاكل إيه في الفطار؟'},
      {who:'nour', en:'Bread, cheese and tea.',                   ar:'عيش وجبنة وشاي.'},
      {who:'vio',  en:'I drink milk. My room is clean today.',    ar:'أنا بشرب لبن. أوضتي نضيفة النهاردة.'},
      {who:'nour', en:'Good. Let us study English at six.',       ar:'كويس. ندرس إنجليزي الساعة ستة.'}
    ], q:'نور بتاكل إيه في الفطار؟', opts:[{t:'عيش وجبنة وشاي',ok:true},{t:'لبن وقهوة',ok:false},{t:'أرز وسمك',ok:false}],
    gap:{ en:'Bread, cheese and ___.', answer:'tea', opts:['tea','key','bus'], ar:'عيش وجبنة وشاي.' } },
  { title: 'أصدقاء جداد', lines: [
      {who:'vio',  en:'Hello! How are you today?',               ar:'أهلًا! إزيك النهاردة؟'},
      {who:'nour', en:'I am fine, thank you. And you?',           ar:'أنا كويس، شكرًا. وإنت؟'},
      {who:'vio',  en:'I am happy. This is my sister Mona.',      ar:'أنا مبسوط. دي أختي منى.'},
      {who:'nour', en:'Nice to meet you, Mona. Welcome!',         ar:'فرصة سعيدة يا منى. أهلًا بيكي!'}
    ], q:'مين منى؟', opts:[{t:'أخت فيو',ok:true},{t:'صاحبة نور',ok:false},{t:'مدرّسة',ok:false}],
    gap:{ en:'Nice to ___ you.', answer:'meet', opts:['meet','pay','walk'], ar:'فرصة سعيدة.' } }
];
function dayNumber(){ return Math.floor(Date.now() / 86400000); }
function storyToday(){ return STORIES[dayNumber() % STORIES.length]; }
let storyPick = null;
let storyGap = null;

SCREENS.story = () => {
  const STORY = storyToday();
  const lines = STORY.lines.map(function(l, i){
    const isVio = l.who === 'vio';
    const av = '<span class="stav' + (isVio ? ' stvio' : '') + '">' + (isVio ? '<img src="img-vio4.webp" alt="">' : '<span class="nur">ن</span>') + '</span>';
    const bub = '<div class="stbub">' +
        '<div class="stwho">' + (isVio ? 'فيو' : 'نور') + '</div>' +
        '<div class="sten" dir="ltr">' + l.en + '</div>' +
        '<div class="starn">' + l.ar + '</div>' +
      '</div>';
    const spk2 = '<button class="stsay" type="button" data-say="' + l.en.replace(/"/g,'&quot;') + '" aria-label="اسمع الجملة">' + SPK + '</button>';
    return '<div class="stline' + (isVio ? ' stvio' : '') + '">' + (isVio ? bub + spk2 + av : av + bub + spk2) + '</div>';
  }).join('');
  const opts = STORY.opts.map(function(o, i){
    const sel = storyPick === i;
    const cls = 'stopt' + (sel ? (o.ok ? ' good' : ' bad') : '');
    return '<button class="' + cls + '" data-story-opt="' + i + '">' + o.t + '</button>';
  }).join('');
  const fb = storyPick === null ? '' :
    '<div class="stfb ' + (STORY.opts[storyPick].ok ? 'good' : 'bad') + '">' +
      (STORY.opts[storyPick].ok ? 'صح! ' + STORY.opts[storyPick].t + ' هي الإجابة الصح.' : 'لأ، راجع الحوار تاني…') + '</div>';
  const gapOpts = STORY.gap.opts.map(function(w){
    const cls = 'stopt' + (storyGap === w ? (w === STORY.gap.answer ? ' good' : ' bad') : '');
    return '<button class="' + cls + '" data-gap="' + w + '" dir="ltr">' + w + '</button>';
  }).join('');
  const gapFb = storyGap === null ? '' :
    '<div class="stfb ' + (storyGap === STORY.gap.answer ? 'good' : 'bad') + '">' +
      (storyGap === STORY.gap.answer ? 'تمام! الكلمة الناقصة: ' + STORY.gap.answer : 'لأ، الصح: ' + STORY.gap.answer) + '</div>';
  return '<div class="hubscroll">' +
    '<div class="sthead"><button class="stback" data-tab="path" aria-label="رجوع">' + ICONS.close + '</button>' +
      '<div class="sttitle"><small>قصة اليوم</small><b>' + STORY.title + '</b></div></div>' +
    '<div class="stscene">' + lines + '</div>' +
    '<div class="stq">' +
      '<div class="stqt">' + STORY.q + '</div>' +
      '<div class="stopts">' + opts + '</div>' + fb +
      '<div class="stqt" style="margin-top:14px">كمّل الجملة</div>' +
      '<div class="stgap" dir="ltr">' + STORY.gap.en.replace('___', '<b>___</b>') + '</div>' +
      '<div class="starn" style="text-align:center;margin-bottom:8px">' + STORY.gap.ar + '</div>' +
      '<div class="stopts">' + gapOpts + '</div>' + gapFb +
    '</div>' +
    '<button class="bluebtn" data-tab="path" style="margin:16px">كمّل المسار</button>' +
  '</div>' + tabbar('path');
};

SCREENS.quests = () => { const tx = todayXp(), g = (profileState().goal || 20), pct = Math.min(100, Math.round(tx / g * 100)); return `
  <div class="hubscroll">
    <div class="qhead">
      <div class="qt"><h1>المسابقات</h1><p>أكمل المسابقات للحصول على جوائزنا</p></div>
      <img src="img-vio4.webp" alt="فيو">
    </div>
    <div class="qbody">
      <div class="qtop"><span class="clk">${T6.clock}<span>4 س</span></span><span>المسابقة اليومية</span></div>
      <div class="qmid"><span class="qtitle">احصل على 10 XP</span><span>${T6.qchest}</span></div>
      <div class="qbar"><i style="width:${pct}%"></i><b dir="ltr">${Math.min(tx, g)} / ${g}</b></div>
    </div>
  </div>
  ${tabbar('quests')}`; };

const MEDAL = (n, c1, c2) => '<span class="md" style="background:' + c1 + ';color:' + c2 + '">' + n + '</span>';
const FACE = (hair, skin, extra) => '<svg class="av" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="' + skin + '"/><path d="M4.2 11.4C4.6 6.6 8 4 12 4s7.4 2.6 7.8 7.4c-2.2-1.6-5-2.6-7.8-2.6s-5.6 1-7.8 2.6z" fill="' + hair + '"/><circle cx="9.2" cy="13.6" r="1.05" fill="#2A2033"/><circle cx="14.8" cy="13.6" r="1.05" fill="#2A2033"/>' + (extra || '') + '</svg>';

SCREENS.board = () => `
  <div class="hubscroll" style="display:flex;flex-direction:column">
    <div class="boardwrap">
      <div class="lcard">
        <div class="lrow"><span class="nm"></span>${FACE('#B06BE8', '#F7C8A0')}${MEDAL(1, '#F5C542', '#FFE08A')}<span class="llock">${T6.lock}</span></div>
        <div class="lrow me"><span class="nm">أنت</span>${FACE('#2E2A38', '#8ED2F0', '<path d="M7.6 12.6h8.8" stroke="#B563FF" stroke-width="1.6"/><circle cx="9.6" cy="12.6" r="1.9" fill="#B563FF" opacity=".55"/><circle cx="14.4" cy="12.6" r="1.9" fill="#B563FF" opacity=".55"/>')}${MEDAL(2, '#C9CFD6', '#EDF1F5')}<b class="lxp" dir="ltr">${todayXp()} XP</b></div>
        <div class="lrow"><span class="nm"></span>${FACE('#F0A23C', '#F7C8A0')}${MEDAL(3, '#C97B3C', '#E8A76A')}<span class="llock">${T6.lock}</span></div>
      </div>
      <p class="boardtxt">تنافس مع غيرك من المتعلمين على لوائح المتصدرين!</p>
    </div>
  </div>
  <div class="boardbtns">
    <div class="locknote">${T6.lock}<span>لوحة المتصدرين محتاجة حساب — ومش مطلوبة عشان تتعلّم</span></div>
    <button class="bluebtn" data-tab="path">ابدأ التعلّم</button>
  </div>
  ${tabbar('board')}`;

SCREENS.feed = () => `
  <div class="hubscroll">
    <div class="feedhead">الموجز</div>
    <div class="fcard"><p>مفيش أصدقاء عندك لسه — ضيف صاحبك من شاشة الحساب وهتشوف تقدمه هنا.</p><span class="fico">${T6.cloud}</span></div>
    <div class="fblue">
      <div class="frow"><h2>ضيف أصدقاء عشان تشوف تقدمهم وتتحداهم</h2><span class="fava">${T6.user}</span></div>
      <button data-tab="login">الحساب والأصدقاء</button>
    </div>
    <div class="ftip"><b>نصيحة اليوم</b><p>بعد كل درس اضغط «راجع الأخطاء» — أسرع طريقة تثبت الكلمات الجديدة.</p></div>
    <p class="ftxt">مرحبًا بك في موجز الأخبار! سيسمح لك هنا بالاحتفال بإنجازات أصدقائك، والاطلاع على تحديثات المنتجات، أحدث نصائح التعلّم، وغيرها الكثير.</p>
  </div>
  ${tabbar('feed')}`;

const SINF = '<svg viewBox="0 0 48 40"><ellipse cx="24" cy="22" rx="15" ry="12" fill="#8B2DE5"/><ellipse cx="24" cy="22" rx="9" ry="7" fill="#4DC3F5" opacity=".55"/><path d="M20 17c-3 1-4 4-3 6M28 17c3 1 4 4 3 6" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M12 10l-3-3M36 10l3-3M24 6V2" stroke="#4DC3F5" stroke-width="2.2" stroke-linecap="round"/></svg>';
const SFAM = '<svg viewBox="0 0 48 40"><circle cx="15" cy="16" r="8" fill="#F0A23C"/><circle cx="15" cy="13" r="6" fill="#F7C8A0"/><circle cx="31" cy="20" r="7" fill="#B06BE8"/><circle cx="31" cy="17" r="5.2" fill="#F7C8A0"/><path d="M4 36c0-6 5-9 11-9s11 3 11 9z" fill="#F0A23C"/><path d="M22 36c0-5 4-7.5 9-7.5s9 2.5 9 7.5z" fill="#B06BE8"/><circle cx="39" cy="12" r="7" fill="#3FA9F5"/><text x="39" y="15" font-size="8" font-weight="700" text-anchor="middle" fill="#fff" font-family="sans-serif">4+</text></svg>';
const SLITE = '<svg viewBox="0 0 48 40"><rect x="8" y="6" width="26" height="28" rx="5" fill="#F06BA8" transform="rotate(-14 21 20)"/><text x="21" y="24" font-size="12" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif" transform="rotate(-14 21 20)">2x</text></svg>';

const SCARD = (o) => `
  <div class="scard">
    ${o.top ? '<div class="grad"><span>' + o.top + '</span></div>' : ''}
    <div class="sin">
      <div class="stop">
        <div style="flex:1">
          <h3>${o.name}</h3>
          <ul>${o.feat.map(f => '<li>' + T6.check + '<span>' + f + '</span></li>').join('')}</ul>
        </div>
        <span class="sicon">${o.icon}</span>
      </div>
    </div>
    <div class="sfree">${T6.check}<span>مفتوح لك مجانًا</span></div>
  </div>`;

SCREENS.subs = () => `
  <div class="hubscroll">
    <div class="soonwrap">
      <img class="soonbird" src="img-vio2.webp" alt="فيو">
      <h1>الاشتراكات قريبًا</h1>
      <p>بنحضّر نسخة «سوبر» تفتح طاقة أكتر ومراجعة أذكى — كل حاجة في التطبيق دلوقتي مفتوحة مجانًا.</p>
      <div class="sooncard">
        <b>كل الميزات مفتوحة لك مجانًا</b>
        <small>دروس كاملة، قصص، مراجعة أخطاء، ومسار مش محدود</small>
      </div>
      <button class="vbtn" data-tab="path" style="margin:0 18px">رجوع للمسار</button>
    </div>
  </div>
  ${tabbar('subs')}`;

ORDER.push('path','quests','board','feed','subs','gems','story','review','streak');
document.addEventListener('click', e => {
  const tb = e.target.closest('[data-tab]');
  if (tb) { sfxTap(); go(tb.dataset.tab); return; }
  if (e.target.closest('[data-begin]')) { sfxTap(); lessonState.no = Math.min(lessonTotal(), progDone() + 1); go('lesson'); return; }
  const rp = e.target.closest('[data-replay]');
  if (rp) {
    sfxTap();
    /* الرقم هنا واحد-بمبدأ (1 = أول درس). الصفر معناها «مفيش رقم» مش درس رقم صفر */
    const _rn = Number(rp.dataset.replay);
    const _prevNo = lessonState.no;
    lessonState.no = (_rn >= 1 && _rn <= lessonTotal()) ? _rn : _prevNo;
    window.__OPEN_NO = 1;
    startLesson();
    toast('هتعيد الدرس ده من الأول');
    go('lesson');
    return;
  }
  if (e.target.closest('[data-locked]')) { sfxTap(); toast('اتعلم الدرس اللي قبله الأول'); return; }
  const chest = e.target.closest('[data-chest]');
  if (chest) {
    const i = Number(chest.dataset.chest), done = progDone();
    const units = contentUnits();
    const unitDone = units.length ? (i >= 1 && i <= units.length ? done >= units.slice(0, i).reduce(function(a,u){ return a + (u.lessons || []).length; }, 0) : false) : (i < done);
    if (unitDone) {
      const p = profileState(); p.claimed = p.claimed || [];
      if (p.claimed.indexOf(i) >= 0) { sfxTap(); toast('خدت مكافأة الصندوق ده قبل كده'); return; }
      p.claimed.push(i); p.gems = (p.gems == null ? 25 : p.gems) + 10; profileWrite(p);
      sfxComplete(); toast('+10 جواهر من الصندوق'); render('path'); return;
    }
    sfxTap(); toast('الصندوق بيفتح لما تخلّص الدروس اللي قبله'); return;
  }
}, true);

/* ===== الإعدادات/الحساب/المهام/الأصدقاء/الدوري (مستعادة) ===== */
const SET_KEY = 'violingo.settings';
const DEF_SET = {sound:true, music:true, theme:'dark', notif:true, name:''};
function settingsGet(){
  try { return Object.assign({}, DEF_SET, JSON.parse(localStorage.getItem(SET_KEY) || '{}') || {}); }
  catch (e) { return Object.assign({}, DEF_SET); }
}
function settingsWrite(v){ try { localStorage.setItem(SET_KEY, JSON.stringify(v)); } catch (e) {} }
function applyTheme(){ try { document.body.classList.toggle('light', settingsGet().theme === 'light'); } catch (e) {} }

function weekKey(){
  const d = new Date(), one = new Date(d.getFullYear(), 0, 1);
  const w = Math.ceil((((d - one) / 86400000) + one.getDay() + 1) / 7);
  return d.getFullYear() + '-W' + w;
}
function weekXp(){ const p = profileState(); return p.wk === weekKey() ? (p.wxp || 0) : 0; }
function weekAdd(n){
  const p = profileState();
  if (p.wk !== weekKey()) { p.wk = weekKey(); p.wxp = 0; }
  p.wxp = (p.wxp || 0) + n; profileWrite(p);
}
function questData(){
  const p = profileState(), t = dayKey(new Date());
  if (!p.qd || p.qd.day !== t) { p.qd = {day:t, lessons:0, speak:0, perfect:0, chest:false}; profileWrite(p); }
  return p.qd;
}
function questBump(k){
  const p = profileState(), t = dayKey(new Date());
  if (!p.qd || p.qd.day !== t) p.qd = {day:t, lessons:0, speak:0, perfect:0, chest:false};
  p.qd[k] = (p.qd[k] || 0) + 1; profileWrite(p);
}
function questList(){
  const q = questData();
  return [
    {id:'xp',      t:'اكسب 20 XP النهارده',      ic:T6.star,   need:20, got:todayXp(),       rew:'5 جواهر'},
    {id:'lessons', t:'خلّص درسين',                ic:T6.book,   need:2,  got:q.lessons || 0,  rew:'10 XP'},
    {id:'speak',   t:'اتكلم 3 مرات',              ic:T6.paw,    need:3,  got:q.speak || 0,    rew:'5 جواهر'},
    {id:'perfect', t:'درس من غير ولا غلطة',       ic:T6.trophy, need:1,  got:q.perfect || 0,  rew:'10 جواهر'}
  ];
}
function questsDone(){ return questList().every(function(x){ return x.got >= x.need; }); }
function claimQuestChest(){
  const q = questData();
  if (q.chest) { sfxTap(); toast('خدت صندوق النهارده خلاص'); return; }
  if (!questsDone()) { sfxTap(); toast('خلّص المهام الأربعة الأول'); return; }
  const p = profileState();
  if (!p.qd || p.qd.day !== q.day) p.qd = {day:q.day, lessons:0, speak:0, perfect:0, chest:false};
  p.qd.chest = true;
  p.gems = (p.gems == null ? 25 : p.gems) + 25;
  p.chestDay = q.day; profileWrite(p);
  sfxComplete(); toast('+25 جوهرة من صندوق المهام'); render('quests');
}

const SOC_KEY = 'violingo.social';
function socGet(){ try { return Object.assign({friends:null}, JSON.parse(localStorage.getItem(SOC_KEY) || '{}') || {}); } catch (e) { return {friends:null}; } }
function socWrite(o){ try { localStorage.setItem(SOC_KEY, JSON.stringify(o)); } catch (e) {} }
function friendsList(){
  const o = socGet();
  return Array.isArray(o.friends) ? o.friends : [];
}
function addFriend(){
  const inp = document.getElementById('fadd-in');
  const v = inp && inp.value ? inp.value.trim() : '';
  if (!v) { sfxTap(); toast('اكتب اسم صاحبك الأول'); return; }
  const o = socGet(), list = friendsList();
  if (list.filter(function(f){ return f.n === v; }).length) { sfxTap(); toast('الصاحب ده موجود عندك'); return; }
  list.push({n:v, xp:0}); o.friends = list; socWrite(o);
  sfxCorrect(); toast('اتضاف ' + v + ' لأصدقائك'); render('feed');
}

const LG_NAMES = ['ياسمين', 'عمر', 'مريم', 'كريم', 'سلمى', 'أحمد', 'نور', 'هبة', 'زياد'];
function leagueRows(){
  const seed = weekKey();
  const rows = LG_NAMES.map(function(n, i){
    return {n:n, xp: 15 + ((i * 43 + seed.length * 17) % 155), me:false};
  });
  rows.push({n:(settingsGet().name || 'أنت'), xp: weekXp(), me:true});
  rows.sort(function(a, b){ return b.xp - a.xp; });
  return rows;
}
function leagueLeft(){
  const now = new Date(), end = new Date(now);
  const days = (7 - now.getDay()) % 7;
  end.setDate(now.getDate() + days); end.setHours(0, 0, 0, 0);
  if (end <= now) end.setDate(end.getDate() + 7);
  const ms = end - now;
  return {d: Math.floor(ms / 86400000), h: Math.floor(ms / 3600000) % 24, m: Math.floor(ms / 60000) % 60};
}
function leagueClock(){
  const el = document.getElementById('lgtime'); if (!el) return;
  const l = leagueLeft();
  el.textContent = l.d + ' يوم و ' + l.h + ' ساعة';
}

const TGL = function(on){
  return '<span class="tgl' + (on ? ' on' : '') + '"><i></i></span>';
};

SCREENS.board = function(){
  const rows = leagueRows(), my = weekXp(), left = leagueLeft();
  const body = rows.map(function(r, i){
    const rank = i + 1;
    const zone = rank <= 3 ? ' up' : (rank > rows.length - 3 ? ' down' : '');
    return '<div class="lgrow' + (r.me ? ' me' : '') + zone + '">' +
      '<span class="lgrk">' + rank + '</span>' +
      '<span class="lgav">' + FACE(r.me ? '#2E2A38' : ['#B06BE8', '#F0A23C', '#4DC3F5', '#F06BA8'][i % 4], '#F7C8A0') + '</span>' +
      '<span class="lgnm">' + r.n + '</span>' +
      '<b class="lgxp" dir="ltr">' + r.xp + ' XP</b>' +
      (rank <= 3 ? '<span class="lgup">' + T6.star + '</span>' : '') +
    '</div>';
  }).join('');
  return '<div class="hubscroll">' +
    '<div class="lghead">' +
      '<div class="lgt"><h1>دوري البنفسج</h1><p>أفضل 3 بيترقوا · آخر 3 بيهبطوا</p></div>' +
      '<span class="lgmedal">' + T6.medal + '</span>' +
    '</div>' +
    '<div class="lgtimecard">' + T6.clock + '<span>باقي على نهاية الدوري</span><b id="lgtime">' + left.d + ' يوم و ' + left.h + ' ساعة</b></div>' +
    '<div class="lglist">' + body + '</div>' +
    '<div class="lgfoot">' + T6.star + '<span>اكسب XP من الدروس عشان تطلع فوق. دوري جديد كل أسبوع.</span></div>' +
  '</div>' + tabbar('board');
};

SCREENS.feed = function(){
  const list = friendsList().slice().sort(function(a, b){ return b.xp - a.xp; });
  const me = weekXp();
  const rank = list.filter(function(f){ return f.xp > me; }).length + 1;
  const rows = list.map(function(f, i){
    return '<div class="frrow">' +
      '<span class="frrk">' + (i + 1) + '</span>' +
      '<span class="frav">' + FACE(['#B06BE8', '#F0A23C', '#4DC3F5', '#F06BA8', '#C9A2FF'][i % 5], '#F7C8A0') + '</span>' +
      '<span class="frnm">' + f.n + '<small dir="ltr">' + f.xp + ' XP</small></span>' +
      '<button class="frch" data-challenge="' + f.n + '">تحدي</button>' +
    '</div>';
  }).join('');
  return '<div class="hubscroll">' +
    '<div class="frhead"><div><h1>الأصدقاء</h1><p>أنت رقم ' + rank + ' بين أصحابك</p></div><span class="frav big">' + T6.user + '</span></div>' +
    '<div class="fadd"><input id="fadd-in" placeholder="اسم صاحبك…" autocomplete="off"><button data-friend-add>إضافة</button></div>' +
    '<div class="frlist">' + rows + '</div>' +
    '<div class="fcard"><p>ابعت تحدي ودّي وصاحبك هيشوفه في موجزه</p><span class="fico">' + T6.bubble + '</span></div>' +
    '<div class="ftip"><b>نصيحة اليوم</b><p>بعد كل درس اضغط «راجع الأخطاء» — أسرع طريقة تثبت الكلمات الجديدة.</p></div>' +
  '</div>' + tabbar('feed');
};

SCREENS.settings = function(){
  const st = settingsGet(), p = profileState();
  const row = function(attr, ic, t, sub, right){
    return '<button class="setrow" ' + attr + '><span class="sic">' + ic + '</span><span class="stx">' + t + (sub ? '<small>' + sub + '</small>' : '') + '</span>' + (right || '') + '</button>';
  };
  return '<div class="hubscroll">' +
    '<div class="sethead"><button class="setback" data-tab="path" aria-label="رجوع">' + ICONS.arrow + '</button><h1>الإعدادات</h1></div>' +
    '<div class="setprof"><span class="sav">' + T6.user + '</span><div><b>' + (st.name || 'متعلم ڤيولينجو') + '</b><small><span dir="ltr">' + (p.xp || 0) + ' XP</span> · ' + (p.lessons || 0) + ' دروس</small></div></div>' +
    '<h2 class="gsec">الصوت</h2>' +
    row('data-tog="sound"', T6.bubble, 'المؤثرات الصوتية', 'نغمات الصح والغلط والنقر', TGL(st.sound)) +
    '<h2 class="gsec">الشكل</h2>' +
    '<div class="setrow"><span class="sic">' + T6.star + '</span><span class="stx">المظهر<small>داكن أو فاتح</small></span>' +
      '<span class="seg"><button class="' + (st.theme !== 'light' ? 'on' : '') + '" data-theme="dark">داكن</button><button class="' + (st.theme === 'light' ? 'on' : '') + '" data-theme="light">فاتح</button></span></div>' +
    '<h2 class="gsec">الحساب</h2>' +
    row('data-tog="notif"', T6.news, 'الإشعارات', 'تذكير يومي بالدرس', TGL(st.notif)) +
    row('data-tab="courses"', T6.book, 'لغة الكورس', 'الإنجليزية · متحدثي العربية', '') +
    row('data-logout', T6.user, 'تسجيل الخروج', 'هتفضل مسجل على الجهاز ده', '') +
    row('data-delacc', T6.lock, 'حذف الحساب', 'يمسح كل تقدمك نهائيًا', '') +
    '<p class="setnote">ڤيولينجو نسخة محلية شغالة من غير سيرفر — بياناتك محفوظة على جهازك بس.</p>' +
  '</div>';
};

SCREENS.login = function(){
  return '<div class="hubscroll">' +
    '<div class="lgbox">' +
      '<img class="lgbird" src="img-vio-wave.webp" alt="فيو" width="258" height="233">' +
      '<h1>أهلًا بيك تاني</h1>' +
      '<p>سجّل دخولك عشان تكمّل من حيث ما وقفت</p>' +
      '<label class="lglab">البريد الإلكتروني</label>' +
      '<input id="lgemail" class="lgin" type="email" dir="ltr" placeholder="name@mail.com" autocomplete="off">' +
      '<label class="lglab">كلمة السر</label>' +
      '<input id="lgpass" class="lgin" type="password" dir="ltr" placeholder="••••••" autocomplete="off">' +
      '<button class="vbtn" data-login-go>تسجيل الدخول</button>' +
      '<button class="lglink" data-forgot>' + (state.forgot ? 'رجوع لتسجيل الدخول' : 'نسيت كلمة السر؟') + '</button>' +
      (state.forgot ? '<button class="vbtn" data-reset-go>ابعتلي لينك استرجاع</button>' : '') +
      '<button class="secondary lgb" data-tab="splash">رجوع</button>' +
      '<p class="setnote">سجّل دخولك عشان تقدّمك يتحفظ على كل أجهزتك — وتقدر ترجعله من أي موبايل.</p>' +
    '</div>' +
  '</div>';
};

SCREENS.quests = function(){
  const qs = questList(), all = questsDone(), q = questData();
  const rows = qs.map(function(x){
    const pct = Math.min(100, Math.round(x.got / x.need * 100)), ok = x.got >= x.need;
    return '<div class="qcard' + (ok ? ' ok' : '') + '">' +
      '<span class="qic">' + x.ic + '</span>' +
      '<div class="qmid2"><div class="qtl">' + x.t + '<span class="qrew">' + x.rew + '</span></div>' +
        '<div class="qbar2"><i style="width:' + pct + '%"></i></div></div>' +
      '<b class="qnum" dir="ltr">' + Math.min(x.got, x.need) + '/' + x.need + '</b>' +
    '</div>';
  }).join('');
  return '<div class="hubscroll">' +
    '<div class="qhead"><div class="qt"><h1>المهام</h1><p>مهام يومية بتتجدد كل يوم</p></div><img src="img-inline2.webp" alt="فيو"></div>' +
    '<div class="qclock">' + T6.clock + '<span>بتتجدد بعد نص الليل</span></div>' +
    rows +
    '<div class="qchestbox">' +
      '<span class="qcic">' + T6.qchest + '</span>' +
      '<div class="qctx"><b>صندوق المهام</b><small>' + (q.chest ? 'اتفتح النهارده' : (all ? 'جاهز تفتحه' : 'خلّص المهام الأربعة')) + '</small></div>' +
      '<button class="qcbtn' + (all && !q.chest ? '' : ' off') + '" data-quest-chest>' + (q.chest ? 'اتفتح' : 'افتح') + '</button>' +
    '</div>' +
  '</div>' + tabbar('quests');
};

const STORE = [
  {id:'hearts', t:'تعبئة القلوب', s:'5 قلوب كاملة', c:50,  ic:T6.bubble},
  {id:'freeze', t:'تجميد الستريك', s:'يحمي ستريكك لو غبت يوم', c:200, ic:T6.flame},
  {id:'boost',  t:'مضاعف XP',      s:'ضاعف XP لمدة 15 دقيقة', c:100, ic:T6.star}
];
function storeBlocked(id){
  const p = profileState();
  if (id === 'hearts' && heartsLeft() >= 5) return 'قلوبك كاملة (5 من 5)';
  if (id === 'freeze' && Number(p.freeze || 0) >= 2) return 'عندك 2 تجميد — ده الحد الأقصى';
  if (id === 'boost' && Number(p.boostUntil || 0) > Date.now()) return 'المضاعف شغال دلوقتي';
  return '';
}
function buyItem(id){
  const it = STORE.filter(function(x){ return x.id === id; })[0]; if (!it) return;
  const p = profileState(), g = p.gems == null ? 25 : p.gems;
  const blockMsg = storeBlocked(id);
  if (blockMsg) { sfxTap(); toast(blockMsg); return; }
  if (g < it.c) { sfxWrong(); toast('معاك ' + g + ' جوهرة، ومحتاج ' + it.c + ' — ناقصك ' + (it.c - g)); return; }
  gemsSet(g - it.c);
  const p2 = profileState();          /* نقرا النسخة بعد الخصم عشان منكتبش قيمة قديمة فوقه */
  if (id === 'hearts') { p2.hearts = 5; p2.heartsReadyAt = 0; L.hearts = 5; }
  if (id === 'freeze') { p2.freeze = Math.min(2, (p2.freeze || 0) + 1); }
  if (id === 'boost')  { p2.boostUntil = Math.max(Date.now(), Number(p2.boostUntil || 0)) + 15 * 60000; }
  profileWrite(p2);
  sfxComplete();
  const hp = heartsLeft();
  const done = {hearts: 'تم — القلوب دلوقتي ' + hp + ' من 5', freeze: 'تم — اتضاف تجميد (بيتصرف لو غبت يوم)', boost: 'تم — XP مضاعف 15 دقيقة'}[id] || ('تم — ' + it.t);
  toast(done + ' · باقي معاك ' + gemsGet() + ' جوهرة');
  render('gems');
  setTimeout(function(){ toast(done); }, 2200);
}
function storeBlock(){
  const g = gemsGet();
  return '<h2 class="gsec">متجر الجواهر</h2>' +
    STORE.map(function(it){
      const blockMsg = storeBlocked(it.id);
      const can = !blockMsg && g >= it.c;
      const aria = it.t + ' — ' + it.c + ' جوهرة' + (blockMsg ? ' — ' + blockMsg : '');
      return '<button type="button" class="sitem' + (can ? '' : ' off') + '" data-buy="' + it.id + '" aria-label="' + aria + '">' +
        '<span class="sic">' + it.ic + '</span>' +
        '<span class="stx"><b>' + it.t + '</b><small>' + (blockMsg ? blockMsg : (can ? it.s : 'محتاج ' + it.c + ' جوهرة')) + '</small></span>' +
        '<span class="sbtn' + (can ? '' : ' locked') + '" aria-hidden="true">' + (can ? '' : T6.lock) + '<span dir="ltr">' + it.c + '</span>' + T6.gem + '</span>' +
      '</button>';
    }).join('');
}
function logout(){
  sfxTap();
  toast('اتسجلت خروج — تقدمك محفوظ على الجهاز');
  render('splash');
}
let delArmed = false;
function deleteAccount(){
  if (!delArmed) { delArmed = true; sfxTap(); toast('دوس «حذف الحساب» تاني للتأكيد'); return; }
  try { localStorage.clear(); } catch (e) {}
  delArmed = false;
  toast('اتمسح كل حاجة — بداية جديدة');
  render('splash');
}
function toggleSetting(k){
  const st = settingsGet(); st[k] = !st[k]; settingsWrite(st);
  if (k === 'notif' && st[k]) { try { notifAsk().then(function(p){ if (p === 'granted') { notifRegisterSW(); notifSet({on: true}); } else { toast('فعّل الإشعارات من إعدادات الموقع في المتصفح'); } }); } catch(e){} }
  if (k === 'notif') { notifSet({on: !!st[k]}); }
  if (k === 'music') { if (st.music) startMusic(); else stopMusic(); }
  sfxTap(); render('settings');
}
function setTheme(v){
  const st = settingsGet(); st.theme = v; settingsWrite(st); applyTheme(); sfxTap(); render('settings');
}
async function doNewPass(){
  const p1 = ((document.getElementById('np1') || {}).value || '');
  const p2 = ((document.getElementById('np2') || {}).value || '');
  SB.err = '';
  if (String(p1).length < 6) { sfxWrong(); SB.err = 'كلمة السر لازم 6 حروف على الأقل'; render('login'); return; }
  if (p1 !== p2) { sfxWrong(); SB.err = 'الكلمتين مش زي بعض'; render('login'); return; }
  SB.busy = true; render('login');
  try {
    const r = await sbFetch('/auth/v1/user', { method:'PUT', auth:true, body: JSON.stringify({ password: p1 }) });
    SB.busy = false;
    if (r.ok) {
      SB.recover = false; SB.err = '';
      try { history.replaceState(null, '', location.pathname); } catch(e){}
      try { state.onboarded = true; if (!state.goal) state.goal = 20; save(); } catch(e){}
      sfxComplete();
      toast('اتغيّرت كلمة السر — أهلًا بيك');
      render('path');
    } else {
      sfxWrong();
      SB.err = r.net ? 'مفيش نت دلوقتي — جرّب تاني'
        : (/jwt|token|expired/i.test(JSON.stringify(r.data || '')) ? 'اللينك مش صالح أو انتهت صلاحيته — اطلب لينك جديد' : sbErrMsg(r));
      render('login');
    }
  } catch(e) {
    SB.busy = false; sfxWrong(); SB.err = 'حصلت مشكلة — جرّب تاني'; render('login');
  }
}

async function doReset(){
  const em = (((document.getElementById('sbemail') || document.getElementById('lgemail') || {}).value) || '').trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { sfxWrong(); toast('اكتب بريدك الإلكتروني صح'); return; }
  toast('بنجهّز اللينك…');
  try {
    const r = await sbFetch('/auth/v1/recover', { method:'POST', body: JSON.stringify({ email: em }) });
    if (r.ok) { sfxComplete(); toast('بعتنالك لينك على ' + em + ' — افتحه وحدّد كلمة سر جديدة'); SB.forgot = false; SB.note = 'بعتنالك لينك استرجاع على ' + em; render('login'); }
    else { sfxWrong(); toast(sbErrMsg(r) || 'مش عارف أبعت اللينك دلوقتي — جرّب تاني'); }
  } catch(e) {
    sfxWrong(); toast('مفيش نت دلوقتي — جرّب لما النت يرجع');
  }
}

/* ===== اختبار مراجعة بعد كل وحدة (checkpoint) ===== */
function cpAll(){ try { return JSON.parse(localStorage.getItem('violingo.checkpoints') || '{}') || {}; } catch(e){ return {}; } }
/* سجل مكافآت اختبارات الوحدات: منفصل عن سجل النتايج، عشان مسح النتايج ميرجّعش الـXP */
function cpXpPaid(){ try { return JSON.parse(localStorage.getItem('violingo.cpxp') || '{}') || {}; } catch(e){ return {}; } }
function cpXpMark(uid){ try { const m = cpXpPaid(); m[uid] = 1; localStorage.setItem('violingo.cpxp', JSON.stringify(m)); } catch(e){} }
function cpMark(uid, acc){
  const all = cpAll(); all[uid] = { at: dayKey(new Date()), acc: acc };
  try { localStorage.setItem('violingo.checkpoints', JSON.stringify(all)); } catch(e){}
}
function cpReady(){
  const units = contentUnits(); if (!units || !units.length) return null;
  const done = progDone(); let seen = 0;
  for (let i = 0; i < units.length; i++) {
    const n = units[i].lessons.length;
    const before = seen; seen += n;
    if (cpAll()[units[i].id]) continue;              /* عدّينا اللي خلص */
    const inside = Math.max(0, Math.min(n, done - before));
    return {
      id: units[i].id, index: i + 1,
      title: (units[i].title || units[i].title_ar || units[i].name || ''),
      done: inside, total: n, ready: done >= seen
    };
  }
  return null;
}
function startCheckpoint(uid){
  const units = contentUnits() || [];
  const u = units.filter(function(x){ return x.id === uid; })[0];
  if (!u) { toast('الوحدة مش موجودة'); return; }
  const items = [];
  u.lessons.forEach(function(l){ (l.words || l.items || []).forEach(function(w){ if (w && w.en && w.ar) items.push(w); }); });
  if (items.length < 4) { toast('الوحدة لسه مفيهاش كلمات كفاية'); return; }
  const picked = shuffle(items, items.length + 7).slice(0, Math.min(12, items.length));
  const syn = { id: u.id + '-check', items: picked, title: u.title };
  let plan = [];
  /* التمارين لازم تتظبط لشكل خطة الدرس (t/opts/word/sent) — من غير كده الشاشة بتطلع فاضية */
  const usable = function(x){
    if (!x) return false;
    if (x.t === 'word' || x.t === 'listen' || x.t === 'fill') return !!(x.opts && x.opts.length >= 2 && x.word && x.word.id);
    if (x.t === 'write') return !!(x.sent && x.sent.en);
    if (x.t === 'bank') return !!(x.sent && x.sent.en && x.tokens && x.tokens.length > 1);
    if (x.t === 'match') return !!(x.words && x.words.length >= 2);
    return false;
  };
  try {
    const raw = CT.buildLessonPlan(syn, { unit: u }) || [];
    const seen = {};
    plan = raw.map(adaptContentExercise).filter(function(x){
      if (!usable(x)) return false;
      const key = (x.ex && (x.ex.item_id || x.ex.id)) || x.id;
      if (key && seen[key]) return false;
      if (key) seen[key] = 1;
      return true;
    });
  } catch(e) { plan = []; }
  plan = plan.slice(0, 5);   /* ٥ أسئلة بالظبط */
  if (plan.length < 5) { toast('مش قادر أجهّز الاختبار دلوقتي'); return; }
  LESSON_T0 = Date.now();
  L.plan = plan; L.i = 0; L.pick = null; L.checked = null; L.hearts = 99;  /* المراجعة مش امتحان: القلوب مبتخلصش ومش بتتعرض */
  L.rewarded = false; L.reviewSession = false; L.xp = 0; L.wrong = []; L.done = false;
  L.mSel = null; L.mSolved = []; L.mBad = null; L.said = null; L.heard = null;
  L.micOff = false; L.micMsg = null; L.completed = 0; L.firstSeen = {}; L.firstTry = 0;
  L.checkpoint = uid;
  go('lesson');
}

function doLogin(){
  const em = (document.getElementById('lgemail') || {}).value || '';
  const pw = (document.getElementById('lgpass') || {}).value || '';
  if (!em.trim() || String(pw).trim().length < 4) { sfxWrong(); toast('اكتب بريدك وكلمة سر 4 حروف على الأقل'); return; }
  const st = settingsGet(); st.name = em.trim().split('@')[0]; settingsWrite(st);
  state.onboarded = true; state.lang = state.lang || 'en'; state.goal = state.goal || 20; save();
  sfxComplete(); toast('أهلًا بيك تاني يا ' + st.name); render('path');
}

document.addEventListener('click', function(e){
  const t = e.target;
  if (t.closest('[data-quest-chest]')) { claimQuestChest(); return; }
  if (t.closest('[data-friend-add]')) { addFriend(); return; }
  const ch = t.closest('[data-challenge]');
  if (ch) { sfxTap(); toast('اتبعت تحدي ودّي لـ ' + ch.dataset.challenge); return; }
  const tg = t.closest('[data-tog]');
  if (tg) { toggleSetting(tg.dataset.tog); return; }
  const th = t.closest('[data-theme]');
  if (th) { setTheme(th.dataset.theme); return; }
  if (t.closest('[data-logout]')) { logout(); return; }
  if (t.closest('[data-delacc]')) { deleteAccount(); return; }
  const by = t.closest('[data-buy]');
  if (by) { buyItem(by.dataset.buy); return; }
  if (t.closest('[data-login-go]')) { doLogin(); return; }
  if (t.closest('[data-forgot]')) { sfxTap(); SB.forgot = !SB.forgot; SB.err=''; render('login'); return; }
  if (t.closest('[data-newpass-go]')) { doNewPass(); return; }
  if (t.closest('[data-recover-cancel]')) { SB.recover = false; SB.err=''; try{ history.replaceState(null,'','#'); }catch(e){} render('login'); return; }
  if (t.closest('[data-reset-go]')) { doReset(); return; }
}, true);

setInterval(function(){ try { leagueClock(); } catch (e) {} }, 20000);
setInterval(function(){
  try {
    const el = document.querySelector('[data-boost] b');
    if (!el) return;
    const left = Number(profileState().boostUntil || 0) - Date.now();
    if (left <= 0) { const w = document.querySelector('[data-boost]'); if (w) w.remove(); return; }
    const m = Math.floor(left / 60000), sec = Math.floor((left % 60000) / 1000);
    el.textContent = m + ':' + (sec < 10 ? '0' : '') + sec;
  } catch(e) {}
}, 1000);
applyTheme();

ORDER.push('settings','login','quiz','placementquiz','placementresult');

/* ===== السحابة: حسابات حقيقية + مزامنة التقدم + دوري وأصدقاء حقيقيين ===== */
const SB_URL = 'https://ctmamcmqpbcglzzvmjas.supabase.co';
const SB_KEY = 'sb_publishable_7GHi9MT3c0TbUiYilOqPqw_u45sNwN5';
const SB_SESS = 'violingo.session';
const SB = {sess:null, board:null, boardErr:null, friends:null, friendsErr:null, mode:'in', err:'', note:'', busy:false, forgot:false};

function sbLoad(){
  try { SB.sess = JSON.parse(localStorage.getItem(SB_SESS) || 'null'); } catch(e){ SB.sess = null; }
  return SB.sess;
}
function sbStore(s){
  SB.sess = s || null;
  try { if (s) localStorage.setItem(SB_SESS, JSON.stringify(s)); else localStorage.removeItem(SB_SESS); } catch(e){}
}
function sbUser(){ return SB.sess && SB.sess.user ? SB.sess.user : null; }
function sbEmail(){ const u = sbUser(); return u && u.email ? u.email : ''; }
function sbName(){ const st = settingsGet(); return (st.name || (sbEmail().split('@')[0]) || 'متعلم').slice(0, 24); }
function sbHandle(){ const p = profileState(); return p.handle || ''; }

async function sbFetch(path, opts){
  opts = opts || {};
  const h = Object.assign({'apikey': SB_KEY, 'Content-Type': 'application/json'}, opts.headers || {});
  if (opts.auth && SB.sess && SB.sess.access_token) h['Authorization'] = 'Bearer ' + SB.sess.access_token;
  let r;
  try { r = await fetch(SB_URL + path, {method: opts.method || 'GET', headers: h, body: opts.body}); }
  catch(e){ return {ok:false, status:0, data:null, net:true}; }
  const txt = await r.text();
  let j = null; try { j = txt ? JSON.parse(txt) : null; } catch(e){ j = txt; }
  return {ok: r.ok, status: r.status, data: j};
}

/* ===== استرجاع كلمة السر: استقبال لينك السوبابيز (#access_token=…&type=recovery) ===== */
(function recoveryBoot(){
  try {
    const h = String(location.hash || '');
    if (!/type=recovery/.test(h) || !/access_token=/.test(h)) return;
    const q = {};
    h.replace(/^#/, '').split('&').forEach(function (kv) {
      const i = kv.indexOf('=');
      if (i > 0) q[kv.slice(0, i)] = decodeURIComponent(kv.slice(i + 1).replace(/\+/g, ' '));
    });
    if (!q.access_token) return;
    SB.sess = {
      access_token: q.access_token,
      refresh_token: q.refresh_token || '',
      expires_at: Date.now() + 3600 * 1000,
      user: { id: '', email: '' }
    };
    try { localStorage.setItem(SB_SESS, JSON.stringify(SB.sess)); } catch(e){}
    SB.recover = true;
    /* نفتح شاشة كلمة السر الجديدة بعد ما التطبيق يخلص تحميله */
    [400, 900, 1600, 2400].forEach(function (t) {
      setTimeout(function () {
        try { if (SB.recover && window.current !== 'login') render('login'); } catch(e){}
      }, t);
    });
  } catch(e){}
})();

function sbTakeSession(j){
  if (!j || !j.access_token) return null;
  const s = {
    access_token: j.access_token,
    refresh_token: j.refresh_token,
    expires_at: Date.now() + ((j.expires_in || 3600) * 1000),
    user: {id: (j.user && j.user.id) || '', email: (j.user && j.user.email) || ''}
  };
  sbStore(s);
  return s;
}

async function sbEnsure(){
  if (!SB.sess) return null;
  if (SB.sess.expires_at && SB.sess.expires_at - 60000 > Date.now()) return SB.sess;
  const r = await sbFetch('/auth/v1/token?grant_type=refresh_token', {method:'POST', body: JSON.stringify({refresh_token: SB.sess.refresh_token})});
  if (r.ok) return sbTakeSession(r.data);
  sbStore(null);
  return null;
}

function sbErrMsg(r){
  const d = r && r.data;
  if (r && r.net) return 'مفيش نت — جرّب تاني لما النت يرجع';
  const m = d && (d.msg || d.error_description || d.message || d.error);
  if (!m) return 'حصلت مشكلة، جرّب تاني';
  if (/already registered|already been registered/i.test(m)) return 'الإيميل ده متسجل قبل كده — جرّب تسجيل الدخول';
  if (/Invalid login credentials/i.test(m)) return 'الإيميل أو كلمة السر غلط';
  if (/Password should be at least/i.test(m)) return 'كلمة السر لازم 6 حروف على الأقل';
  if (/Unable to validate email|invalid format/i.test(m)) return 'اكتب إيميل صحيح';
  if (/rate limit|too many/i.test(m)) return 'محاولات كتير — استنى دقيقة وجرّب تاني';
  return 'حصلت مشكلة: ' + m;
}

async function sbSignUp(email, pass, name, handle){
  const r = await sbFetch('/auth/v1/signup', {method:'POST', body: JSON.stringify({email: email, password: pass, data: {name: name, handle: handle}})});
  if (!r.ok) return {ok:false, msg: sbErrMsg(r)};
  if (!r.data || !r.data.access_token) return {ok:false, msg:'اتعمل الحساب بس محتاج تأكيد الإيميل — كلّم الدعم'};
  sbTakeSession(r.data);
  const p = profileState(); p.handle = handle; p.name = name; profileWrite(p);
  const st = settingsGet(); st.name = name; settingsWrite(st);
  await sbPushNow();
  return {ok:true};
}

async function sbSignIn(email, pass){
  const r = await sbFetch('/auth/v1/token?grant_type=password', {method:'POST', body: JSON.stringify({email: email, password: pass})});
  if (!r.ok) return {ok:false, msg: sbErrMsg(r)};
  sbTakeSession(r.data);
  await sbPull();
  const st = settingsGet();
  if (!st.name) { st.name = sbEmail().split('@')[0]; settingsWrite(st); }
  await sbPushNow();
  return {ok:true};
}

async function sbSignOut(){
  try { await sbFetch('/auth/v1/logout', {method:'POST', auth:true}); } catch(e){}
  sbStore(null); SB.board = null; SB.friends = null;
}

async function sbPushNow(){
  if (window.__PEEK__) return;
  const u = sbUser(); if (!u) return;
  await sbEnsure();
  const p = profileState();
  const st0 = settingsGet();
  const body = {user_id: u.id, data: {profile: p, prog: progDone(), mastery: masteryAll(), lang: p.lang || 'en', course: p.lang || 'en',
    settings: {sound: st0.sound, music: st0.music, theme: st0.theme, notif: st0.notif, name: st0.name || ''}, ts: Date.now()}};
  await sbFetch('/rest/v1/progress', {method:'POST', auth:true, headers:{'Prefer':'resolution=merge-duplicates'}, body: JSON.stringify(body)});
  const row = {name: sbName(), xp: p.xp || 0, streak: liveStreak(), gems: gemsGet()};
  if (p.handle) row.handle = p.handle;
  await sbFetch('/rest/v1/profiles?id=eq.' + u.id, {method:'PATCH', auth:true, headers:{'Prefer':'return=minimal'}, body: JSON.stringify(row)});
}

let sbPushTimer = null;
function sbSchedulePush(){
  if (!sbUser()) return;
  clearTimeout(sbPushTimer);
  sbPushTimer = setTimeout(function(){ sbPushNow(); }, 1500);
}

async function sbPull(){
  const u = sbUser(); if (!u) return false;
  await sbEnsure();
  const r = await sbFetch('/rest/v1/progress?select=*&user_id=eq.' + u.id, {auth:true});
  const row = r.ok && r.data && r.data[0];
  const local = profileState();
  if (row && row.data && row.data.profile && (row.data.ts || 0) > (local.cloudTs || 0)) {
    const merged = Object.assign({}, row.data.profile);
    /* منسيبش اختيارات محلية (اللغة/المستوى/الهدف) تضيع لو السيرفر ناقصها */
    ['level', 'goal', 'start', 'reasons', 'onboarded', 'handle', 'name'].forEach(function(k){
      if ((merged[k] === null || merged[k] === undefined) && local[k] !== null && local[k] !== undefined) merged[k] = local[k];
    });
    if (row.data.lang) merged.lang = row.data.lang;
    if (row.data.course) merged.lang = row.data.course;
    merged.cloudTs = row.data.ts;
    try { localStorage.setItem(KEY, JSON.stringify(merged)); } catch(e){}
    if (typeof row.data.prog === 'number') { try { localStorage.setItem('violingo.progress', String(row.data.prog)); } catch(e){} }
    if (row.data.mastery && typeof row.data.mastery === 'object') { try { localStorage.setItem('vio.mastery', JSON.stringify(row.data.mastery)); } catch(e){} }
    if (row.data.settings && typeof row.data.settings === 'object') {
      try { localStorage.setItem(SET_KEY, JSON.stringify(Object.assign(settingsGet(), row.data.settings))); } catch(e){}
      try { applyTheme(); } catch(e){}
    }
    const st = settingsGet();
    if (!st.name && merged.name) { st.name = merged.name; settingsWrite(st); }
    return true;
  }
  return false;
}

function sbFriendly(handle){ return '@' + handle; }
function sbGenHandle(email){
  const base = String(email || 'learner').split('@')[0].toLowerCase().replace(/[^a-z0-9_]/g, '');
  return (base || 'learner').slice(0, 14) + Math.floor(100 + Math.random() * 900);
}

async function sbLoadBoard(){
  if (!sbUser()) { SB.board = null; return; }
  await sbEnsure();
  const r = await sbFetch('/rest/v1/leaderboard?select=id,name,handle,avatar,xp,streak&order=xp.desc&limit=20', {auth:true});
  if (r.ok && Array.isArray(r.data)) { SB.board = r.data; SB.boardErr = null; }
  else { SB.boardErr = sbErrMsg(r); }
  if (window.current === 'board') render('board');
}

async function sbLoadFriends(){
  if (!sbUser()) { SB.friends = null; return; }
  await sbEnsure();
  const uid = sbUser().id;
  const r = await sbFetch('/rest/v1/friendships?select=user_id,friend_id&or=(user_id.eq.' + uid + ',friend_id.eq.' + uid + ')', {auth:true});
  if (!r.ok || !Array.isArray(r.data)) { SB.friendsErr = sbErrMsg(r); SB.friends = []; if (window.current === 'feed') render('feed'); return; }
  const ids = r.data.map(function(x){ return x.user_id === uid ? x.friend_id : x.user_id; }).filter(function(x){ return x && x !== uid; });
  if (!ids.length) { SB.friends = []; SB.friendsErr = null; if (window.current === 'feed') render('feed'); return; }
  const pr = await sbFetch('/rest/v1/profiles?select=id,name,handle,xp,streak&id=in.(' + ids.join(',') + ')', {auth:true});
  SB.friends = pr.ok && Array.isArray(pr.data) ? pr.data : [];
  SB.friendsErr = pr.ok ? null : sbErrMsg(pr);
  if (window.current === 'feed') render('feed');
}

async function sbAddFriendByHandle(handle){
  const u = sbUser();
  if (!u) { sfxTap(); toast('سجّل دخولك الأول'); return; }
  const h = String(handle || '').trim().replace(/^@/, '').toLowerCase();
  if (!h) { sfxTap(); toast('اكتب يوزر صاحبك'); return; }
  await sbEnsure();
  const r = await sbFetch('/rest/v1/profiles?select=id,name,handle&handle=eq.' + encodeURIComponent(h) + '&limit=1', {auth:true});
  const found = r.ok && r.data && r.data[0];
  if (!found) { sfxWrong(); toast('مفيش حد باليوزر ده'); return; }
  if (found.id === u.id) { sfxTap(); toast('ده أنت 🙂'); return; }
  const ins = await sbFetch('/rest/v1/friendships', {method:'POST', auth:true, headers:{'Prefer':'resolution=merge-duplicates'}, body: JSON.stringify({user_id: u.id, friend_id: found.id})});
  if (!ins.ok) { sfxWrong(); toast(sbErrMsg(ins)); return; }
  await sbFetch('/rest/v1/friendships', {method:'POST', auth:true, headers:{'Prefer':'resolution=merge-duplicates'}, body: JSON.stringify({user_id: found.id, friend_id: u.id})});
  sfxCorrect(); toast('اتضاف ' + (found.name || found.handle) + ' لأصدقائك');
  await sbLoadFriends();
}

function sbLoginBox(){
  const up = SB.mode === 'up';
  const fg = !!SB.forgot;
  if (SB.recover) {
    return '<div class="hubscroll"><div class="lgbox">' +
      '<img class="lgbird" src="img-vio2.webp" alt="فيو">' +
      '<h1>كلمة سر جديدة</h1>' +
      '<p>اكتب كلمة السر الجديدة مرتين وهندخّلك على حسابك</p>' +
      '<label class="lglab">كلمة السر الجديدة</label>' +
      '<input id="np1" class="lgin" type="password" dir="ltr" placeholder="6 حروف على الأقل" autocomplete="new-password">' +
      '<label class="lglab">تأكيد كلمة السر</label>' +
      '<input id="np2" class="lgin" type="password" dir="ltr" placeholder="اكتبها تاني" autocomplete="new-password">' +
      (SB.err ? '<div class="sberr">' + SB.err + '</div>' : '') +
      '<button class="vbtn" data-newpass-go>' + (SB.busy ? '...' : 'حفظ كلمة السر') + '</button>' +
      '<p class="setnote">لو اللينك قديم أو مش شغال، ارجع لشاشة الدخول واطلب لينك جديد.</p>' +
      '<button class="lglink" data-recover-cancel>رجوع لتسجيل الدخول</button>' +
    '</div></div>';
  }
  const st = settingsGet();
  const btn = SB.busy ? '...' : (up ? 'اعمل حساب' : 'تسجيل الدخول');
  return '<div class="hubscroll"><div class="lgbox">' +
    '<img class="lgbird" src="img-vio2.webp" alt="فيو">' +
    '<h1>' + (fg ? 'استرجاع كلمة السر' : (up ? 'حساب جديد' : 'أهلًا بيك تاني')) + '</h1>' +
    '<p>' + (fg ? 'اكتب بريدك وهنبعتلك لينك تحدّد منه كلمة سر جديدة' : (up ? 'اعمل حسابك عشان تقدمك يتحفظ ويفتح على أي جهاز' : 'سجّل دخولك عشان تكمّل من حيث ما وقفت')) + '</p>' +
    (!fg && up ? '<label class="lglab">اسمك</label><input id="sbname" class="lgin" placeholder="اسمك" value="' + (st.name || '') + '">' : '') +
    '<label class="lglab">البريد الإلكتروني</label>' +
    '<input id="sbemail" class="lgin" type="email" dir="ltr" placeholder="name@mail.com" autocomplete="email">' +
    (fg ? '' : '<label class="lglab">كلمة السر</label>' +
    '<input id="sbpass" class="lgin" type="password" dir="ltr" placeholder="6 حروف على الأقل" autocomplete="current-password">') +
    (SB.err ? '<div class="sberr">' + SB.err + '</div>' : '') +
    (SB.note ? '<div class="sbnote">' + SB.note + '</div>' : '') +
    (fg ? '<button class="vbtn" data-reset-go>ابعتلي لينك استرجاع</button>'
        : '<button class="vbtn" data-sb-go>' + btn + '</button>') +
    (up ? '' : '<button class="lglink" data-forgot>' + (fg ? 'رجوع لتسجيل الدخول' : 'نسيت كلمة السر؟') + '</button>') +
    (fg ? '' : '<button class="secondary lgb" data-sb-mode="' + (up ? 'in' : 'up') + '">' + (up ? 'عندي حساب بالفعل' : 'معنديش حساب — اعمل واحد') + '</button>') +
    '<button class="lglink" data-tab="path">أكمل من غير حساب</button>' +
    '<p class="setnote">التقدم بيتحفظ في السحابة لما تدخل، وبيشتغل عادي من غير حساب كمان.</p>' +
  '</div></div>';
}

function sbBoardScreen(){
  const me = sbUser();
  if (!me) {
    return '<div class="hubscroll"><div class="lghead"><div class="lgt"><h1>دوري البنفسج</h1><p>أفضل 3 بيترقوا · آخر 3 بيهبطوا</p></div><span class="lgmedal">' + T6.medal + '</span></div>' +
      '<div class="lgtimecard">' + T6.clock + '<span>باقي على نهاية الدوري</span><b id="lgtime">' + (function(){ const l = leagueLeft(); return l.d + ' يوم و ' + l.h + ' ساعة'; })() + '</b></div>' +
      '<div class="sblock"><b>لوحة المتصدرين حقيقية</b><small>سجّل دخولك أو اعمل حساب، وهتشوف ترتيبك مع كل المتعلمين — واسمك يظهر للبقية.</small>' +
      '<button class="vbtn" data-tab="login">تسجيل الدخول / حساب جديد</button></div>' +
    '</div>' + tabbar('board');
  }
  const rows = SB.board || [];
  const body = rows.length ? rows.map(function(r, i){
    const rank = i + 1, mine = r.id === me.id;
    const zone = rank <= 3 ? ' up' : (rank > rows.length - 3 ? ' down' : '');
    return '<div class="lgrow' + (mine ? ' me' : '') + zone + '">' +
      '<span class="lgrk">' + rank + '</span>' +
      '<span class="lgav">' + FACE(mine ? '#2E2A38' : ['#B06BE8', '#F0A23C', '#4DC3F5', '#F06BA8'][i % 4], '#F7C8A0') + '</span>' +
      '<span class="lgnm">' + (r.name || 'متعلم') + (mine ? ' <small>أنت</small>' : '') + (r.handle ? '<small dir="ltr">@' + r.handle + '</small>' : '') + '</span>' +
      '<b class="lgxp" dir="ltr">' + (r.xp || 0) + ' XP</b>' +
      (rank <= 3 ? '<span class="lgup">' + T6.star + '</span>' : '') +
    '</div>';
  }).join('') : '<div class="sblock"><b>' + (SB.boardErr ? 'مش قادر أجيب الترتيب' : 'لسه محدش على اللوحة') + '</b><small>' + (SB.boardErr || 'خلّص درس واحد واسمك هيظهر هنا') + '</small></div>';
  const left = leagueLeft();
  return '<div class="hubscroll">' +
    '<div class="lghead"><div class="lgt"><h1>دوري البنفسج</h1><p>أفضل 3 بيترقوا · آخر 3 بيهبطوا</p></div><span class="lgmedal">' + T6.medal + '</span></div>' +
    '<div class="lgtimecard">' + T6.clock + '<span>باقي على نهاية الدوري</span><b id="lgtime">' + left.d + ' يوم و ' + left.h + ' ساعة</b></div>' +
    '<div class="lglist">' + body + '</div>' +
    '<div class="lgfoot">' + T6.star + '<span>XP بيتحدّث من دروسك على السحابة — افتح من أي جهاز وهتلاقي نفس ترتيبك.</span></div>' +
  '</div>' + tabbar('board');
}

function sbFriendsScreen(){
  const me = sbUser();
  if (!me) {
    return '<div class="hubscroll">' +
      '<div class="frhead"><div><h1>الأصدقاء</h1><p>ضيف أصحابك وشوف ترتيبكم</p></div><span class="frav big">' + T6.user + '</span></div>' +
      '<div class="sblock"><b>محتاج حساب عشان تضيف أصحابك</b><small>سجّل دخولك، وبعدها تضيف صاحبك بيوزره وتشوف XP بتاعه.</small>' +
      '<button class="vbtn" data-tab="login">تسجيل الدخول / حساب جديد</button></div>' +
    '</div>' + tabbar('feed');
  }
  const list = (SB.friends || []).slice().sort(function(a, b){ return (b.xp || 0) - (a.xp || 0); });
  const myXp = profileState().xp || 0;
  const rank = list.filter(function(f){ return (f.xp || 0) > myXp; }).length + 1;
  const rows = list.map(function(f, i){
    return '<div class="frrow">' +
      '<span class="frrk">' + (i + 1) + '</span>' +
      '<span class="frav">' + FACE(['#B06BE8', '#F0A23C', '#4DC3F5', '#F06BA8', '#C9A2FF'][i % 5], '#F7C8A0') + '</span>' +
      '<span class="frnm">' + (f.name || 'متعلم') + (f.handle ? '<small dir="ltr">@' + f.handle + '</small>' : '') + '<small dir="ltr">' + (f.xp || 0) + ' XP</small></span>' +
    '</div>';
  }).join('');
  return '<div class="hubscroll">' +
    '<div class="frhead"><div><h1>الأصدقاء</h1><p>' + (list.length ? 'أنت رقم ' + rank + ' بين أصحابك' : 'لسه مفيش أصحاب — ضيف أول واحد') + '</p></div><span class="frav big">' + T6.user + '</span></div>' +
    '<div class="fadd"><input id="fadd-in" placeholder="يوزر صاحبك… مثال: ali2024" autocomplete="off"><button data-friend-add>إضافة</button></div>' +
    '<div class="sbme"><span>أنت</span><b dir="ltr">' + myXp + ' XP</b><small dir="ltr">' + (sbHandle() ? '@' + sbHandle() : '') + '</small></div>' +
    (rows || '<div class="sblock"><b>' + (SB.friendsErr ? 'مش قادر أجيب الأصدقاء' : 'ضيف صاحبك باليوزر') + '</b><small>' + (SB.friendsErr || 'اليوزر بتاعك فوق — ابعته لصاحبك يضيفك بيه.') + '</small></div>') +
    '<div class="ftip"><b>نصيحة اليوم</b><p>بعد كل درس اضغط «راجع الأخطاء» — أسرع طريقة تثبت الكلمات الجديدة.</p></div>' +
  '</div>' + tabbar('feed');
}

function sbDoAuth(){
  if (SB.busy) return;
  const em = ((document.getElementById('sbemail') || {}).value || '').trim();
  const pw = (document.getElementById('sbpass') || {}).value || '';
  const nm = ((document.getElementById('sbname') || {}).value || '').trim();
  if (!em || em.indexOf('@') < 1) { sfxWrong(); SB.err = 'اكتب إيميل صحيح'; render('login'); return; }
  if (String(pw).length < 6) { sfxWrong(); SB.err = 'كلمة السر لازم 6 حروف على الأقل'; render('login'); return; }
  if (SB.mode === 'up' && nm.length < 2) { sfxWrong(); SB.err = 'اكتب اسمك'; render('login'); return; }
  SB.busy = true; SB.err = ''; SB.note = ''; render('login');
  const go = async function(){
    let res;
    if (SB.mode === 'up') {
      const p = profileState();
      if (!p.handle) { p.handle = sbGenHandle(em); profileWrite(p); }
      res = await sbSignUp(em, pw, nm, p.handle);
    } else {
      res = await sbSignIn(em, pw);
    }
    SB.busy = false;
    if (!res.ok) { sfxWrong(); SB.err = res.msg; render('login'); return; }
    SB.err = ''; SB.note = '';
    sfxComplete();
    const st = settingsGet(); if (!st.name) { st.name = nm || em.split('@')[0]; settingsWrite(st); }
    state.onboarded = true; state.lang = state.lang || 'en'; state.goal = state.goal || 20; save();
    toast('أهلًا بيك يا ' + sbName() + ' 👋');
    render('path');
  };
  go();
}

SCREENS.login = sbLoginBox;
SCREENS.board = sbBoardScreen;
SCREENS.feed = sbFriendsScreen;

/* الإعدادات: بلوك الحساب الحقيقي */
const _setOld = SCREENS.settings;
SCREENS.settings = function(){
  const html = _setOld();
  const u = sbUser();
  const acct = u
    ? '<div class="sblock sbacct"><b>' + sbName() + '</b><small dir="ltr">' + sbEmail() + '</small>' +
      '<small>' + (sbHandle() ? '@' + sbHandle() + ' · ' : '') + 'متزامن مع السحابة</small>' +
      '<button class="vbtn" data-sb-out>تسجيل الخروج</button></div>'
    : '<div class="sblock sbacct"><b>مفيش حساب</b><small>تقدمك محفوظ على الجهاز بس. اعمل حساب عشان يفتح من أي موبايل.</small>' +
      '<button class="vbtn" data-tab="login">تسجيل الدخول / حساب جديد</button></div>';
  let out = html.replace('</h1></div>', '</h1></div>' + acct);
  if (!u) {
    out = out.replace(/<button class="setrow" data-logout[\s\S]*?<\/button>/, '');
    out = out.replace(/<button class="setrow" data-delacc[\s\S]*?<\/button>/, '');
  }
  out = out.replace(/<p class="setnote">ڤيولينجو نسخة محلية[^<]*<\/p>/, '<p class="setnote">تقدمك بيتزامن مع السحابة لما تكون مسجل دخول — ومن غير حساب بيشتغل عادي على الجهاز.</p>');
  return out;
};

document.addEventListener('click', function(e){
  const m = e.target.closest('[data-sb-mode]');
  if (m) { sfxTap(); SB.mode = m.dataset.sbMode; SB.err = ''; render('login'); return; }
  if (e.target.closest('[data-sb-go]')) { sbDoAuth(); return; }
  if (e.target.closest('[data-onboard-done]')) {
    sfxTap();
    state.onboarded = true; state.lang = state.lang || 'en'; state.goal = state.goal || 20; save();
    go('path'); return;
  }
  if (e.target.closest('[data-sb-out]')) {
    sfxTap(); sbSignOut(); toast('اتسجلت خروج — تقدمك لسه على الجهاز'); render('settings'); return;
  }
}, true);

/* addFriend القديم (محلي) يتحول للسحابة */
addFriend = function(){ const inp = document.getElementById('fadd-in'); sbAddFriendByHandle(inp ? inp.value : ''); };

function sbBoot(){
  sbLoad();
  applyTheme();
  if (sbUser()) { sbEnsure(); }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', sbBoot); else sbBoot();

/* ===== حذف الحساب: بيمسح المستخدم من السيرفر فعلًا ===== */
let delArmed2 = false;
deleteAccount = function(){
  const u = sbUser();
  if (!delArmed2) { delArmed2 = true; sfxTap(); toast('دوس «حذف الحساب» تاني للتأكيد'); return; }
  delArmed2 = false;
  if (!u) {
    try { localStorage.clear(); } catch(e){}
    toast('اتمسح كل حاجة على الجهاز — بداية جديدة'); render('splash'); return;
  }
  toast('بنمسح حسابك من السيرفر…');
  (async function(){
    await sbEnsure();
    const r = await sbFetch('/rest/v1/rpc/delete_my_account', {method:'POST', auth:true, body:'{}'});
    if (!r.ok) { sfxWrong(); toast('مش قادر أمسح الحساب دلوقتي — جرّب تاني'); return; }
    sbStore(null); SB.board = null; SB.friends = null;
    try { localStorage.clear(); } catch(e){}
    sfxComplete(); toast('اتمسح حسابك وتقدمك نهائيًا'); render('splash');
  })();
};

/* ===== اختبار تحديد المستوى الحقيقي ===== */
const QUIZ = [
  {en: 'apple',    q: 'إيه معنى الكلمة دي؟', opts: ['تفاحة', 'موزة', 'برتقالة'], ok: 0},
  {en: 'I drink coffee every morning.', q: 'إيه معنى الجملة دي؟', opts: ['بشرب قهوة كل صباح', 'بشرب شاي كل مساء', 'باكل فطار كل يوم'], ok: 0},
  {en: 'She is going to the market.', q: 'إيه معنى الجملة دي؟', opts: ['هي رايحة السوق', 'هو راح السوق', 'هم رايحين السوق'], ok: 0},
  {en: 'Have you ever been to Alexandria?', q: 'إيه معنى السؤال ده؟', opts: ['هل زرت إسكندرية قبل كده؟', 'إنت ساكن في إسكندرية؟', 'هتسافر إسكندرية بكرة؟'], ok: 0},
  {en: 'If I had known, I would have come.', q: 'إيه معنى الجملة دي؟', opts: ['لو كنت عرفت كنت جيت', 'لو أعرف هجيب', 'لما عرفت جيت'], ok: 0},
  {en: 'The meeting has been postponed until further notice.', q: 'إيه معنى الجملة دي؟', opts: ['الاجتماع اتأجل لحد إشعار آخر', 'الاجتماع خلص من شوية', 'الاجتماع هيبدأ دلوقتي'], ok: 0}
];
function quizShuffle(a, seed){
  const r = a.slice();
  for (let i = r.length - 1; i > 0; i--) { const j = (seed * 7 + i * 13) % (i + 1); const t = r[i]; r[i] = r[j]; r[j] = t; }
  return r;
}
function quizState(){ if (!state.quiz) state.quiz = {i: 0, score: 0, order: null}; return state.quiz; }
function quizLevel(score){
  if (score <= 1) return 0;
  if (score <= 2) return 1;
  if (score <= 4) return 2;
  return 3;
}
function contentQuiz(){
  const w = activeWords(1).slice(0, 4);
  const sn = activeSentences(1).slice(0, 2);
  const wPool = activeWords(1).map(function(x){ return x.ar; });
  const sPool = activeSentences(1).map(function(x){ return x.ar; });
  const qs = [];
  w.forEach(function(x, i){
    const others = wPool.filter(function(a){ return a !== x.ar; });
    qs.push({en: x.en, q: 'إيه معنى الكلمة دي؟', opts: [x.ar].concat(others.slice(i, i + 2)), ok: 0});
  });
  sn.forEach(function(x, i){
    const others = sPool.filter(function(a){ return a !== x.ar; });
    qs.push({en: x.en, q: 'إيه معنى الجملة دي؟', opts: [x.ar].concat(others.slice(i, i + 2)), ok: 0});
  });
  return qs;
}
function quizBank(){ return (CUR && CUR.lessons.length) ? contentQuiz() : QUIZ; }
SCREENS.quiz = function(){
  const BANK = quizBank();
  const qs = quizState();
  if (!qs.order) qs.order = quizShuffle(BANK.map(function(_, i){ return i; }), 3);
  const qi = qs.order[qs.i % qs.order.length];
  const q = BANK[qi];
  const pct = Math.round(qs.i / BANK.length * 100);
  const opts = quizShuffle(q.opts.map(function(t, i){ return {t: t, ok: i === q.ok}; }), qs.i + 5);
  return '<div class="topline"><button class="skip" data-back>' + ICONS.arrow + '</button>' +
      '<div class="progress"><i style="width:' + pct + '%"></i></div></div>' +
    '<h1 class="lessonq">حدد مستواك</h1>' +
    '<div class="quizword" dir="ltr">' + q.en + '</div>' +
    '<p class="quizq">' + q.q + '</p>' +
    '<div class="opts quizopts">' + opts.map(function(o, i){
      return '<button class="opt" data-quiz-opt="' + (o.ok ? 1 : 0) + '"><span>' + o.t + '</span></button>';
    }).join('') + '</div>' +
    '<div class="quizcount">سؤال ' + (qs.i + 1) + ' من ' + BANK.length + '</div>';
};
function quizAnswer(ok){
  const qs = quizState();
  if (ok) qs.score++;
  qs.i++;
  if (qs.i >= quizBank().length) {
    state.level = quizLevel(qs.score);
    state.start = 'some';
    /* نتيجة الاختبار تحدد الوحدة اللي يبدأ منها */
    if (CUR && CUR.lessons.length) {
      const targetUnit = Math.min(CUR.units.length - 1, Math.max(0, state.level - 1));
      const firstIdx = CUR.lessons.findIndex(function(l){ return l.unit === targetUnit; });
      if (firstIdx >= 0) {
        state.unitIndex = targetUnit;
        try { localStorage.setItem('violingo.progress', String(firstIdx)); } catch(e){}
      }
    }
    save();
    sfxComplete();
    render('gauge');
    return;
  }
  sfxTap();
  render('quiz');
}
document.addEventListener('click', function(e){
  const b = e.target.closest('[data-quiz-opt]');
  if (b) { quizAnswer(b.dataset.quizOpt === '1'); }
}, true);

/* ===== المنهج من ملف محتوى (content/curriculum.json) ===== */
let CUR = null;
(function loadCurriculum(){
  try {
    let data = window.__CURRICULUM__ || null;
    if (!data || !Array.isArray(data.units) || !data.units.length) {
      const el = document.getElementById('curriculum');
      if (!el) return;
      data = JSON.parse(el.textContent || '{}');
    }
    if (!data || !Array.isArray(data.units) || !data.units.length) return;
    const lessons = [];
    data.units.forEach(function(u, ui){
      (u.lessons || []).forEach(function(l, li){
        lessons.push({
          unit: ui, unitTitle: u.title, unitSubtitle: u.subtitle || ('القسم 1، الوحدة ' + (ui + 1)),
          title: l.title,
          words: (l.words || []).map(function(w, i){ return {id: 'w' + ui + '_' + li + '_' + i, en: w.en, ar: w.ar, ex_ar: w.ex_ar || '', example: w.example || null}; }),
          sentences: (l.sentences || []).map(function(x, i){ return {id: 's' + ui + '_' + li + '_' + i, en: x.en, ar: x.ar, ex_ar: x.ex_ar || '', example: x.example || null}; })
        });
      });
    });
    CUR = {units: data.units, lessons: lessons};
  } catch(e) { CUR = null; }
})();

function lessonIndex(no){ if (!CUR) return 0; return Math.max(0, Math.min(CUR.lessons.length - 1, (no || 1) - 1)); }
function curLesson(no){ return CUR ? CUR.lessons[lessonIndex(no)] : null; }
function activeWords(no){ const l = curLesson(no); return (l && l.words.length >= 6) ? l.words : WORDS; }
function activeSentences(no){ const l = curLesson(no); return (l && l.sentences && l.sentences.length) ? l.sentences : SENTENCES; }

/* ===== الإشعارات: تنبيه يومي + تحذير الستريك ===== */
const NOTIF_KEY = 'violingo.notif';
function notifGet(){
  let v = {};
  try { v = JSON.parse(localStorage.getItem(NOTIF_KEY) || '{}') || {}; } catch(e){}
  return {on: !!v.on, time: v.time || '20:00', lastSent: v.lastSent || '', lastKind: v.lastKind || ''};
}
function to24(t){
  const m = String(t || '').match(/(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
  if (!m) return String(t || '20:00');
  let h = Number(m[1]); const mi = m[2]; const ap = (m[3] || '').toUpperCase();
  if (ap === 'PM' && h < 12) h += 12;
  if (ap === 'AM' && h === 12) h = 0;
  return String(h).padStart(2, '0') + ':' + mi;
}
function notifSet(o){
  const cur = notifGet();
  const next = Object.assign(cur, o || {});
  try { localStorage.setItem(NOTIF_KEY, JSON.stringify(next)); } catch(e){}
  return next;
}
async function notifRegisterSW(){
  if (!('serviceWorker' in navigator)) return null;
  try {
    const reg = await navigator.serviceWorker.register('/sw2.js', {updateViaCache: 'none'});
    try { reg.update(); } catch(e) {}
    return reg;
  } catch(e) { return null; }
}
async function notifAsk(){
  if (!('Notification' in window)) return 'unsupported';
  if (Notification.permission === 'granted') return 'granted';
  if (Notification.permission === 'denied') return 'denied';
  try { return await Notification.requestPermission(); } catch(e) { return 'denied'; }
}
async function notifShow(title, body){
  try {
    const reg = await navigator.serviceWorker.getRegistration();
    if (reg && reg.showNotification) {
      await reg.showNotification(title, {body: body, icon: '/icon.png', badge: '/icon.png', dir: 'rtl', lang: 'ar'});
      return true;
    }
  } catch(e) {}
  try { new Notification(title, {body: body, icon: '/icon.png', dir: 'rtl', lang: 'ar'}); return true; } catch(e) { return false; }
}
function notifTodayKey(){ const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
function notifMinutes(t){ const p = String(t || '20:00').split(':'); return (Number(p[0]) || 0) * 60 + (Number(p[1]) || 0); }
async function notifTick(){
  const cfg = notifGet();
  if (!cfg.on) return;
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const now = new Date();
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const day = notifTodayKey();
  const p = profileState();
  const didToday = p.lastDay === day;
  if (didToday) return;
  /* تنبيه الدرس اليومي */
  if (nowMin >= notifMinutes(cfg.time) && !(cfg.lastKind === 'daily' && cfg.lastSent === day)) {
    const ok = await notifShow('ڤيولينجو 🦉', 'وقت درسك اليومي — 5 دقايق وهتخلص درس كامل.');
    if (ok) notifSet({lastKind: 'daily', lastSent: day});
    return;
  }
  /* تحذير قبل ما الستريك يضيع */
  if (nowMin >= 21 * 60 && !(cfg.lastKind === 'streak' && cfg.lastSent === day)) {
    const ok = await notifShow('ستريكك في خطر 🔥', 'لسه معمولتش درس النهارده — متسيبش الستريك يضيع.');
    if (ok) notifSet({lastKind: 'streak', lastSent: day});
  }
}
function notifStatusText(){
  if (!('Notification' in window)) return 'المتصفح ده مش بيدعم الإشعارات';
  if (Notification.permission === 'granted') return 'الإشعارات مسموحة على الجهاز ده';
  if (Notification.permission === 'denied') return 'الإشعارات مرفوضة — افتح إعدادات الموقع في المتصفح وفعّل «الإشعارات»';
  return 'لسه محتاج إذن الإشعارات';
}
function notifBlock(){
  const cfg = notifGet();
  return '<div class="sblock notifblock">' +
    '<b>تنبيه الدرس اليومي</b>' +
    '<small>' + notifStatusText() + '</small>' +
    '<div class="notifrow"><span>الوقت</span><input type="text" id="notiftime" class="notiftime" dir="ltr" inputmode="numeric" placeholder="20:00" value="' + to24(cfg.time) + '"><span class="qhint">24 ساعة</span></div>' +
    '<button class="vbtn" data-notif-test>جرّب الإشعار دلوقتي</button>' +
    '<small class="notifnote">التنبيه بيشتغل والتطبيق مفتوح أو في الخلفية على أندرويد. لو التطبيق مقفول خالص، المتصفح محتاج خدمة Push من سيرفر — الـAPK بتاع أندرويد بيعمل ده محليًا.</small>' +
  '</div>';
}
function goalBlock(){
  const g = profileState().goal || 20;
  const opts = [10, 20, 30, 50];
  return '<div class="sblock goalblock">' +
    '<b>هدف اليوم</b>' +
    '<small>اختار XP اللي عايز توصله كل يوم</small>' +
    '<div class="goalpick">' + opts.map(function(v){
      return '<button class="goalbtn' + (v === g ? ' on' : '') + '" data-goalpick="' + v + '" aria-label="هدف ' + v + ' XP">' + v + '</button>';
    }).join('') + '</div>' +
    '<small class="notifnote">هدفك الحالي: ' + g + ' XP في اليوم</small>' +
  '</div>';
}
document.addEventListener('click', function(e){
  const b = e.target.closest('[data-goalpick]');
  if (!b) return;
  const v = Number(b.dataset.goalpick) || 20;
  const pr = profileState(); pr.goal = v; profileWrite(pr);
  state.goal = v; save();
  sfxTap(); toast('هدف اليوم بقى ' + v + ' XP');
  render('settings');
}, true);

const _setOld2 = SCREENS.settings;
SCREENS.settings = function(){
  let out = _setOld2();
  out = out.replace('<h2 class="gsec">الشكل</h2>', notifBlock() + goalBlock() + '<h2 class="gsec">الشكل</h2>');
  return out;
};
document.addEventListener('click', async function(e){
  if (e.target.closest('[data-notif-test]')) {
    const perm = await notifAsk();
    if (perm === 'granted') {
      await notifRegisterSW();
      const ok = await notifShow('ڤيولينجو 🦉', 'كده الإشعارات شغالة — هنفكّرك بدرسك لما تفتح التطبيق.');
      notifSet({on: true});
      toast(ok ? 'اتبعت الإشعار ✅' : 'المتصفح مش قادر يعرض إشعار هنا');
    } else if (perm === 'denied') {
      toast('الإشعارات مرفوضة — فعّلها من إعدادات الموقع في المتصفح');
    } else {
      toast('المتصفح مش بيدعم الإشعارات');
    }
    render('settings');
    return;
  }
}, true);
document.addEventListener('change', function(e){
  if (e.target && e.target.id === 'notiftime') {
    /* ٢٤ ساعة بس — مفيش AM/PM في واجهة عربية */
    const v24 = to24(e.target.value || '20:00');
    e.target.value = v24;
    notifSet({time: v24});
    toast('اتحفظ وقت التنبيه: ' + v24);
  }
}, true);
(function notifBoot(){
  const tick = function(){ try { notifTick(); } catch(e){} };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ notifRegisterSW(); setInterval(tick, 60000); tick(); });
  else { notifRegisterSW(); setInterval(tick, 60000); tick(); }
})();

/* ===== ربط محتوى المنهج الحقيقي (content/) بشاشة الدرس ===== */
function contentUnits(){
  try { return (window.CT && CT.curriculum && CT.curriculum.units) || []; } catch(e) { return []; }
}
function contentLessons(){
  try { return (window.CT && CT.allLessons) ? CT.allLessons() : []; } catch(e) { return []; }
}
function contentLessonFor(no){
  const list = contentLessons();
  if (!list.length) return null;
  const idx = Math.max(0, Math.min(list.length - 1, (no || 1) - 1));
  return list[idx];
}
function adaptContentExercise(ex){
  const o = {id: ex.id, ex: ex, t: 'word'};
  const opts = (ex.options || []).map(function(x){ return {id: x.id, text: x.text, lang: x.lang || 'ar'}; });
  if (ex.type === 'meaning_choice') { o.t = 'word'; o.opts = opts; o.word = {id: ex.answer_option_id, en: ex.prompt_en, ar: ex.answer_text_ar}; }
  else if (ex.type === 'listen_choice') { o.t = 'listen'; o.opts = opts; o.word = {id: ex.answer_option_id, en: ex.audio_en || ex.answer_text_en, ar: ex.answer_text_ar}; }
  else if (ex.type === 'type_answer') { o.t = 'write'; o.sent = {en: ex.answer_text_en, ar: ex.answer_text_ar}; }
  else if (ex.type === 'word_bank') { o.t = 'bank'; o.sent = {en: ex.answer_text_en, ar: ex.answer_text_ar}; o.tokens = ex.tokens || []; o.answerTokens = ex.answer_tokens || []; }
  else if (ex.type === 'match_pairs') { o.t = 'match'; o.words = (ex.pairs || []).map(function(p){ return {id: p.id, en: p.en, ar: p.ar}; }); }
  else if (ex.type === 'fill_blank') { o.t = 'fill'; o.opts = opts; o.sent = {en: ex.prompt_en, ar: ex.prompt_ar_text}; o.word = {id: ex.answer_option_id, en: ex.answer_text_en, ar: ex.answer_text_ar}; }
  return o;
}
function reviewExercise(){
  /* تمرين على كلمة غلطت فيها قبل كده (من درس فات) */
  try {
    const weak = weakIds();
    if (!weak.length || !window.CT || !CT.getLesson) return null;
    const us = contentUnits();
    for (let i = 0; i < us.length; i++) {
      const ls = us[i].lessons || [];
      for (let j = 0; j < ls.length; j++) {
        const items = ls[j].items || [];
        for (let k = 0; k < items.length; k++) {
          if (weak.indexOf(items[k].id) >= 0) {
            const rec = CT.getLesson(ls[j].id);
            const l = rec && rec.lesson ? rec.lesson : rec;
            if (!l) continue;
            const exs = CT.buildLessonPlan(l, {seed: (l && l.id) || 'rev'}).filter(function(e){ return e.item_id === items[k].id; });
            if (exs.length) return adaptContentExercise(exs[0]);
          }
        }
      }
    }
  } catch(e) {}
  return null;
}

function tunePlan(plan, seed){
  if (!plan || plan.length < 2) return plan;
  let out = plan.slice();
  /* كلمة غلطت فيها قبل كده تظهر تاني في الخانة التانية */
  const rev = reviewExercise();
  if (rev && !out.some(function(e){ return e.ex && rev.ex && e.ex.id === rev.ex.id; })) {
    out.splice(1, 0, rev);
  }
  /* مفيش نوعين متتاليين زي بعض */
  for (let i = 1; i < out.length; i++) {
    if (out[i].t === out[i - 1].t) {
      for (let j = i + 1; j < out.length; j++) {
        if (out[j].t !== out[i - 1].t) { const tmp = out[i]; out[i] = out[j]; out[j] = tmp; break; }
      }
    }
  }
  /* match مرة واحدة على الأقل وبعد أول ٣ خانات */
  const mi = out.findIndex(function(e){ return e.t === 'match'; });
  if (mi >= 0 && mi < 3) { const m = out.splice(mi, 1)[0]; out.splice(Math.min(out.length, 4), 0, m); }
  /* خلط ثابت لكل درس عشان الإيقاع يختلف من درس لدرس */
  const rnd = seededRand((seed || 1) * 977 + out.length);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    const tmp = out[i]; out[i] = out[j]; out[j] = tmp;
  }
  /* أعِد فرض منع التكرار المتتالي بعد الخلط */
  for (let i = 1; i < out.length; i++) {
    if (out[i].t === out[i - 1].t) {
      for (let j = i + 1; j < out.length; j++) {
        if (out[j].t !== out[i - 1].t) { const tmp = out[i]; out[i] = out[j]; out[j] = tmp; break; }
      }
    }
  }
  const mi2 = out.findIndex(function(e){ return e.t === 'match'; });
  if (mi2 >= 0 && mi2 < 3) { const m = out.splice(mi2, 1)[0]; out.splice(Math.min(out.length, 4), 0, m); }
  /* لو المستخدم بيتقن، قدّم التمارين الإنتاجية (كتابة/ترتيب/فراغ) */
  try {
    if (masteredCount() >= 8) {
      const prod = out.filter(function(e){ return e.t === 'write' || e.t === 'bank' || e.t === 'fill'; });
      const rest = out.filter(function(e){ return !(e.t === 'write' || e.t === 'bank' || e.t === 'fill'); });
      out = prod.slice(0, 4).concat(rest, prod.slice(4));
    }
  } catch(e) {}
  /* الطول 9..13 حسب حجم الدرس */
  let target = 13;
  try {
    const rec = contentLessonFor(seed);
    const n = (rec && rec.lesson && rec.lesson.items) ? rec.lesson.items.length : 5;
    target = Math.max(9, Math.min(13, n * 2 + 1));
  } catch(e) {}
  if (out.length > target) {
    /* القص بعدل: نشيل من النوع الأكتر تكرارًا، ومن غير ما نشيل آخر تمرين من أي نوع */
    const work = out.slice();
    const keep = {};
    work.forEach(function(e){ keep[e.t] = 1; });
    while (work.length > target) {
      const cnt = {};
      work.forEach(function(e){ cnt[e.t] = (cnt[e.t] || 0) + 1; });
      let pick = null, best = 1;
      Object.keys(cnt).forEach(function(t){ if (cnt[t] > (keep[t] || 1) && cnt[t] > best) { best = cnt[t]; pick = t; } });
      if (!pick) break;
      for (let i = work.length - 1; i >= 0; i--) { if (work[i].t === pick) { work.splice(i, 1); break; } }
    }
    out = work;
  }
  /* ترتيب نهائي: ابدأ بمعنى/سمع، خلّص بكتابة/فراغ، ومفيش نوعين ورا بعض */
  function fix(){
    for (let i = 1; i < out.length; i++) {
      if (out[i].t === out[i - 1].t) {
        let done = false;
        for (let j = i + 1; j < out.length; j++) {
          if (out[j].t !== out[i - 1].t) { const t2 = out[i]; out[i] = out[j]; out[j] = t2; done = true; break; }
        }
        if (!done) for (let j = 0; j < i - 1; j++) {
          if (out[j].t !== out[i - 1].t && out[j].t !== out[i].t) { const t3 = out[i]; out[i] = out[j]; out[j] = t3; break; }
        }
      }
    }
  }
  fix();
  const firstOk = function(t){ return t === 'word' || t === 'listen'; };
  if (!firstOk(out[0].t)) {
    const k = out.findIndex(function(e){ return firstOk(e.t); });
    if (k > 0) { const a = out.splice(k, 1)[0]; out.unshift(a); }
  }
  const lastOk = function(t){ return t === 'write' || t === 'fill' || t === 'bank'; };
  if (!lastOk(out[out.length - 1].t)) {
    const k2 = out.map(function(e){ return e.t; }).lastIndexOf('fill');
    const k3 = k2 >= 0 ? k2 : out.map(function(e){ return e.t; }).lastIndexOf('write');
    if (k3 > 0) { const b = out.splice(k3, 1)[0]; out.push(b); }
  }
  fix();
  return out;
}

function hardList(){ try { return JSON.parse(localStorage.getItem('vio.hard') || '[]'); } catch(e){ return []; } }
function hardAdd(id){ if (!id) return; const l = hardList(); if (l.indexOf(id) >= 0) return; l.unshift(id); try { localStorage.setItem('vio.hard', JSON.stringify(l.slice(0, 20))); } catch(e){} }
function itemLesson(itemId){
  const us = contentUnits();
  for (let i = 0; i < us.length; i++) {
    const ls = us[i].lessons || [];
    for (let j = 0; j < ls.length; j++) {
      const items = ls[j].items || [];
      for (let k = 0; k < items.length; k++) if (items[k].id === itemId) return { lesson: ls[j], unit: us[i] };
    }
  }
  return null;
}
function variantOf(itemId, avoidType){
  try {
    const it = contentItem(itemId);
    if (!it) return null;
    const rec = itemLesson(itemId);
    const lesson = rec ? rec.lesson : null;
    const others = ((lesson && lesson.items) || []).filter(function(x){ return x.id !== itemId && x.ar && x.ar !== it.ar; }).slice(0, 3);
    const distr = others.map(function(x, i){ return {id: 'v' + i, text: x.ar, lang: 'ar'}; });
    if (distr.length < 2) return null;
    const opts = [{id: 'a0', text: it.ar, lang: 'ar'}].concat(distr);
    const shuffled = opts.slice().sort(function(a, b){ return (a.id === 'a0' ? -1 : b.id === 'a0' ? 1 : 0); });
    const order = opts.slice(1).concat([opts[0]]);
    const nextType = avoidType === 'listen' ? 'write' : (avoidType === 'write' ? 'word' : 'listen');
    const base = {variant: true};
    if (nextType === 'write') {
      base.t = 'write';
      base.ex = {id: 'var-' + itemId, item_id: itemId, answer_text_en: it.en, answer_text_ar: it.ar};
      base.sent = {en: it.en, ar: it.ar};
    } else if (nextType === 'listen') {
      base.t = 'listen';
      base.ex = {id: 'var-' + itemId, item_id: itemId, audio_en: it.en, answer_text_ar: it.ar, answer_option_id: 'a0', options: order};
      base.word = {id: 'a0', en: it.en, ar: it.ar};
      base.opts = order;
    } else {
      base.t = 'word';
      base.ex = {id: 'var-' + itemId, item_id: itemId, prompt_en: it.en, answer_text_ar: it.ar, answer_option_id: 'a0', options: order};
      base.word = {id: 'a0', en: it.en, ar: it.ar};
      base.opts = order;
    }
    return base;
  } catch(e) { return null; }
}
function wrongExercise(){
  const list = wrongStore();
  for (let i = 0; i < list.length; i++) {
    const w = list[i];
    if (w && w.snap && w.snap.ex && w.snap.ex.id) return w.snap;
  }
  return null;
}
function lessonHash(str){
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0) % 100000;
}
function contentPlan(no){
  const rec = contentLessonFor(no);
  if (!rec || !window.CT || !CT.buildLessonPlan) return null;
  try {
    try { ensureUnitAudio(); } catch(e) {}
    let plan = CT.buildLessonPlan(rec.lesson, {seed: (rec.lesson && rec.lesson.id) || ('L' + no)}).map(adaptContentExercise);
    plan = tunePlan(plan, lessonHash((rec.lesson && rec.lesson.id) || ('L' + no)) + 1);
    if (!REVIEW_MODE) {
      const w = wrongExercise();
      if (w && !plan.some(function(e){ return e && e.ex && w.ex && e.ex.id === w.ex.id; })) {
        plan.splice(Math.min(1, plan.length), 0, w);
      }
    }
    for (let i = 1; i < plan.length; i++) {
      if (plan[i].t === plan[i - 1].t) {
        for (let j = i + 1; j < plan.length; j++) {
          if (plan[j].t !== plan[i - 1].t) { const t2 = plan[i]; plan[i] = plan[j]; plan[j] = t2; break; }
        }
      }
    }
    /* «اسمع واختر»: تمرينين سماع على الأقل في الدرس، والخيارات من نفس الوحدة */
    if (!REVIEW_MODE && !L.checkpoint && !TYPE_PIN) {
      const listens = plan.filter(function(e){ return e && e.t === 'listen'; }).length;
      /* تمرين سماع زيادة في كل درس فوق اللي في المنهج، وبالحد الأدنى ٣ */
      const target = Math.max(3, listens + 1);
      const add = Math.max(0, target - listens);
      if (add) {
        const usedEn = {};
        plan.forEach(function(e){ if (e && e.t === 'listen' && e.word && e.word.en) usedEn[e.word.en] = 1; });
        const lessonWords = plan.filter(function(e){ return e && e.word && e.word.en && e.word.ar; }).map(function(e){ return e.word; });
        let unitWords = [];
        try {
          const rec = contentLessonFor(lessonState.no);
          const lid = rec && rec.lesson ? rec.lesson.id : null;
          const units = contentUnits() || [];
          for (let u = 0; u < units.length && !unitWords.length; u++) {
            const ls = units[u].lessons || [];
            const hit = ls.some(function(x){ return x && x.lesson && x.lesson.id === lid; });
            if (!hit) continue;
            ls.forEach(function(x){ ((x.lesson && x.lesson.items) || []).forEach(function(it){ if (it && it.en && it.ar) unitWords.push(it); }); });
          }
        } catch(e) { unitWords = []; }
        /* الخيارات بتتعرض بالعربي زي تمرين السماع الأصلي، والـid ثابت ومش مشترك */
        const mk = function(w){ return { id: 's:' + String(w.en).toLowerCase().trim(), en: w.en, ar: w.ar, text: w.ar }; };
        const pool = unitWords.concat(lessonWords);
        const cands = lessonWords.filter(function(w){ return !usedEn[w.en]; });
        for (let n = 0; n < add && cands.length; n++) {
          const w = cands.shift();
          const answer = mk(w);
          const seen = {}; seen[answer.id] = 1;
          const seenEn = {}; seenEn[String(answer.en).toLowerCase()] = 1;
          const seenAr = {}; seenAr[answer.ar] = 1;
          const opts = [answer];
          for (let q = 0; q < pool.length && opts.length < 4; q++) {
            const o = mk(pool[q]);
            const kEn = String(o.en || '').toLowerCase();
            if (seen[o.id] || !o.ar || seenEn[kEn] || seenAr[o.ar]) continue;
            seen[o.id] = 1; seenEn[kEn] = 1; seenAr[o.ar] = 1; opts.push(o);
          }
          if (opts.length < 4) continue;
          plan.splice(Math.max(1, plan.length - 2 - n * 2), 0, {
            t: 'listen', id: 'lst-' + answer.id, word: answer, opts: shuffle(opts, lessonHash(answer.id))
          });
        }
      }
    }
    /* تمرين نطق واحد في كل درس — عشان مهمة «اتكلم» اليومية تبقى قابلة للتنفيذ */
    if (!REVIEW_MODE && !L.checkpoint && !TYPE_PIN) {
      const spoken = plan.filter(function(e){ return e && e.word && e.word.en; }).map(function(e){ return e.word; });
      const already = plan.some(function(e){ return e && e.t === 'speak'; });
      if (spoken.length && !already) {
        const w = spoken[Math.min(spoken.length - 1, Math.floor(spoken.length / 2))];
        const sid = 'spk-' + (w.id || w.en);
        plan.splice(Math.max(1, plan.length - 1), 0, {
          t: 'speak', id: sid, word: w, sent: null,
          ex: { id: sid, type: 'speak_word', item_id: w.id || null, answer_text_en: w.en, answer_text_ar: w.ar, audio_en: w.en, accept: [] }
        });
      }
    }
    if (TYPE_PIN) { const f = plan.filter(function(e){ return e.t === TYPE_PIN; }); if (f.length) plan = f; }
    return plan.length ? plan : null;
  } catch(e) { return null; }
}

/* ===== تحديد المستوى من بنك المحتوى (PLACEMENT + scorePlacement) ===== */
function placementBank(){
  if (window.CT && CT.placement && CT.placement.questions) return CT.placement.questions;
  return null;
}
function placementState(){
  if (!state.place) state.place = {i: 0, answers: []};
  return state.place;
}
SCREENS.placementquiz = function(){
  const bank = placementBank();
  const ps = placementState();
  if (!bank) return SCREENS.quiz();
  const q = bank[Math.min(ps.i, bank.length - 1)];
  const pct = Math.round(ps.i / bank.length * 100);
  return '<div class="topline"><button class="skip" data-back>' + ICONS.arrow + '</button>' +
      '<div class="progress"><i style="width:' + pct + '%"></i></div></div>' +
    '<h1 class="lessonq">حدد مستواك</h1>' +
    '<div class="quizword" dir="ltr">' + q.prompt_en + '</div>' +
    '<p class="quizq">' + (q.prompt_ar || 'اختار الإجابة الصح') + '</p>' +
    '<div class="opts quizopts">' + q.options.map(function(o){
      return '<button class="opt" data-place-opt="' + o.id + '"><span dir="ltr">' + o.text + '</span></button>';
    }).join('') + '</div>' +
    '<div class="quizcount">سؤال ' + (ps.i + 1) + ' من ' + bank.length + '</div>';
};
function placementAnswer(optionId){
  const bank = placementBank();
  const ps = placementState();
  const q = bank[ps.i];
  ps.answers.push({id: q.id, optionId: optionId});
  ps.i++;
  if (ps.i >= bank.length) {
    let res = null;
    try { res = CT.scorePlacement(ps.answers); } catch(e) { res = null; }
    state.place = null;
    if (res) {
      state.placementResult = {label: res.label_ar, message: res.message_ar, unitId: res.startUnitId, unitIndex: res.startUnitIndex, percent: res.percent, lessonId: res.startLessonId};
      const lessons = contentLessons();
      let idx = lessons.findIndex(function(x){ return x.lesson.id === res.startLessonId; });
      if (idx >= 0) {
        idx = Math.max(0, Math.min(lessonTotal(), idx));      /* نتحقق من الرقم قبل ما نكتبه */
        let cur = 0;
        try { cur = Number(localStorage.getItem('violingo.progress') || 0) || 0; } catch(e){}
        if (idx > cur) { try { localStorage.setItem('violingo.progress', String(idx)); } catch(e){} }
      }
      const lvl = Math.max(0, Math.min(3, (res.startUnitIndex || 1) - 1));
      state.level = lvl;
      state.quiz = null;
      try { localStorage.setItem('vio.placement', JSON.stringify({percent: res.percent || 0, unit: res.startUnitId || null, unitIndex: res.startUnitIndex || 1, at: dayKey(new Date())})); } catch(e){}
    }
    save();
    try {
      const pr = profileState();
      pr.quiz = null;
      pr.quizDone = true;
      pr.onboarded = true;
      if (pr.level === null || pr.level === undefined) pr.level = state.level || 0;
      pr.placement = {percent: (res && res.percent) || 0, unit: (res && res.startUnitId) || null, unitIndex: (res && res.startUnitIndex) || 1, at: dayKey(new Date())};
      profileWrite(pr);
    } catch(e){}
    sfxComplete();
    render('placementresult');
    return;
  }
  sfxTap();
  render('placementquiz');
}
SCREENS.placementresult = function(){
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem('vio.placement') || 'null'); } catch(e){}
  const r = state.placementResult || (saved ? {percent: saved.percent || 0, unitIndex: saved.unitIndex || 1} : {percent: 0, unitIndex: 1});
  /* رقم واحد بس للوحدة، والعنوان والرسالة والكارت كلهم بيتحسبوا منه */
  const ui = Math.max(1, Number(r.unitIndex) || 1);
  const pct = Math.max(0, Math.min(100, Number(r.percent) || 0));
  const LV = { 1: 'مبتدئ', 2: 'أساسي', 3: 'متوسط', 4: 'متقدم' };
  const label = (pct >= 100 || ui >= 4) ? 'متقدم' : (LV[ui] || 'مبتدئ');
  const msg = (pct >= 100)
    ? 'جاوبت كل الأسئلة صح، فهنبدأ من الوحدة ' + String(ui) + '.'
    : (ui <= 1 ? 'هنبدأ من الأول خالص، من الوحدة ' + String(1) + '.' : 'مستواك كويس، فهنبدأ من الوحدة ' + String(ui) + '.');
  return '<div class="hubscroll"><div class="plresult">' +
    '<h1 class="ctitle">مستواك: ' + label + '</h1>' +
    '<p class="csub">' + msg + '</p>' +
    '<div class="cstats">' +
      '<div class="cstat"><span class="cnum" dir="ltr">' + String(pct) + '%</span><span class="clab">جاوبت صح</span></div>' +
      '<div class="cstat"><span class="cnum" dir="ltr">' + String(ui) + '</span><span class="clab">الوحدة</span></div>' +
    '</div>' +
    '<button class="primary" data-placement-go>يلا نبدأ</button>' +
    '<button class="secondary" data-placement-back>رجوع للمسار</button>' +
  '</div></div>';
};
document.addEventListener('click', function(e){
  const b = e.target.closest('[data-place-opt]');
  if (b) { placementAnswer(b.dataset.placeOpt); return; }
  if (e.target.closest('[data-placement-go]')) {
    sfxTap();
    /* «يلا نبدأ» بيفتح الدرس المقترح على طول — من غير رجوع للمسار.
       الرقم هو أول درس لسه مخلصتوش، والتقدم اتظبط في placementAnswer على أول درس في النتيجة. */
    var opened = false;
    try {
      lessonState.no = Math.min(lessonTotal(), progDone() + 1);
      window.__OPEN_NO = 0;
      go('lesson');
      opened = true;
    } catch(_e2) { opened = false; }
    var cur = (document.querySelector('#app section.active') || {}).id;
    if (!opened || cur !== 'lesson') render('path');
    return;
  }
  if (e.target.closest('[data-placement-back]')) { sfxTap(); render('path'); return; }
}, true);
/* لينك مباشر لدرس: ?lesson=3&type=word#lesson */
(function lessonDeepLink(){
  if (LESSON_PIN === null) return;
  const open = function(){
    try {
      if (LESSON_PIN > progDone() + 1) { toast('الدرس ده لسه مقفول'); go('path'); return; }
      lessonState.no = LESSON_PIN - 1;   /* startLesson بيزوّد واحد */
      startLesson(); go('lesson');
    } catch(e) {}
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function(){ setTimeout(open, 900); });
  else setTimeout(open, 900);
})();

/* ===== 8-ج: دوري محلي بيتجدد كل أسبوع (من غير حساب) ===== */
const PEER_NAMES = ['مريم','يوسف','سلمى','كريم','نور','أحمد','هبة','عمر','ملك','زياد'];
function seededRand(seed){
  let s = seed % 2147483647; if (s <= 0) s += 2147483646;
  return function(){ s = s * 16807 % 2147483647; return (s - 1) / 2147483646; };
}
function leagueRows(){
  /* من غير أسماء متولّدة: الترتيب الحقيقي بييجي من السحابة، ولو مفيش حساب بنعرض صفك بس */
  const myXp = Math.max(weekXp(), todayXp());
  return [{ name: 'أنت', xp: myXp, me: true }];
}
function leagueMedal(i){
  const c = ['var(--c-f2c31d-fg)', 'var(--c-cfd8e3-fg)', 'var(--c-d08a4a-fg)'][i] || 'var(--c-4a4458-bg)';
  return '<span class="lmedal" style="background:' + c + '">' + (i + 1) + '</span>';
}
const _boardCloud = SCREENS.board;
SCREENS.board = function(){
  try {
    if (window.SB && SB.sess) return _boardCloud();
  } catch(e){}
  const rows = leagueRows();
  const myRank = rows.findIndex(function(r){ return r.me; }) + 1;
  const above = rows[myRank - 2];
  const gap = above ? Math.max(0, above.xp - rows[myRank - 1].xp) : 0;
  const list = rows.map(function(r, i){
    const promo = i < 3, drop = i >= rows.length - 2;
    const line = (i === 3 ? '<div class="lzone promo">منطقة الترقية</div>' : '') +
                 (i === rows.length - 2 ? '<div class="lzone drop">منطقة الهبوط</div>' : '');
    return line + '<div class="lrow' + (r.me ? ' me' : '') + (promo ? ' up' : '') + (drop ? ' down' : '') + '">' +
      (i < 3 ? leagueMedal(i) : '<span class="lrank">' + (i + 1) + '</span>') +
      '<span class="lav">' + (r.name === 'أنت' ? T6.user : T6.bear) + '</span>' +
      '<span class="lnm">' + r.name + '</span>' +
      '<span class="lxp" dir="ltr">' + r.xp + ' XP</span></div>';
  }).join('');
  return '<div class="hubscroll">' +
    '<div class="sbar"><b style="font-size:16px">دوري الأسبوع ده</b><span class="lgnote">بيتجدد كل أسبوع</span></div>' +
    '<div class="boardhead">أنت #' + myRank + (gap ? ' · باقي ' + gap + ' XP وتطلع للمركز ' + (myRank - 1) : ' · أنت في المقدمة') + '</div>' +
    '<div class="lglist">' + list + '</div>' +
    '<p class="boardfoot">' + (rows.length > 1 ? 'الدوري بيتجدد كل أسبوع' : 'لسه مفيش حد تاني في الدوري — سجّل دخولك وتنافس مع أصحابك، أو كمّل لوحدك وتقدمك محفوظ على جهازك') + '</p>' +
  '</div>' + tabbar('board');
};

/* عدّاد القلوب: بيتحدث كل ثانية على شاشة القلوب */
setInterval(function(){
  try {
    if (window.current !== 'lesson') return;
    const el = document.querySelector('[data-nhnote]');
    if (!el) return;
    const p = profileState(), left = Number(p.heartsReadyAt || 0) - Date.now();
    if (left <= 0) { el.textContent = 'القلوب جاهزة — دوس جرّب تاني'; return; }
    const m = Math.floor(left / 60000), sec = Math.floor((left % 60000) / 1000);
    el.textContent = 'القلوب بترجع بعد ' + m + ':' + String(sec).padStart(2, '0');
  } catch(e){}
}, 1000);

/* صفّي الستريك المكسور عند الفتح (بعد ما كل حاجة تتحمّل) */
setTimeout(function(){ try { syncStreak(); } catch(e){} }, 300);

/* ===== إيقاف الصوت لما الصفحة تختفي (مكالمة/تبويب تاني) ===== */
(function(){
  function quiet(){
    try { if (typeof stopMic === 'function') stopMic(); } catch(e){}
    try { if ('speechSynthesis' in window) speechSynthesis.cancel(); } catch(e){}
    try { if (AUDIO.lastAudio) AUDIO.lastAudio.pause(); } catch(e){}
    try { if (AUDIO.pendingAudio) AUDIO.pendingAudio.pause(); } catch(e){}
    try { if (AUDIO.ctx && AUDIO.ctx.state === 'running') AUDIO.ctx.suspend(); } catch(e){}
  }
  function back(){
    try { if (AUDIO.ctx && AUDIO.ctx.state === 'suspended' && settingsGet().music) AUDIO.ctx.resume(); } catch(e){}
  }
  document.addEventListener('visibilitychange', function(){ if (document.hidden) quiet(); else back(); });
  window.addEventListener('pagehide', quiet);
})();

/* ===== peek — فتح درس للعرض بس، بدون أي كتابة محلية أو على السيرفر ===== */
(function(){
  try{
    const v = new URLSearchParams(location.search).get('peek');
    if (!v) return;
    const m = /^u(\d+)l(\d+)$/.exec(String(v).trim().toLowerCase());
    if (!m) return;
    window.__PEEK__ = true;
    try{
      const proto = Object.getPrototypeOf(window.localStorage);
      const origSet = proto.setItem;
      proto.setItem = function(k, v){ if (window.__PEEK__) return; return origSet.call(this, k, v); };
    }catch(e){}
    const unit = +m[1], lesson = +m[2];
    const us = contentUnits();
    let gi = 0, no = 0;
    for (let i = 0; i < us.length; i++){
      if (i + 1 === unit) { no = gi + lesson - 1; break; }
      gi += (us[i].lessons || []).length;
    }
    if (!no) return;
    setTimeout(function(){
      try{
        state.onboarded = true;
        lessonState.no = no;
        render('lesson');
        startLesson();
        const tag = document.createElement('div');
        tag.textContent = 'وضع المعاينة — قراءة فقط';
        tag.style.cssText = 'position:fixed;top:6px;left:50%;transform:translateX(-50%);background:var(--c-7c3aed-bg);color:var(--c-fff);font:600 11px Baloo,sans-serif;padding:3px 10px;border-radius:99px;z-index:9999;opacity:.9';
        document.body.appendChild(tag);
      }catch(e){}
    }, 60);
  }catch(e){}
})();

/* ===== المنهج بيتحمّل بعد أول رسم (مش على المسار الحرج) ===== */
try {
  window.__CURR_BOOT__ = true;
  setTimeout(function(){ try { ensureCurriculum(); } catch(e){} }, 400);
} catch(e) {}

/* ===== كروت الرئيسية (٢٢ كارت) + صفحاتها ===== */
(function(){
  if (window.__CARDS_OK) return;
  window.__CARDS_OK = 1;

  /* فتح درس برقمه بالظبط — من غير أي زيادة تلقائية، ومفيش درس في وحدة مقفولة */
  function openLesson(no){
    try {
      var cap = Math.min(lessonTotal(), progDone() + 1);
      var n = Math.max(1, Math.min(Number(no) || cap, cap));
      lessonState.no = n;
      window.__OPEN_NO = 1;
      L.checkpoint = null;
      startLesson();
      go('lesson');
    } catch(e){}
  }
  function ps(){ try { return profileState() || {}; } catch(e){ return {}; } }
  function st(){ try { return liveStreak(); } catch(e){ return 0; } }
  function tx(){ try { return todayXp(); } catch(e){ return 0; } }
  function goal(){ var p = ps(); return Number(p.goal || 20); }
  function gems(){ try { return gemsGet(); } catch(e){ return 0; } }
  function done(){ try { return progDone(); } catch(e){ return 0; } }
  function total(){ try { return lessonTotal(); } catch(e){ return 50; } }
  function items(){
    try {
      var out = [];
      (CT.allLessons ? CT.allLessons() : []).forEach(function(x){
        (x.lesson.items || []).forEach(function(it){ out.push(it); });
      });
      return out;
    } catch(e){ return []; }
  }
  function dayKeyOf(d){ return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function weekDays(){
    var p = ps(), days = p.days || {}, out = [];
    for (var i = 6; i >= 0; i--){
      var d = new Date(); d.setDate(d.getDate() - i);
      out.push({ key: dayKeyOf(d), on: !!days[dayKeyOf(d)] });
    }
    return out;
  }
  function levelName(){
    var n = done();
    if (n >= 40) return 'متقدّم';
    if (n >= 25) return 'متوسط';
    if (n >= 10) return 'أساسي';
    return 'مبتدئ';
  }
  function head(title){
    var back = (typeof ICONS !== 'undefined' && ICONS.arrow) ? ICONS.arrow : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    return '<div class="sbar"><button class="ava" data-tab="path" aria-label="رجوع">' + back + '</button>' +
      '<b style="font-size:15px">' + title + '</b><span class="spacer"></span></div>';
  }
  function bar(val, max){
    var pct = Math.max(0, Math.min(100, Math.round((val / (max || 1)) * 100)));
    return '<div class="gbar"><i style="width:' + pct + '%"></i></div>';
  }

  /* ---------- صفحات الكروت ---------- */
  SCREENS.gToday = function(){
    var p = ps(), t = tx(), g = goal();
    return '<div class="hubscroll">' + head('هدف اليوم') +
      '<div class="gcard"><div class="gnum" dir="ltr">' + Math.min(t, g) + ' / ' + g + ' XP</div>' + bar(t, g) +
      '<p class="gsub">' + (t >= g ? 'خلصت هدف النهاردة — النهاردة ' + t + ' XP. تحفة!' : 'فاضل ' + (g - t) + ' XP توصل لهدفك.') + '</p>' +
      '<button class="primary" data-tab="lesson">ابدأ درس</button></div>' +
      '<div class="gcard"><div class="grow"><span>الستريك</span><b dir="ltr">' + st() + ' يوم</b></div>' +
      '<div class="grow"><span>الجواهر</span><b dir="ltr">' + gems() + '</b></div>' +
      '<div class="grow"><span>دروس خلصتها</span><b dir="ltr">' + done() + ' / ' + total() + '</b></div></div>' +
      tabbar('path') + '</div>';
  };

  SCREENS.gWord = function(){
    var all = items(); if (!all.length) return '<div class="hubscroll">' + head('كلمة اليوم') + '<div class="gcard"><p class="gsub">المنهج لسه بيتحمّل.</p></div>' + tabbar('path') + '</div>';
    var d = new Date(); var idx = (d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % all.length;
    var w = all[idx];
    return '<div class="hubscroll">' + head('كلمة اليوم') +
      '<div class="gcard gcenter"><div class="gbig" dir="ltr">' + (w.en || '') + '</div><div class="gar">' + (w.ar || '') + '</div>' +
      (w.example ? '<div class="gex" dir="ltr">' + w.example.en + '</div><div class="gar">' + w.example.ar + '</div>' : '') +
      '<button class="secondary" data-say="' + String(w.en || '').replace(/"/g, '&quot;') + '">اسمع الكلمة</button></div>' +
      '<div class="gcard"><div class="grow"><span>كلمات المنهج</span><b dir="ltr">' + all.length + '</b></div>' +
      '<div class="grow"><span>جواهرك</span><b dir="ltr">' + gems() + '</b></div></div>' + tabbar('path') + '</div>';
  };

  SCREENS.gAch = function(){
    var p = ps(), lessons = Number(p.lessons || 0), s = st(), xp = Number(p.xp || 0), g = gems();
    var list = [
      { ok: lessons >= 1, t: 'أول درس', s: 'خلّص درس واحد' },
      { ok: s >= 3, t: '3 أيام ورا بعض', s: 'حافظ على الستريك 3 أيام' },
      { ok: xp >= 100, t: '100 XP', s: 'اجمع 100 نقطة خبرة' },
      { ok: lessons >= 10, t: '10 دروس', s: 'خلّص 10 دروس' },
      { ok: g >= 50, t: '50 جوهرة', s: 'اجمع 50 جوهرة' },
      { ok: s >= 7, t: 'أسبوع كامل', s: 'ستريك 7 أيام' }
    ];
    return '<div class="hubscroll">' + head('الإنجازات والشارات') +
      '<div class="gcard">' + list.map(function(a){
        return '<div class="grow gach' + (a.ok ? ' on' : '') + '"><span>' + (a.ok ? '★ ' : '☆ ') + a.t + '</span><b>' + (a.ok ? 'مفتوح' : a.s) + '</b></div>';
      }).join('') + '</div>' + tabbar('path') + '</div>';
  };

  SCREENS.gWeek = function(){
    var w = weekDays(), on = w.filter(function(d){ return d.on; }).length;
    var p = ps();
    return '<div class="hubscroll">' + head('ملخص الأسبوع') +
      '<div class="gcard"><div class="gweek">' + w.map(function(d){ return '<i class="' + (d.on ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<div class="grow"><span>أيام نشاط</span><b dir="ltr">' + on + ' / 7</b></div>' +
      '<div class="grow"><span>XP النهاردة</span><b dir="ltr">' + tx() + '</b></div>' +
      '<div class="grow"><span>إجمالي XP</span><b dir="ltr">' + Number(p.xp || 0) + '</b></div>' +
      '<div class="grow"><span>الستريك</span><b dir="ltr">' + st() + '</b></div></div>' + tabbar('path') + '</div>';
  };

  SCREENS.gTrans = function(){
    return '<div class="hubscroll">' + head('مترجم سريع') +
      '<div class="gcard"><input class="ginput" id="gTransIn" placeholder="اكتب كلمة عربي أو إنجليزي" dir="auto">' +
      '<button class="primary" id="gTransGo">ترجم</button><div id="gTransOut" class="gout"></div></div>' + tabbar('path') + '</div>';
  };

  SCREENS.gLevel = function(){
    var n = done(), t = total();
    return '<div class="hubscroll">' + head('مستواك الحالي') +
      '<div class="gcard gcenter"><div class="gbig">' + levelName() + '</div>' + bar(n, t) +
      '<p class="gsub">خلصت ' + n + ' من ' + t + ' درس.</p>' +
      '<button class="secondary" data-tab="placementquiz">اختبر مستواك</button></div>' + tabbar('path') + '</div>';
  };

  SCREENS.gGoalWeek = function(){
    var w = weekDays(), on = w.filter(function(d){ return d.on; }).length, target = 5;
    return '<div class="hubscroll">' + head('هدف الأسبوع') +
      '<div class="gcard"><div class="gnum" dir="ltr">' + on + ' / ' + target + ' أيام</div>' + bar(on, target) +
      '<div class="gweek">' + w.map(function(d){ return '<i class="' + (d.on ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
      '<p class="gsub">' + (on >= target ? 'وصلت لهدف الأسبوع. كمّل كده!' : 'فاضل ' + ((target-on)===1 ? 'يوم واحد' : ((target-on)===2 ? 'يومين' : (target-on) + ' أيام')) + ' توصل لهدف الأسبوع.') + '</p>' +
      '<button class="primary" data-tab="lesson">كمّل درس</button></div>' + tabbar('path') + '</div>';
  };

  SCREENS.gWords = function(){
    var all = items();
    return '<div class="hubscroll">' + head('مكتبة الكلمات') +
      '<div class="gcard"><input class="ginput" id="gWordsIn" placeholder="دوّر على كلمة" dir="auto">' +
      '<div id="gWordsList" class="glist">' + all.slice(0, 40).map(function(w){
        return '<div class="gword"><b dir="ltr">' + (w.en || '') + '</b><span>' + (w.ar || '') + '</span></div>';
      }).join('') + '</div><p class="gsub" id="gWordsCount">' + all.length + ' كلمة في المنهج</p></div>' + tabbar('path') + '</div>';
  };

  /* ===== شهادة ڤيولينجو — تصميم ملف علي (certificate-vio.webp) ===== */
  var VSC_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  var VSC_FALLBACK = 'متعلّم ڤيولينجو';
  function vscEsc(x){
    return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function vscSavedName(){
    var n = '';
    try { n = settingsGet().name || ''; } catch(e){}
    if (!n) { try { n = (ps() || {}).name || ''; } catch(e){} }
    return String(n).replace(/[\r\n\t]+/g, ' ').slice(0, 40);
  }
  function vscDateText(){
    var d = new Date();
    return VSC_MONTHS[d.getMonth()] + ' ' + d.getDate() + ', ' + d.getFullYear();
  }
  function vscStyle(){
    if (document.getElementById('vscCSS')) return;
    var st = document.createElement('style');
    st.id = 'vscCSS';
    st.textContent =
      '.vscwrap{margin:8px 0 6px}' +
      '.vscframe{position:relative;width:100%;border-radius:10px;overflow:hidden;background:#2b0a4d;box-shadow:0 8px 22px rgba(0,0,0,.35);cursor:zoom-in}' +
      '.vscbg{display:block;width:100%;height:100%;object-fit:cover;user-select:none;-webkit-user-select:none;-webkit-user-drag:none}' +
      '.vscname,.vscdate{position:absolute;color:#370a7a;font-family:Georgia,"Times New Roman","Noto Serif",serif;font-weight:700;line-height:1;white-space:nowrap;pointer-events:none;margin:0;padding:0}' +
      '.vscname{left:65.72%;transform:translateX(-50%)}' +
      '.vscdate{left:33.98%}' +
      '.vscform{margin:12px 0 10px}' +
      '.vscform .lglab{display:block;margin:0 0 6px}' +
      '.vsczoom{position:fixed;left:0;top:0;right:0;bottom:0;z-index:99999;background:rgba(8,3,20,.94);display:flex;align-items:center;justify-content:center;padding:10px}' +
      '.vsczoom .vscframe{width:min(96vw,148vh);max-width:96vw;border-radius:10px;box-shadow:none;cursor:zoom-out}' +
      '.vsczoomx{position:fixed;top:calc(10px + env(safe-area-inset-top));right:14px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.18);color:#fff;font-size:24px;line-height:38px;text-align:center;z-index:100000;cursor:pointer}' +
      'body.vsc-printing .vscframe{width:281mm!important;max-width:281mm!important;margin:0 auto!important}' +
      '@media print{@page{size:A4 landscape;margin:8mm}' +
        'html,body{height:auto!important;max-height:194mm!important;overflow:hidden!important;background:#fff!important;margin:0!important}' +
        '#app{position:static!important;max-width:none!important;width:100%!important;height:auto!important;box-shadow:none!important;border-radius:0!important;overflow:visible!important;background:#fff!important}' +
        '#about-wrap,#about{display:none!important}' +
        '#app>*{display:none!important}' +
        '#app section.screen{display:none!important}' +
        '#app section.screen.active{display:block!important;position:static!important;height:auto!important;overflow:visible!important;opacity:1!important}' +
        '#app section.screen.active .hubscroll{display:block!important;overflow:visible!important;height:auto!important;max-height:none!important;padding:0!important;margin:0!important}' +
        '#app section.screen.active .hubscroll>*{display:none!important}' +
        '#app section.screen.active .hubscroll>.vscwrap{display:block!important}' +
        '.vscwrap{position:static!important;margin:0!important;padding:0!important;width:100%!important}' +
        '.vscframe{box-shadow:none!important;border-radius:0!important;cursor:default!important;margin:0!important}' +
        '.vsczoom{display:none!important}}';
    document.head.appendChild(st);
  }
  /* مقاس الشهادة: كل حاجة بتتحسب من عرض الإطار عشان تطلع مظبوطة على أي شاشة */
  function vscFit(){
    var frames = document.querySelectorAll('.vscframe');
    for (var i = 0; i < frames.length; i++){
      var fr = frames[i];
      var nm = fr.querySelector('.vscname'), dt = fr.querySelector('.vscdate');
      var W = Math.round(fr.clientWidth);
      if (!W || !nm) continue;
      var H = Math.round(W * 1024 / 1536);
      fr.style.height = H + 'px';
      var fs = W * 0.0335, maxw = W * 0.449, guard = 0;
      nm.style.fontSize = fs.toFixed(2) + 'px';
      while (nm.scrollWidth > maxw && fs > W * 0.011 && guard < 80){
        fs *= 0.95; nm.style.fontSize = fs.toFixed(2) + 'px'; guard++;
      }
      /* خط الأساس محسوب على تصميم 1536×1024: الاسم فوق الخط عند 626، التاريخ عند 929 */
      nm.style.bottom = (H - H * 626 / 1024 - fs * 0.151).toFixed(2) + 'px';
      if (dt){
        var fd = W * 0.0208;
        dt.style.fontSize = fd.toFixed(2) + 'px';
        dt.style.left = (W * 522 / 1536).toFixed(2) + 'px';
        dt.style.bottom = (H - H * 929 / 1024 - fd * 0.151).toFixed(2) + 'px';
      }
      fr.setAttribute('data-w', String(W));
    }
  }
  function vscTick(){
    var frames = document.querySelectorAll('.vscframe');
    for (var i = 0; i < frames.length; i++){
      if (frames[i].getAttribute('data-w') !== String(Math.round(frames[i].clientWidth))) { vscFit(); return; }
    }
  }
  function vscSetName(txt){
    var nm = document.querySelectorAll('.vscname');
    var v = String(txt || '').trim() || VSC_FALLBACK;
    for (var i = 0; i < nm.length; i++) nm[i].textContent = v;
    vscFit();
  }
  function vscOpenZoom(){
    if (document.querySelector('.vsczoom')) return;
    var src = document.querySelector('.vscwrap .vscframe');
    if (!src) return;
    var ov = document.createElement('div');
    ov.className = 'vsczoom';
    ov.innerHTML = '<div class="vscframe"><img class="vscbg" src="certificate-vio.webp" alt="شهادة إنجاز ڤيولينجو" width="1536" height="1024">' +
      '<div class="vscname"></div><div class="vscdate" dir="ltr"></div></div>' +
      '<button class="vsczoomx" aria-label="إغلاق">×</button>';
    var s1 = src.querySelector('.vscname'), s2 = src.querySelector('.vscdate');
    if (s1) ov.querySelector('.vscname').textContent = s1.textContent;
    if (s2) ov.querySelector('.vscdate').textContent = s2.textContent;
    document.body.appendChild(ov);
    vscFit();
    vscCenterOnName();
  }
  function vscCenterOnName(){
    var ov = document.querySelector('.vsczoom');
    if (!ov) return;
    var fr = ov.querySelector('.vscframe');
    if (!fr) return;
    var maxX = ov.scrollWidth - ov.clientWidth;
    if (maxX <= 0) return;
    var nameCx = fr.offsetLeft + fr.clientWidth * 0.6573;
    var want = nameCx - ov.clientWidth / 2;
    ov.scrollLeft = Math.max(0, Math.min(maxX, want));
  }
  function vscCloseZoom(){
    var ov = document.querySelector('.vsczoom');
    if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
  }
  var vscSaveT = null;
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('.vsczoomx')) { vscCloseZoom(); e.preventDefault(); e.stopPropagation(); return; }
    var zov = t.closest('.vsczoom');
    if (zov){
      if (zov.__vscDragMoved){ zov.__vscDragMoved = false; e.preventDefault(); e.stopPropagation(); return; }
      if (t === zov || !t.closest('.vsczoom .vscframe')) { vscCloseZoom(); e.preventDefault(); e.stopPropagation(); return; }
      e.stopPropagation(); return;
    }
    if (t.closest('.vscwrap .vscframe')) { vscOpenZoom(); e.preventDefault(); e.stopPropagation(); return; }
    if (t.closest('#gCertPrint')){
      e.preventDefault(); e.stopPropagation();
      document.body.classList.add('vsc-printing');
      vscFit();
      setTimeout(function(){ try { window.print(); } catch(err){} }, 90);
      return;
    }
  }, true);
  document.addEventListener('pointerdown', function(e){
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    var ov = e.target && e.target.closest ? e.target.closest('.vsczoom') : null;
    if (!ov || (e.target.closest && e.target.closest('.vsczoomx'))) return;
    if (ov.scrollWidth <= ov.clientWidth) return;
    var startX = e.clientX, startLeft = ov.scrollLeft, id = e.pointerId, moved = false;
    ov.style.cursor = 'grabbing';
    function move(ev){
      if (ev.pointerId !== id) return;
      var dx = ev.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      ov.scrollLeft = startLeft - dx;
      ev.preventDefault();
    }
    function up(ev){
      if (ev.pointerId !== id) return;
      document.removeEventListener('pointermove', move, true);
      document.removeEventListener('pointerup', up, true);
      document.removeEventListener('pointercancel', up, true);
      ov.style.cursor = '';
      if (moved) ov.__vscDragMoved = true;
    }
    document.addEventListener('pointermove', move, true);
    document.addEventListener('pointerup', up, true);
    document.addEventListener('pointercancel', up, true);
  }, true);
  window.addEventListener('afterprint', function(){
    document.body.classList.remove('vsc-printing');
    setTimeout(function(){ try { vscFit(); } catch(e){} }, 60);
  });
  document.addEventListener('keydown', function(e){ if (e.key === 'Escape') vscCloseZoom(); });
  document.addEventListener('input', function(e){
    var t = e.target;
    if (!t || t.id !== 'vscNameIn') return;
    var v = String(t.value || '').replace(/[\r\n\t]+/g, ' ').slice(0, 40);
    if (v !== t.value) t.value = v;
    vscSetName(v);
    clearTimeout(vscSaveT);
    vscSaveT = setTimeout(function(){
      try { var st = settingsGet(); st.name = v.trim(); settingsWrite(st); } catch(err){}
      try { if (typeof sbSchedulePush === 'function') sbSchedulePush(); } catch(err){}
    }, 500);
  });
  setInterval(vscTick, 500);

  SCREENS.gCert = function(){
    vscStyle();
    var name = vscSavedName();
    var shown = name || VSC_FALLBACK;
    setTimeout(function(){ try { vscFit(); } catch(e){} }, 0);
    return '<div class="hubscroll">' + head('شهادة إنجاز') +
      '<div class="vscwrap"><div class="vscframe" id="vscFrame" role="button" tabindex="0" aria-label="كبّر الشهادة">' +
        '<img class="vscbg" src="certificate-vio.webp" alt="شهادة إنجاز ڤيولينجو" width="1536" height="1024">' +
        '<div class="vscname" dir="auto">' + vscEsc(shown) + '</div>' +
        '<div class="vscdate" dir="ltr">' + vscDateText() + '</div>' +
      '</div></div>' +
      '<div class="vscform"><label class="lglab" for="vscNameIn">الاسم على الشهادة</label>' +
        '<input id="vscNameIn" class="lgin" maxlength="40" placeholder="اكتب اسمك…" value="' + vscEsc(name) + '" dir="auto" autocomplete="off">' +
      '</div>' +
      '<button class="secondary" id="gCertPrint">اطبع الشهادة</button>' + tabbar('path') + '</div>';
  };

  SCREENS.gTip = function(){
    var all = []; try { (CT.allLessons() || []).forEach(function(x){ if (x.lesson && x.lesson.tip_ar) all.push(x.lesson); }); } catch(e){}
    var d = new Date(); var l = all.length ? all[(d.getFullYear() * 372 + d.getMonth() * 31 + d.getDate()) % all.length] : null;
    return '<div class="hubscroll">' + head('نصيحة Vio') +
      '<div class="gcard"><div class="gbig2">' + (l ? l.title_ar : 'نصيحة اليوم') + '</div>' +
      '<p class="gtip">' + (l ? l.tip_ar : 'خد 3 دقايق كل يوم، أحسن من ساعة مرة في الأسبوع.') + '</p>' +
      (l ? '<button class="secondary" data-tab="lesson">افتح الدرس</button>' : '') + '</div>' + tabbar('path') + '</div>';
  };

  /* ---------- الكروت ---------- */
  var CARDS = [
    { s: 'gToday',    t: 'هدف اليوم',        img: 'goal-today' },
    { s: 'path',      t: 'أكمل من حيث توقفت', img: 'resume', go: 'lesson' },
    { s: 'gWord',     t: 'كلمة اليوم',        img: 'word-of-day' },
    { s: 'gXP',       t: 'نقاط الخبرة',       img: 'xp' },
    { s: 'courses',   t: 'لغاتك',             img: 'languages' },
    { s: 'board',     t: 'ترتيبك الأسبوعي',   img: 'weekly-rank' },
    { s: 'gAch',      t: 'الإنجازات والشارات', img: 'achievements' },
    { s: 'settings',  t: 'تذكير الدرس',       img: 'reminder' },
    { s: 'quiz',      t: 'تحدي سريع',         img: 'quick-challenge' },
    { s: 'gWeek',     t: 'ملخص الأسبوع',      img: 'weekly-summary' },
    { s: 'gTrans',    t: 'مترجم سريع',        img: 'translator' },
    { s: 'gMemory',   t: 'اختبر ذاكرتك',      img: 'memory-test' },
    { s: 'gLevel',    t: 'مستواك الحالي',     img: 'level' },
    { s: 'gGoalWeek', t: 'هدف الأسبوع',       img: 'weekly-goal' },
    { s: 'gMistakes', t: 'أخطائي الشائعة',    img: 'mistakes' },
    { s: 'story',     t: 'محادثة اليوم',      img: 'daily-chat' },
    { s: 'gWords',    t: 'مكتبة الكلمات',     img: 'word-library' },
    { s: 'gCert',     t: 'شهادة إنجاز',       img: 'certificate' },
    { s: 'gTip',      t: 'نصيحة Vio',         img: 'vio-tip' },
    { s: 'placementquiz', t: 'اختبار اللغة',  img: 'language-test' },
    { s: 'feed',      t: 'تحدّي الأصدقاء',    img: 'friends-challenge' },
    { s: 'gSuggest',  t: 'دروس مقترحة',       img: 'suggested-lessons' }
  ];

  var IMGD = {"achievements":[290,208],"certificate":[254,188],"daily-chat":[275,194],"friends-challenge":[181,182],"goal-today":[326,194],"language-test":[201,187],"languages":[235,223],"level":[265,204],"memory-test":[326,219],"mistakes":[253,217],"quick-challenge":[262,202],"reminder":[288,216],"resume":[291,235],"suggested-lessons":[181,191],"translator":[326,220],"vio-tip":[229,195],"weekly-goal":[287,193],"weekly-rank":[326,198],"weekly-summary":[252,213],"word-library":[218,184],"word-of-day":[298,232],"xp":[287,219]};
  function cardHtml(c, i){
    var img = c.img + '.webp', d = IMGD[c.img];
    var dim = d ? ' width="' + d[0] + '" height="' + d[1] + '"' : '';
    var lazy = (typeof i === 'number' && i > 1) ? ' loading="lazy"' : '';
    return '<button class="wcard" data-tab="' + c.s + '"' + (c.go ? ' data-go="' + c.go + '"' : '') + ' aria-label="' + c.t + '">' +
      '<img src="' + img + '" alt="' + c.t + '"' + dim + lazy + ' decoding="async" onerror="this.style.display=\'none\'">' +
      '</button>';
  }
  function cardsGrid(){
    return '<div class="wgrid" id="wgrid">' + CARDS.map(function(c,i){ return cardHtml(c,i); }).join('') + '</div>';
  }

  /* ستايل الكروت والصفحات الجديدة — مستقل تمامًا، مش بيلمس أي ستايل موجود */
  var css = ''
    + '.calwrap{position:relative;width:100%;margin:6px 12px 12px;max-width:calc(100% - 24px)}'
    + '.calwrap img{width:100%;height:auto;display:block}'
    + '.calline{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;line-height:1.05;letter-spacing:0;direction:rtl;white-space:nowrap}'
    + '.calline.l1{font-size:3.7%}'
    + '.wgrid{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px 12px 18px;align-items:end;box-sizing:border-box}'
    + '.wcard{background:none;border:0;padding:0;margin:0;display:block;cursor:pointer;line-height:0;-webkit-tap-highlight-color:transparent;appearance:none;min-width:0;width:100%;box-sizing:border-box}'
    + '.wcard img{width:auto;max-width:100%;height:auto;display:block;margin:0 auto}'
    + '.hubscroll{height:100%;overflow-y:auto;-webkit-overflow-scrolling:touch;padding-bottom:8px}'
    + '.stitle{font-size:16px;margin:0;color:var(--c-fff)}'
    + '.gcard{background:var(--c-1e1a26-bg);border:1px solid var(--c-2e2739-ln);border-radius:16px;padding:14px;margin:10px 12px;display:flex;flex-direction:column;gap:10px}'
    + '.gcenter{align-items:center;text-align:center}'
    + '.gbig{font-size:26px;font-weight:800;color:var(--c-e8e4ee)}'
    + '.gbig2{font-size:17px;font-weight:700;color:var(--c-e8e4ee)}'
    + '.gar{color:var(--c-c9c2da-fg);font-size:14px}'
    + '.gex{color:var(--c-9f97b3-fg);font-size:13px;direction:ltr}'
    + '.gsub{color:var(--c-a79fba-fg);font-size:13px;margin:0;line-height:1.6}'
    + '.gtip{color:var(--c-d9d2e8-fg);font-size:14px;line-height:1.8;margin:0;white-space:pre-wrap}'
    + '.gnum{font-size:20px;font-weight:800;color:var(--c-fff)}'
    + '.grow{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:14px;color:var(--c-c9c2da-fg)}'
    + '.grow b{color:var(--c-fff);font-weight:700}'
    + '.gach{opacity:.55}.gach.on{opacity:1}'
    + '.gbar{height:10px;border-radius:6px;background:var(--c-2a2435-bg);overflow:hidden}'
    + '.gbar i{display:block;height:100%;background:var(--c-a855f7-bg);border-radius:6px}'
    + '.gweek{display:flex;gap:6px;justify-content:space-between}'
    + '.gweek i{flex:1;height:26px;border-radius:8px;background:var(--c-2a2435-bg)}'
    + '.gweek i.on{background:var(--c-a855f7-bg)}'
    + '.ginput{width:100%;padding:12px 14px;border-radius:12px;border:1px solid var(--c-3a3348-ln);background:var(--c-161220-bg);color:var(--c-fff);font:inherit}'
    + '.gout{color:var(--c-ede9f5-fg);font-size:15px;line-height:1.8;min-height:22px}'
    + '.glist{display:flex;flex-direction:column;gap:8px;max-height:52vh;overflow-y:auto}'
    + '.gword{display:flex;justify-content:space-between;gap:10px;font-size:14px;color:var(--c-ede9f5-fg);border-bottom:1px solid var(--c-2a2435-ln);padding-bottom:6px}'
    + '.gword span{color:var(--c-a79fba-fg)}'
    + '.gcert{border-radius:18px;padding:3px;background:linear-gradient(135deg,var(--c-7a2fc9-bg),var(--c-c9a2ff-bg));margin:10px 12px}'
    + '.gcertin{background:var(--c-141119-bg);border-radius:15px;padding:22px;text-align:center}'
    + '.gc1{font-size:13px;letter-spacing:2px;color:var(--c-c9a2ff-fg)}'
    + '.gc2{font-size:24px;font-weight:800;color:var(--c-fff);margin:10px 0}'
    + '.gc3{font-size:13.5px;color:var(--c-c9c2da-fg);line-height:1.9}'
    + '.gc4{margin-top:14px;font-size:12px;color:var(--c-8a8496-fg)}';

  function injectCss(){
    if (document.getElementById('wcardcss')) return;
    var st = document.createElement('style');
    st.id = 'wcardcss';
    st.textContent = css;
    document.head.appendChild(st);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectCss);
  else injectCss();

  /* ---------- كارت التقويم: تاريخ اليوم الحقيقي على صورة الكارت ---------- */
  var CAL = { img: 'calendar-card.webp', w: 594, h: 368, color: 'var(--c-310c67-fg)',
    lines: [
      { k: 'l1', x: 343, y: 176, w: 120, h: 35, fs: 0.037, text: 'اليوم هو' },
      { k: 'l2', x: 292, y: 217, w: 200, h: 62, fs: 0.067, text: '' },
      { k: 'l3', x: 308, y: 281, w: 175, h: 56, fs: 0.0505, text: '' }
    ] };

  function calParts(){
    var d = new Date();
    var wd = '', mo = '';
    var strip = function(x){ return String(x || '').replace(/[\u200e\u200f\u061c\u202a-\u202e]/g, '').trim(); };
    try { wd = strip(new Intl.DateTimeFormat('ar-EG', {weekday: 'long'}).format(d)); } catch(e){ wd = ''; }
    try { mo = strip(new Intl.DateTimeFormat('ar-EG', {month: 'long', numberingSystem: 'latn'}).format(d)); } catch(e){ mo = ''; }
    return { wd: wd, mo: mo, dn: String(d.getDate()), key: d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate() };
  }

  function calCardHtml(){
    var t = calParts();
    var html = '<div class="calwrap" id="calwrap" data-daykey="' + t.key + '">' +
      '<img src="' + CAL.img + '" alt="تقويم اليوم" width="' + CAL.w + '" height="' + CAL.h + '" decoding="async" onerror="this.style.display=\'none\'">';
    CAL.lines.forEach(function(l){
      var style = 'left:' + (l.x / CAL.w * 100).toFixed(3) + '%;top:' + (l.y / CAL.h * 100).toFixed(3) + '%;' +
                  'width:' + (l.w / CAL.w * 100).toFixed(3) + '%;height:' + (l.h / CAL.h * 100).toFixed(3) + '%;' +
                  'color:' + CAL.color;
      var inner = l.k === 'l1' ? 'اليوم هو'
                : l.k === 'l2' ? t.wd
                : '<span>' + t.dn + ' ' + t.mo + '</span>';
      html += '<div class="calline ' + l.k + '" data-cal="' + l.k + '" style="' + style + '">' + inner + '</div>';
    });
    return html + '</div>';
  }

  /* مقاس الخط بيتحسب من عرض الصورة الحقيقي، فالكارت بيتكبر ويصغر من غير ما يتشوّه */
  function calFit(){
    var wrap = document.getElementById('calwrap');
    if (!wrap) return;
    var img = wrap.querySelector('img');
    var w = img && img.clientWidth ? img.clientWidth : wrap.clientWidth;
    if (!w) return;
    CAL.lines.forEach(function(l){
      var el = wrap.querySelector('[data-cal="' + l.k + '"]');
      if (el) el.style.fontSize = (w * l.fs).toFixed(2) + 'px';
    });
  }

  function calPaint(force){
    var wrap = document.getElementById('calwrap');
    if (!wrap) return;
    var t = calParts();
    if (!force && wrap.getAttribute('data-daykey') === t.key) { calFit(); return; }
    var d = wrap.querySelector('[data-cal="l2"]');
    if (d) d.textContent = t.wd;
    var m = wrap.querySelector('[data-cal="l3"]');
    if (m) m.innerHTML = '<span>' + t.dn + ' ' + t.mo + '</span>';
    wrap.setAttribute('data-daykey', t.key);
    calFit();
  }

  /* أول ما اليوم يتغير الكارت يتحدّث لوحده: فحص كل دقيقة + لما التطبيق يرجع للشاشة */
  setInterval(function(){ calPaint(false); }, 60000);
  document.addEventListener('visibilitychange', function(){ if (!document.hidden) calPaint(false); });
  window.addEventListener('resize', function(){ calFit(); });

  /* الكروت تتحط في آخر شاشة المسار من غير أي تغيير في اللي قبلها */
  var basePath = SCREENS.path;
  SCREENS.path = function(){ return basePath() + calCardHtml() + cardsGrid(); };
  var _calReady = setInterval(function(){ if (document.getElementById('calwrap')) { calPaint(true); clearInterval(_calReady); } }, 300);

  var _calTick = setInterval(function(){
    var w = document.getElementById('calwrap');
    if (w) { calPaint(false); }
  }, 700);
  ['gToday','gWord','gAch','gWeek','gTrans','gLevel','gGoalWeek','gWords','gCert','gTip','gMemory','gMistakes','gSuggest','gXP'].forEach(function(id){
    if (ORDER.indexOf(id) < 0) ORDER.push(id);
  });

  /* سلوك الصفحات الجديدة */
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    if (t.closest('#gTransGo')){
      var inp = document.getElementById('gTransIn'), outEl = document.getElementById('gTransOut');
      if (!inp || !outEl) return;
      var q = String(inp.value || '').trim().toLowerCase();
      if (!q){ outEl.textContent = 'اكتب كلمة الأول.'; return; }
      var all = items(), hit = null;
      for (var i = 0; i < all.length && !hit; i++){
        var w = all[i];
        if ((w.en && w.en.toLowerCase() === q) || (w.ar && w.ar.trim() === inp.value.trim())) hit = w;
      }
      if (!hit){ for (var j = 0; j < all.length && !hit; j++){ var x = all[j]; if (x.en && x.en.toLowerCase().indexOf(q) === 0) hit = x; } }
      outEl.textContent = hit ? (hit.en + ' = ' + hit.ar) : 'مش لاقي الكلمة في المنهج.';
      return;
    }
    if (t.closest('#gCertPrint')){ try { window.print(); } catch(err){} return; }
  });

  document.addEventListener('input', function(e){
    if (e.target && e.target.id === 'gWordsIn'){
      var q = String(e.target.value || '').trim().toLowerCase();
      var list = document.getElementById('gWordsList');
      if (!list) return;
      var all = items(), shown = 0, html = '';
      for (var i = 0; i < all.length && shown < 60; i++){
        var w = all[i];
        var hay = ((w.en || '') + ' ' + (w.ar || '')).toLowerCase();
        if (q && hay.indexOf(q) < 0) continue;
        shown++;
        html += '<div class="gword"><b dir="ltr">' + (w.en || '') + '</b><span>' + (w.ar || '') + '</span></div>';
      }
      list.innerHTML = html || '<div class="gword">مفيش نتائج</div>';
      var c = document.getElementById('gWordsCount');
      if (c) c.textContent = q ? (shown + ' نتيجة') : (all.length + ' كلمة في المنهج');
    }
  });


  /* ---------- نقاط الخبرة: صفحة XP فيها الأرقام والتفصيل ---------- */
  SCREENS.gXP = function(){
    var p = ps(), t = tx(), g = goal(), totalXp = Number(p.xp || 0), weekXp = Number(p.wxp || 0);
    var days = p.days || {}, goals = p.goalDays || {};
    var names = ['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
    var rows = '';
    var today = new Date();
    for (var i = 6; i >= 0; i--){
      var d = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
      var k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      var hit = !!(days[k] || goals[k]);
      rows += '<div class="grow"><span>' + names[d.getDay()] + ' <small dir="ltr">' + d.getDate() + '/' + (d.getMonth() + 1) + '</small></span>' +
              '<b>' + (hit ? (goals[k] ? 'هدف كامل ✓' : 'اتعلمت ✓') : '—') + '</b></div>';
    }
    return '<div class="hubscroll">' + head('نقاط الخبرة') +
      '<div class="gcard gcenter">' +
        '<div class="gbig" dir="ltr">' + totalXp + ' XP</div>' +
        '<div class="gar">إجمالي نقاطك من أول يوم</div>' +
      '</div>' +
      '<div class="gcard">' +
        '<div class="grow"><span>النهاردة</span><b dir="ltr">' + Math.min(t, g) + ' / ' + g + ' XP</b></div>' +
        bar(t, g) +
        '<div class="grow"><span>الأسبوع ده</span><b dir="ltr">' + weekXp + ' XP</b></div>' +
        '<div class="grow"><span>دروس خلصتها</span><b dir="ltr">' + done() + ' / ' + total() + '</b></div>' +
        '<div class="grow"><span>الجواهر</span><b dir="ltr">' + gems() + '</b></div>' +
      '</div>' +
      '<div class="gcard"><p class="gsub">إزاي بتكسب XP</p>' +
        '<div class="grow"><span>إجابة صح في الدرس</span><b dir="ltr">+1</b></div>' +
        '<div class="grow"><span>قصة اليوم</span><b dir="ltr">+10</b></div>' +
        '<div class="grow"><span>اختبار الوحدة</span><b dir="ltr">+10</b></div>' +
      '</div>' +
      '<div class="gcard"><p class="gsub">آخر 7 أيام</p>' + rows + '</div>' +
      '<div class="gcard"><button class="primary" data-tab="lesson">اكسب XP دلوقتي</button></div>' +
      tabbar('path') + '</div>';
  };

  /* ---------- اختبر ذاكرتك: كويز حقيقي من الكلمات اللي عدّت عليك ---------- */
  var MEM = { qs: [], i: 0, score: 0, picked: null, done: false };

  function memPool(){
    var all = items(), seen = {}, out = [];
    try { seen = masteryAll() || {}; } catch(e){ seen = {}; }
    var keys = Object.keys(seen);
    for (var i = 0; i < all.length; i++){
      var w = all[i];
      if (!w || !w.en || !w.ar) continue;
      if (keys.length && !seen[w.en] && !seen[w.id] && !seen[w.item_id]) continue;
      out.push(w);
    }
    if (out.length < 6) out = all.filter(function(w){ return w && w.en && w.ar; });
    return out;
  }

  function memBuild(){
    var pool = memPool();
    var qs = [];
    if (pool.length < 4) return qs;
    var idx = [];
    for (var i = 0; i < pool.length; i++) idx.push(i);
    idx = quizShuffle(idx, 11);
    for (var k = 0; k < Math.min(6, idx.length); k++){
      var w = pool[idx[k]];
      var opts = [{ t: w.ar, ok: true }];
      var guard = 0;
      while (opts.length < 4 && guard++ < 60){
        var d = pool[Math.floor(Math.random() * pool.length)];
        if (!d || !d.ar || d.ar === w.ar) continue;
        var dup = false;
        for (var j = 0; j < opts.length; j++) if (opts[j].t === d.ar) dup = true;
        if (!dup) opts.push({ t: d.ar, ok: false });
      }
      qs.push({ en: w.en, ar: w.ar, opts: quizShuffle(opts, k + 3) });
    }
    return qs;
  }

  SCREENS.gMemory = function(){
    if (!MEM.qs.length && !MEM.done){ MEM.qs = memBuild(); MEM.i = 0; MEM.score = 0; MEM.picked = null; }
    if (!MEM.qs.length){
      return '<div class="hubscroll">' + head('اختبر ذاكرتك') +
        '<div class="gcard"><p class="gsub">لسه مفيش كلمات عدّت عليك. خلّص درس الأول وبعدها تعالى اختبر نفسك.</p>' +
        '<button class="primary" data-go="lesson">ابدأ درس</button></div>' + tabbar('path') + '</div>';
    }
    if (MEM.i >= MEM.qs.length){
      return '<div class="hubscroll">' + head('اختبر ذاكرتك') +
        '<div class="gcard gcenter"><div class="gbig">' + MEM.score + ' / ' + MEM.qs.length + '</div>' +
        '<p class="gsub">' + (MEM.score === MEM.qs.length ? 'ذاكرتك حديد! كلهم صح.' : 'محاولة كويسة — جرّب تاني وخد 6 من 6.') + '</p>' +
        '<button class="primary" data-memreset>جرّب تاني</button>' +
        '<button class="secondary" data-tab="path">ارجع للمسار</button></div>' + tabbar('path') + '</div>';
    }
    var q = MEM.qs[MEM.i];
    var opts = q.opts.map(function(o, i){
      var cls = 'opt';
      if (MEM.picked !== null){
        if (o.ok) cls += ' right';
        else if (i === MEM.picked) cls += ' wrong';
      }
      return '<button class="' + cls + '" data-memopt="' + i + '"><span>' + o.t + '</span></button>';
    }).join('');
    return '<div class="hubscroll">' + head('اختبر ذاكرتك') +
      '<div class="gcard gcenter"><div class="gnum" dir="ltr">' + q.en + '</div>' +
      '<p class="gsub">اختار المعنى الصح</p>' +
      '<div class="opts">' + opts + '</div>' +
      (MEM.picked === null ? '' : '<button class="primary" data-memnext>التالي</button>') +
      '<div class="gsub">سؤال ' + (MEM.i + 1) + ' من ' + MEM.qs.length + ' · ' + MEM.score + ' صح</div>' +
      '</div>' + tabbar('path') + '</div>';
  };

  /* ---------- أخطائي الشائعة: قائمة الأخطاء نفسها اللي في شاشة الإنهاء ---------- */
  SCREENS.gMistakes = function(){
    var list = [];
    try { list = wrongStore() || []; } catch(e){ list = []; }
    var rows = '';
    var seen = {};
    for (var i = 0; i < list.length; i++){
      var w = list[i], snap = (w && w.snap) || null;
      var ex = snap && snap.ex ? snap.ex : null;
      var en = (ex && ex.answer_text_en) || (w && w.en) || '';
      var ar = (ex && ex.answer_text_ar) || (w && w.ar) || '';
      if (!en && !ar) continue;
      if (seen[en]) continue;
      seen[en] = 1;
      rows += '<div class="rvrow"><span class="rven" dir="ltr">' + en + '</span><span class="rvar">' + ar + '</span></div>';
    }
    return '<div class="hubscroll">' + head('أخطائي الشائعة') +
      '<div class="gcard">' +
      (rows ? '<p class="gsub">الكلمات اللي غلطت فيها — راجعها قبل الدرس الجاي.</p>' + rows +
               '<button class="primary" data-startreview>راجع الأخطاء دلوقتي</button>'
            : '<p class="gsub">مفيش أخطاء مسجّلة. كل الكلمات اللي عدّت عليك صح.</p>') +
      '</div>' + tabbar('path') + '</div>';
  };

  /* ---------- دروس مقترحة: ٣ اقتراحات مختلفة ---------- */
  SCREENS.gSuggest = function(){
    var totalN = total(), cur = done();
    var nextNo = Math.min(totalN, cur + 1);
    var weakNo = 0;
    try {
      var list = wrongStore() || [];
      for (var i = 0; i < list.length && !weakNo; i++){
        var snap = list[i] && list[i].snap;
        var lid = snap && snap.ex && snap.ex.lesson_id;
        var m = lid ? /^u(\d+)l(\d+)$/.exec(lid) : null;
        if (m){ weakNo = 0; }
      }
    } catch(e){}
    var newNo = Math.min(totalN, nextNo + 1);
    var rows = [
      { no: nextNo, t: 'الدرس اللي بعده', s: 'كمّل من ' + cur + ' لـ ' + nextNo },
      { no: newNo, t: 'درس جديد', s: 'افتح ' + newNo + ' من ' + totalN },
      { no: Math.max(1, nextNo - 1), t: 'راجع درس فات', s: 'أعد الدرس ' + Math.max(1, nextNo - 1) }
    ];
    var html = '';
    for (var j = 0; j < rows.length; j++){
      var r = rows[j];
      html += '<div class="gcard"><div class="grow"><span>' + r.t + '</span><b dir="ltr">' + r.no + '</b></div>' +
              '<p class="gsub">' + r.s + '</p>' +
              '<button class="primary" data-lessonno="' + r.no + '">ابدأ</button></div>';
    }
    return '<div class="hubscroll">' + head('دروس مقترحة') + html + tabbar('path') + '</div>';
  };

  /* ---------- سلوك الصفحات الجديدة ---------- */
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    var g = t.closest('[data-go]');
    if (g){
      e.preventDefault(); e.stopPropagation();
      var dest = g.getAttribute('data-go');
      if (dest === 'lesson') { openLesson(progDone() + 1); }
      else { try { go(dest); } catch(err){} }
      return;
    }
    if (t.closest('[data-memreset]')){ MEM = { qs: [], i: 0, score: 0, picked: null, done: false }; render('gMemory'); return; }
    if (t.closest('[data-startreview]')){ try { startReview(); } catch(err){} return; }
    var ln = t.closest('[data-lessonno]');
    if (ln){
      openLesson(Number(ln.getAttribute('data-lessonno')) || 1);
      return;
    }
    var tl = t.closest('[data-tab="lesson"]');
    if (tl){ e.preventDefault(); e.stopPropagation(); openLesson(progDone() + 1); return; }
    var mo = t.closest('[data-memopt]');
    if (mo && MEM.picked === null){
      var idx = Number(mo.getAttribute('data-memopt'));
      MEM.picked = idx;
      if (MEM.qs[MEM.i] && MEM.qs[MEM.i].opts[idx] && MEM.qs[MEM.i].opts[idx].ok) MEM.score++;
      try { sfxTap(); } catch(err){}
      render('gMemory');
      return;
    }
    if (t.closest('[data-memnext]')){
      MEM.i++; MEM.picked = null;
      if (MEM.i >= MEM.qs.length) MEM.done = true;
      render('gMemory');
      return;
    }
  }, true);

  /* ---------- «تحدي سريع» مالوش نفس اسم «اختبار اللغة» ---------- */
  var _quizScreen = SCREENS.quiz;
  SCREENS.quiz = function(){
    return String(_quizScreen()).replace('>حدد مستواك<', '>تحدي سريع<');
  };
})();

/* ===== تحديث البيلد: المستخدم اللي سايب التطبيق مفتوح لازم يوصله البيلد الجديد ===== */
(function(){
  if (window.__SWFRESH_OK) return;
  window.__SWFRESH_OK = 1;

  var cur = '';
  try {
    cur = (Array.prototype.slice.call(document.scripts).map(function(s){ return s.src || ''; })
      .filter(function(u){ return /\/app-\d+\.js/.test(u); })[0] || '');
  } catch(e){}

  function check(){
    if (!cur) return;
    try {
      fetch('/index.html', {cache: 'no-store', credentials: 'same-origin'})
        .then(function(r){ return r.ok ? r.text() : ''; })
        .then(function(html){
          var m = String(html || '').match(/app-\d+\.js/);
          if (!m) return;
          if (cur.indexOf(m[0]) >= 0) return;          /* نفس البيلد */
          if (window.current === 'lesson') return;      /* مش بنقاطع درس شغّال */
          location.reload();
        })
        .catch(function(){});
    } catch(e){}
  }

  function bump(){
    try {
      if (navigator.serviceWorker && navigator.serviceWorker.getRegistration) {
        navigator.serviceWorker.getRegistration().then(function(reg){
          if (reg && reg.update) { try { reg.update(); } catch(e){} }
        }).catch(function(){});
      }
    } catch(e){}
    check();
  }

  /* زر «حدّث النسخة» اتشال: sw2.js ما بيتغيرش مع البناء، فالـworker ما بيبقى waiting. */

  document.addEventListener('visibilitychange', function(){ if (!document.hidden) bump(); });
  window.addEventListener('load', function(){ setTimeout(check, 5000); });
  setInterval(check, 15 * 60 * 1000);
})();

/* ===== «تحقق»/«متابعة» لازم يفضلوا ظاهرين على أي مقاس شاشة ===== */
(function(){
  if (window.__LFIX_OK) return;
  window.__LFIX_OK = 1;

  var css = '#lesson .actions,#lesson .feedback{position:sticky;bottom:0;z-index:6;flex:0 0 auto;min-height:max-content}';
  function inject(){
    if (document.getElementById('lfixcss')) return;
    try {
      var st = document.createElement('style');
      st.id = 'lfixcss';
      st.textContent = css;
      document.head.appendChild(st);
    } catch(e){}
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();

  /* لو الفيدباك أو الزرار طلع برّه مساحة الرؤية، قرّب الحاوية عليه */
  function reveal(){
    try {
      var scr = document.getElementById('lesson');
      if (!scr) return;
      var fb = scr.querySelector('.feedback') || scr.querySelector('.actions');
      if (!fb) return;
      var r = fb.getBoundingClientRect(), sr = scr.getBoundingClientRect();
      if (r.bottom > sr.bottom - 2 || r.top < sr.top) {
        scr.scrollTop = scr.scrollHeight;
      }
    } catch(e){}
  }
  window.__revealLesson = reveal;

  try {
    var _ca = checkAnswer;
    if (typeof _ca === 'function') {
      checkAnswer = function(){
        var out = _ca.apply(null, arguments);
        setTimeout(reveal, 30);
        return out;
      };
    }
  } catch(e){}

  try {
    var _nx = nextExercise;
    if (typeof _nx === 'function') {
      nextExercise = function(){
        var out = _nx.apply(null, arguments);
        setTimeout(reveal, 30);
        return out;
      };
    }
  } catch(e){}

  window.addEventListener('resize', function(){ setTimeout(reveal, 60); });
  window.addEventListener('orientationchange', function(){ setTimeout(reveal, 200); });
})();

/* ===== زرار الرجوع من أي شاشة بتتفتح من كارت/اختبار يرجع للمسار ===== */
(function(){
  if (window.__BACKFIX_OK) return;
  window.__BACKFIX_OK = 1;
  var CARDPAGES = ['courses','board','quiz','settings','story','feed','review','placementquiz','placement','placementresult',
    'gToday','gWord','gAch','gWeek','gTrans','gLevel','gGoalWeek','gWords','gCert','gTip',
    'gMemory','gMistakes','gSuggest','gXP'];
  document.addEventListener('click', function(e){
    var t = e.target;
    if (!t || !t.closest) return;
    if (!t.closest('[data-back]')) return;
    if (CARDPAGES.indexOf(window.current) < 0) return;
    e.preventDefault(); e.stopPropagation();
    try { go('path'); } catch(err){}
  }, true);
})();

/* إصلاحات QA على الشكل: التوست ما يغطّيش القلوب/شريط التقدم، وصفحات الهَب ما تنزلش تحت التاب بار */
(function(){
  if (document.getElementById('vioFixQ')) return;
  var st = document.createElement('style');
  st.id = 'vioFixQ';
  st.textContent = [
    /* التوست ثابت في الشاشة، تحت الهيدر — مش فوق القلوب ولا فوق التاب بار */
    '#toast{position:fixed!important;left:50%!important;top:calc(env(safe-area-inset-top) + 92px)!important;z-index:80!important;}',
    /* آخر سطر في أي صفحة هَب يفضل فوق التاب بار */
    '.hubscroll{padding-bottom:calc(128px + env(safe-area-inset-bottom))!important;}',
    '.tabbar{background:var(--c-141119-bg);}',
    /* شاشة التمام: الإحصائيات وبار الهدف والزرار مع بعض، مش الزرار في آخر الشاشة */
    '.complete .primary{margin-top:14px!important;}',
    '.complete{justify-content:flex-start!important;}',
    /* شاشة تمام على موبايل قصير (360×640): كل حاجة تبان من غير سكرول */
    '@media (max-height:700px){',
    '  .complete{padding-top:8px!important;gap:5px!important;}',
    '  .complete .cstar{width:46px!important;height:46px!important;}',
    '  .complete .cstar svg{width:26px!important;height:26px!important;}',
    '  .complete .ctitle{font-size:19px!important;margin:2px 0 0!important;}',
    '  .complete .csub{font-size:13px!important;}',
    '  .complete .cstreak{font-size:12px!important;margin-top:2px!important;}',
    '  .complete .xpdiff{font-size:12px!important;}',
    '  .complete .cstats{margin:6px 0 6px!important;gap:8px!important;}',
    '  .complete .cstat{padding:7px 6px!important;}',
    '  .complete .cnum{font-size:17px!important;}',
    '  .complete .clab{font-size:11px!important;}',
    '  .complete .cgoal{margin:4px 0 0!important;padding:7px 10px!important;}',
    '  .complete .firstdone{display:none!important;}',
    '  .complete .reviewbox{max-height:96px!important;overflow:auto!important;}',
    '  .complete .primary{margin-top:8px!important;padding-top:12px!important;padding-bottom:12px!important;}',
    '}'
  ].join('\n');
  document.head.appendChild(st);
})();

/* إصلاحات الشكل: ٣٦٠ من غير سكرول أفقي، أزرار أكبر، تباين أوضح، مساحات مظبوطة */
(function(){
  if (document.getElementById('vioFixVis')) return;
  var st = document.createElement('style');
  st.id = 'vioFixVis';
  st.textContent = [
    /* ١) مفيش سكرول أفقي على ٣٦٠ */
    'html,body{max-width:100%;overflow-x:hidden;}',
    '.screen,.hubscroll{max-width:100%;overflow-x:hidden;}',
    '.bluebtn,.vbtn,.primary,.secondary{max-width:100%;margin-left:0!important;margin-right:0!important;}',
    '#story .bluebtn,.storywrap .bluebtn{width:100%;}',
    /* ٢) نتيجة تحديد المستوى: مفيش فراغ ميت */
    '.plresult{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:10px;padding:22px 16px calc(96px + env(safe-area-inset-bottom));text-align:center;min-height:100%;}',
    '.plresult .cstats{width:100%;margin:14px 0 6px;}',
    '.plresult .primary,.plresult .secondary{width:100%;}',
    /* ٣) خلصت القلوب: العدّاد والتعبئة */
    '.nhcount{font-size:15px;font-weight:800;color:var(--c-e8e4ee);margin:6px 0 2px;}',
    '.nhcount b{color:var(--c-b563ff-ln);}',
    /* ٤) خيارات الأونبوردينج فوق زرار المتابعة */
    '.choices,.oblist,.startlist,.gaugeopts{padding-bottom:calc(110px + env(safe-area-inset-bottom));}',
    /* ١١) تقدير مدة الدرس جنب كل درس في المسار */
    '.pmin{position:absolute;inset-inline-start:calc(100% + 8px);top:50%;transform:translateY(-50%);font-size:11px;font-weight:800;color:var(--c-8a8598);white-space:nowrap;line-height:1;pointer-events:none;}',
    /* ٥) أهداف اللمس ٤٤ */
    '.avatar,.streakpill,.theme button,.chip,.tab,.mini,.sentspk{min-height:44px;}',
    '.avatar{min-width:44px;}',
    '.streakpill{min-width:44px;padding:8px 10px;}',
    '.theme button{min-width:44px;}',
    /* ٦) لابلات التاب بار أوضح */
    '.tab span,.tab small,.tab label{font-size:11.5px!important;line-height:1.2;}',
    /* ٧) زرار معطّل بتباين واضح */
    '.primary:disabled,.primary.disabled,.primary[disabled]{background:var(--c-3b3448-bg)!important;color:var(--c-c7bfd6-fg)!important;border:1px solid var(--c-4e4760-ln)!important;box-shadow:none!important;opacity:1!important;}',
    /* ٨) شريط تقدم تحديد المستوى يبان من أول سؤال */
    '#placementquiz .progress,#placementquiz .progress i{min-height:8px;}',
    '#placementquiz .progress{background:var(--c-4a4458-bg)!important;}',
    '#placementquiz .progress i{background:var(--c-c9a2ff-bg)!important;}',
    /* ٩) تمرين ترتيب الكلمات: الكلمات LTR والسطر الفاضي مخفي */
    '.answerline{direction:ltr;}',
    '.answerline .ph{opacity:0;height:0;display:block;}',
    /* ١٠) نص المساعدة في السماع أكبر */
    '.listenfb .val,.listenfb .lbl{font-size:14px;}'
  ].join('\n');
  document.head.appendChild(st);
})();

/* لمسات أخيرة: عمق لوني موف، ملء الفراغات بشي مفيد، عدّاد قلوب حي */
(function(){
  if (window.__vioPolish) return;
  window.__vioPolish = 1;

  /* ---------- CSS ---------- */
  var st = document.createElement('style');
  st.textContent = [
    /* نتيجة تحديد المستوى في نص الشاشة، مش فوق */
    '#placementresult{padding-bottom:0!important;}',
    '.plresult{display:flex!important;flex-direction:column!important;justify-content:center!important;min-height:100%!important;padding:16px 14px calc(20px + env(safe-area-inset-bottom))!important;gap:10px!important;}',
    /* عمق موف: كروت أوضح، أرقام إيجابية بموف أفتح */
    '.gcard,.cstat,.cgoal,.sooncard{box-shadow:0 8px 22px rgba(0,0,0,.30)!important;border-color:var(--c-3b3352-ln)!important;}',
    '.cstat .cnum,.grow b{color:var(--c-c9a2ff-fg)!important;}',
    '.cstat{background:var(--c-241f33-bg)!important;}',
    '.gcard{background:var(--c-1f1a2b-bg)!important;}',
    /* الكروت الجديدة */
    '.viocard{margin:12px 14px 0;padding:14px;border-radius:16px;background:var(--c-1f1a2b-bg);border:1px solid var(--c-3b3352-ln);box-shadow:0 8px 22px rgba(0,0,0,.3);text-align:right;}',
    '.viocard h3{margin:0 0 8px;font-size:15px;font-weight:800;color:var(--c-c9a2ff-fg);}',
    '.viocard ul{margin:0;padding:0 18px 0 0;list-style:none;}',
    '.viocard li{font-size:13.5px;font-weight:600;color:var(--c-e8e3f2-fg);margin:7px 0;display:flex;gap:8px;align-items:center;}',
    '.viocard li b{color:var(--c-b563ff-ln);}',
    '.vioweek{display:flex;gap:6px;justify-content:space-between;margin-top:6px;}',
    '.vioweek i{flex:1;height:26px;border-radius:8px;background:var(--c-2a2438);display:grid;place-items:center;font-size:11px;font-style:normal;color:var(--c-8a8496-fg);}',
    '.vioweek i.on{background:var(--c-7a2fc9-bg);color:var(--c-fff);}',
    '.vionext{margin-top:8px;display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 12px;border-radius:12px;background:var(--c-2a2138-bg);border:1px solid var(--c-4a3c6b-ln);}',
    '.vionext span{font-size:13px;font-weight:700;color:var(--c-e8e3f2-fg);}',
    '.vionext button{min-height:44px;padding:0 14px;border-radius:12px;border:0;background:var(--c-b563ff-bg);color:var(--c-1a1026);font-weight:800;font-size:14px;}',
    /* صف المتجر كله زرار مقاسه مريح */
    '.sitem{width:calc(100% - 24px)!important;max-width:100%;box-sizing:border-box;display:flex;align-items:center;gap:10px;min-height:64px;background:none;border:0;padding:10px 12px;border-radius:14px;text-align:right;font:inherit;color:inherit;}',
    '.sitem .stx{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:2px;}',
    '.sitem .sbtn{min-height:44px;min-width:64px;display:inline-flex;align-items:center;justify-content:center;gap:4px;}',
    '.qcbtn{min-width:44px!important;min-height:44px!important;}',
    '.sitem:active{background:var(--c-2a2438);}',
    '.nhcd{font-size:14px;font-weight:800;color:var(--c-c9a2ff-fg);margin:4px 0 0;}',
    '.primary[disabled]{background:var(--c-3b3448-bg)!important;color:var(--c-c7bfd6-fg)!important;border:1px solid var(--c-4e4760-ln)!important;box-shadow:none!important;}',
    /* النافبار: آخر حاجة بتترسم، مفيش حاجة تحته، والسكرول بيسيب مساحة له */
    '.tabbar{position:absolute!important;left:0!important;right:0!important;bottom:0!important;z-index:60!important;box-shadow:0 -8px 20px rgba(0,0,0,.45)!important;}',
    '.hubscroll{padding-bottom:calc(8px + env(safe-area-inset-bottom))!important;}',
    /* سهم الرجوع موف مش أزرق + مقاس لمس مريح */
    '.sbar .ava,.ava{background:var(--c-7a2fc9-bg)!important;color:var(--c-fff)!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;}',
    '.sbar .ava svg,.ava svg{width:22px!important;height:22px!important;}',
    /* سطر واحد للعدّاد بس */
    '.nohearts .nhnote[data-nhnote]{display:none!important;}',
    /* كتلة الخيارات تاخد المساحة المتاحة وتتسكرول لوحدها، والفوتر يبقى ثابت تحتها */
    '#lesson{display:flex!important;flex-direction:column!important;}',
    '#lesson .opts{flex:0 1 auto!important;min-height:0!important;overflow-y:auto!important;overscroll-behavior:contain!important;}',
    /* كتلة التمرين كلها تتوسّط بين الهيدر والفوتر */
    '#lesson .opts > *{flex:0 0 auto!important;}',
    '#lesson .opts{gap:6px!important;padding-top:6px!important;padding-bottom:2px!important;}',
    '#lesson .opts > *{min-height:44px!important;padding-top:8px!important;padding-bottom:8px!important;}',
    '#lesson .listenrow{padding-top:4px!important;}',
    '#lesson .listenreplay{margin-top:4px!important;}',
    '#lesson .lessonq{padding-top:4px!important;}',
    '#lesson .actions{position:static!important;z-index:6!important;background:var(--bg,var(--c-141019-bg))!important;}',
    /* آخر بلوك في التمرين بياخد الفراغ اللي تحته، فأول بلوك واخره بيتقسّموا الفراغ بالتساوي = توسيط */
    /* على الشاشات القصيرة: نلخّص الهيدر والخيارات عشان الأربعة يبانوا */
    '@media (max-height:700px){'
    + '#lesson .lstrip{font-size:11px!important;padding:6px 10px!important;line-height:1.35!important;}'
    + '#lesson .lessonq{font-size:19px!important;padding-top:2px!important;}'
    + '#lesson .listenrow{padding-top:0!important;}'
    + '#lesson .listenreplay{margin-top:2px!important;}'
    + '#lesson .opts{padding-top:4px!important;gap:5px!important;}'
    + '#lesson .opts > *{min-height:44px!important;padding:3px 10px!important;font-size:15px!important;}'
    + '}',
    /* بنك الكلمات: النقطة/الفاصلة برّه الكلمة، وسطر الإجابة متوسّط */
    '.chip .cw{display:inline-block;direction:ltr;unicode-bidi:isolate;}',
    '.chip .pun{font-style:normal;opacity:.55;margin-inline-start:1px;direction:ltr;}',
    '#lesson .answerline{flex:0 0 auto!important;align-items:center!important;justify-content:flex-start!important;min-height:56px!important;padding:10px 12px!important;display:flex!important;flex-wrap:wrap!important;gap:6px!important;align-content:center!important;}',
    '#lesson .answerline .ph{font-size:13px!important;opacity:.65;line-height:1.2;margin:0;}',
    '#lesson .bank{display:flex!important;flex-wrap:wrap!important;gap:8px!important;justify-content:center!important;}',
    /* القصة: زر القفل 44، والفقاعة مش زرار، والسماعة هدف مستقل 44 */
    '.stback{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;display:grid!important;place-items:center!important;}',
    '.stbub .sten{background:none!important;border:0!important;padding:0!important;font:inherit!important;color:inherit!important;text-align:inherit!important;display:block!important;}',
    '.stsay{width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;border-radius:50%!important;display:grid!important;place-items:center!important;background:var(--c-2a2438)!important;border:1px solid var(--c-4a3c6b-ln)!important;color:var(--c-c9a2ff-fg)!important;flex:0 0 auto!important;align-self:center!important;margin:0 6px!important;}',
    '.stsay svg{width:20px!important;height:20px!important;}',
    /* أهداف لمس 44 في كل حاجة بتتلمس */
    '.sgrpbtn{min-height:44px!important;min-width:44px!important;}',
    '.seg button{min-height:44px!important;padding:0 10px!important;}',
    '.tipbox .tipx{width:44px!important;height:44px!important;flex:0 0 44px!important;}',
    /* حاوية كتلة التمرين: تتوسّط بين الهيدر والفوتر */
    '.vioexwrap{position:absolute!important;left:0!important;right:0!important;display:flex!important;flex-direction:column!important;justify-content:center!important;overflow-y:auto!important;overscroll-behavior:contain!important;}',
    '#lesson .actions{position:absolute!important;left:0!important;right:0!important;bottom:0!important;z-index:6!important;}',
    '.vioexwrap > .opts, .vioexwrap > .bank, .vioexwrap > .matchwrap, .vioexwrap > .speakcard, .vioexwrap > .tiles{flex:0 1 auto!important;min-height:0!important;}',
    /* زر شفاف موف بدل الأزرق */
    '.ghostbtn{color:var(--c-c9a2ff-fg)!important;border-color:var(--c-4a3c6b-ln)!important;}',
    /* الصفوف الممنوعة تبان ممنوعة فعلاً */
    '.sitem[disabled]{opacity:.62;cursor:default;}',
    '.sitem[disabled] .sbtn{background:var(--c-2a2438)!important;border-color:var(--c-3b3352-ln)!important;color:var(--c-c7bfd6-fg)!important;}',
    /* صف وقت التنبيه والصفوف: تلتف بدل ما تطلع بره الشاشة على 320 */
    '.notifrow{flex-wrap:wrap!important;row-gap:6px!important;}',
    '.notifrow .qclock{margin-inline-start:auto;}',
    '.notifrow .notiftime{max-width:100%!important;flex:0 0 auto!important;}',
    '.setrow{flex-wrap:wrap!important;row-gap:6px!important;}'
  ].join('\n');
  document.head.appendChild(st);

  /* ---------- أدوات ---------- */
  function prof(){
    try { return JSON.parse(localStorage.getItem('violingo.profile') || '{}') || {}; } catch(e) { return {}; }
  }
  function progDone(){
    try { return Math.max(0, Number(localStorage.getItem('violingo.progress') || 0) || 0); } catch(e) { return 0; }
  }
  function injected(el){
    if (!el) return true;
    return !!el.querySelector('.viocard');
  }

  /* ---------- كارت «التطبيق هيعمل معاك» في شاشات البداية ---------- */
  function addIntro(){
    var ids = ['ack','start','words','milestones'];
    ids.forEach(function(id){
      var scr = document.getElementById(id);
      if (!scr || injected(scr)) return;
      var host = scr.querySelector('.hubscroll') || scr;
      var card = document.createElement('div');
      card.className = 'viocard';
      card.innerHTML =
        '<h3>التطبيق هيعمل معاك 3 حاجات</h3>' +
        '<ul>' +
          '<li><b>1</b> درس قصير كل يوم — 15 تمرين في 5 دقايق</li>' +
          '<li><b>2</b> تدريب على النطق بالمايك، والكلمة الغلط بترجع لك</li>' +
          '<li><b>3</b> مراجعة أخطاءك وستريك بيزيد كل يوم تتعلم فيه</li>' +
        '</ul>';
      var nav = host.querySelector('.tabbar');
      if (nav) host.insertBefore(card, nav); else host.appendChild(card);
    });
  }

  /* ---------- gToday: الدرس الجاي + شريط الأسبوع ---------- */
  function addToday(){
    var scr = document.getElementById('gToday');
    if (!scr || injected(scr)) return;
    var host = scr.querySelector('.hubscroll') || scr;
    var p = prof();
    var days = p.days || {};
    var names = ['أحد','اثنين','ثلاثا','أربعا','خميس','جمعة','سبت'];
    var strip = '';
    var now = new Date();
    for (var i = 0; i <= 6; i++) {
      var d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      var k = d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
      strip += '<i class="' + (days[k] ? 'on' : '') + '">' + names[d.getDay()] + '</i>';
    }
    var next = Math.min(50, progDone() + 1);
    var card = document.createElement('div');
    card.className = 'viocard';
    card.innerHTML =
      '<h3>الدرس الجاي</h3>' +
      '<div class="vionext"><span>درس ' + next + ' — جاهز تبدأ؟</span><button type="button" data-tab="lesson">كمّل</button></div>' +
      '<h3 style="margin-top:14px">الأسبوع ده</h3>' +
      '<div class="vioweek">' + strip + '</div>';
    var anchor = host.querySelector('.gcard') || host.querySelector('.tabbar');
    if (anchor) host.insertBefore(card, anchor); else host.appendChild(card);
  }

  /* ---------- شاشة القلوب: عدّاد حي + زرار معطّل بسبب واضح ---------- */
  var heartTimer = null;
  function heartsTick(){
    var el = document.querySelector('.nohearts');
    if (!el) { if (heartTimer) { clearInterval(heartTimer); heartTimer = null; } return; }
    var p = prof();
    var ready = Number(p.heartsReadyAt || 0);
    var left = ready - Date.now();
    var cd = el.querySelector('.nhcd');
    if (!cd) {
      cd = document.createElement('div');
      cd.className = 'nhcd';
      var anchor = el.querySelector('.csub');
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(cd, anchor.nextSibling); else el.appendChild(cd);
    }
    if (left > 0) {
      var m = Math.floor(left / 60000), s = Math.floor((left % 60000) / 1000);
      cd.textContent = 'باقي ' + m + ':' + String(s).padStart(2, '0') + ' دقيقة';
    } else {
      cd.textContent = 'القلوب جاهزة — دوس «جرّب تاني»';
    }
    var btn = el.querySelector('[data-hearts-refill]');
    if (btn) {
      var gems = Number(p.gems == null ? 25 : p.gems) || 0;
      if (gems < 50) {
        btn.setAttribute('disabled', 'disabled');
        btn.setAttribute('data-short', '1');
        var note = el.querySelector('.nhnote');
        if (note) note.textContent = 'محتاج 50 جوهرة — معاك ' + gems + ' بس';
      } else {
        btn.removeAttribute('disabled');
        btn.removeAttribute('data-short');
        var note2 = el.querySelector('.nhnote');
        if (note2) note2.textContent = 'معاك ' + gems + ' جوهرة';
      }
    }
  }
  function ensureHeartTimer(){
    if (heartTimer) return;
    heartTimer = setInterval(heartsTick, 1000);
    heartsTick();
  }

  /* ---------- صفوف المتجر الممنوعة: تتقفل بدل ما تبان قابلة للشراء ---------- */
  function fixStore(){
    var rows = document.querySelectorAll('.sitem');
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      var small = row.querySelector('small');
      var txt = small ? small.textContent : '';
      var blocked = /قلوبك كاملة|الحد الأقصى|المضاعف شغال/.test(txt);
      if (blocked) {
        if (!row.hasAttribute('disabled')) row.setAttribute('disabled', 'disabled');
        row.setAttribute('aria-disabled', 'true');
        var aria = row.getAttribute('aria-label') || '';
        if (aria.indexOf('غير متاح') < 0) row.setAttribute('aria-label', aria + ' — غير متاح');
      }
    }
  }

  /* ---------- مراقبة إعادة الرسم ---------- */
  var mo = new MutationObserver(function(){
    addIntro();
    addToday();
    fixStore();
    if (document.querySelector('.nohearts')) ensureHeartTimer();
  });
  function boot(){
    var root = document.getElementById('app') || document.body;
    mo.observe(root, {childList: true, subtree: true});
    addIntro(); addToday(); fixStore();
    if (document.querySelector('.nohearts')) ensureHeartTimer();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();

/* ===== الإحساس: احتفال هدف اليوم + انتقال بين التمارين ===== */
(function(){
  if (window.__vioFeel) return;
  window.__vioFeel = 1;

  var st = document.createElement('style');
  st.textContent = [
    /* احتفال هدف اليوم */
    '#viogoal{position:fixed;inset:0;z-index:9997;display:flex;align-items:center;justify-content:center;pointer-events:none;opacity:0;transition:opacity .22s ease;}',
    '#viogoal.on{opacity:1}',
    '#viogoal .gcardx{pointer-events:auto;background:linear-gradient(180deg,rgb(139,45,229),rgb(108,31,176));border:1px solid rgb(201,162,255);border-radius:22px;padding:20px 22px;text-align:center;max-width:280px;box-shadow:0 18px 44px rgba(0,0,0,.5);transform:scale(.92);transition:transform .22s cubic-bezier(.2,1.3,.4,1)}',
    '#viogoal.on .gcardx{transform:scale(1)}',
    '#viogoal .gemo{font-size:44px;line-height:1}',
    '#viogoal .gttl{font-size:19px;font-weight:800;color:var(--c-fff);margin:8px 0 4px}',
    '#viogoal .gsub{font-size:13.5px;font-weight:600;color:rgb(240,228,255);line-height:1.6}',
    '#viogoal .gbtn{margin-top:14px;min-height:44px;padding:0 20px;border:0;border-radius:999px;background:var(--c-fff);color:rgb(75,30,143);font:800 14px Baloo,sans-serif;}',
    /* كونفيتي */
    '.vioconf{position:fixed;top:-12px;width:8px;height:12px;border-radius:2px;z-index:9996;pointer-events:none;animation:vioconfFall linear forwards}',
    '@keyframes vioconfFall{to{transform:translateY(110vh) rotate(540deg);opacity:.9}}',
    /* انتقال بين التمارين */
    'section.active.exin{animation:vioExIn .16s ease-out}',
    '@keyframes vioExIn{from{opacity:.55;transform:translateY(6px)}to{opacity:1;transform:none}}'
  ].join('\n');
  document.head.appendChild(st);

  var STAR = '<svg viewBox="0 0 24 24" width="46" height="46" aria-hidden="true"><path d="M12 2.6l2.9 6.1 6.7.9-4.9 4.6 1.2 6.6L12 17.7 6.1 20.8l1.2-6.6L2.4 9.6l6.7-.9z" fill="rgb(247,168,27)" stroke="rgb(199,123,18)" stroke-width="1" stroke-linejoin="round"/></svg>';
  var COLORS = ['rgb(168,85,247)','rgb(201,162,255)','rgb(139,45,229)','rgb(247,168,27)','rgb(228,216,255)'];

  function confetti(n){
    try{
      for (var i = 0; i < (n || 22); i++){
        var d = document.createElement('i');
        d.className = 'vioconf';
        d.style.left = (Math.random() * 100) + 'vw';
        d.style.background = COLORS[i % COLORS.length];
        d.style.animationDuration = (1.1 + Math.random() * 0.9).toFixed(2) + 's';
        d.style.animationDelay = (Math.random() * 0.35).toFixed(2) + 's';
        document.body.appendChild(d);
        (function(el){ setTimeout(function(){ try{ el.remove(); }catch(e){} }, 2400); })(d);
      }
    }catch(e){}
  }

  function celebrate(streakIn){
    try{
      if (document.getElementById('viogoal')) return;
      var streak = Number(streakIn || 0) || 0;
      var w = document.createElement('div');
      w.id = 'viogoal';
      w.innerHTML = '<div class="gcardx">'
        + '<div class="gemo">' + STAR + '</div>'
        + '<div class="gttl">خلصت هدف النهاردة</div>'
        + '<div class="gsub">' + (streak > 1 ? ('الستريك بقى ' + streak + ' يوم') : 'أول يوم في الستريك') + '</div>'
        + '<button class="gbtn" type="button">تمام</button>'
        + '</div>';
      document.body.appendChild(w);
      requestAnimationFrame(function(){ w.classList.add('on'); });
      confetti(26);
      try { if (navigator.vibrate) navigator.vibrate([20, 40, 20, 40, 30]); } catch(e){}
      var close = function(){ try{ w.classList.remove('on'); setTimeout(function(){ try{ w.remove(); }catch(e){} }, 240); }catch(e){} };
      w.querySelector('.gbtn').addEventListener('click', close);
      w.addEventListener('click', function(e){ if (e.target === w) close(); });
      setTimeout(close, 4200);
    }catch(e){}
  }

  function enter(el){
    try{
      if (!el) return;
      el.classList.remove('exin');
      void el.offsetWidth;
      el.classList.add('exin');
    }catch(e){}
  }

  window.__vioGoalCelebrate = celebrate;
  window.__vioEnter = enter;
})();


/* ===== تثبيت حقيقي: نلتقط beforeinstallprompt ونستخدمه، ومش بنوعد بحاجة مش موجودة ===== */
(function(){
  if (window.__INSTALL_OK) return;
  window.__INSTALL_OK = 1;
  window.__BIP = null;
  window.addEventListener('beforeinstallprompt', function(e){ e.preventDefault(); window.__BIP = e; });
  window.tryInstall = function(){
    var b = window.__BIP;
    if (b && typeof b.prompt === 'function') {
      try { b.prompt(); } catch(err) { toast('التثبيت من قائمة المتصفح: «إضافة إلى الشاشة الرئيسية»'); return; }
      b.userChoice.then(function(c){
        window.__BIP = null;
        if (c && c.outcome === 'accepted') {
          try { openSheet(false); state.onboarded = true; save(); go('path'); } catch(e){}
        } else {
          toast('مفيش مشكلة — تقدر تثبّته في أي وقت من قائمة المتصفح');
        }
      }, function(){ toast('مفيش مشكلة — تقدر تثبّته في أي وقت من قائمة المتصفح'); });
      return;
    }
    var steps = document.getElementById('installsteps');
    if (steps) steps.setAttribute('data-hi','1');
    toast('التثبيت من قائمة المتصفح: «إضافة إلى الشاشة الرئيسية»');
  };
})();


/* ===== الشريط السفلي: نسخة واحدة ثابتة على مستوى #app ===== */
(function(){
  if (window.__TABFIX_OK) return;
  window.__TABFIX_OK = 1;
  var app = document.getElementById('app');
  if (!app) return;
  var raf = 0;
  function topBar(){
    var k = app.children, found = null;
    for (var i = 0; i < k.length; i++) {
      if (k[i].classList && k[i].classList.contains('tabbar')) found = k[i];
    }
    return found;
  }
  function setOn(bar, on){
    var tabs = bar.querySelectorAll('.tab');
    for (var i = 0; i < tabs.length; i++) {
      var isOn = tabs[i].dataset && tabs[i].dataset.tab === on;
      if (isOn) { tabs[i].classList.add('on'); tabs[i].setAttribute('aria-selected','true'); }
      else { tabs[i].classList.remove('on'); tabs[i].setAttribute('aria-selected','false'); }
    }
  }
  function sync(){
    raf = 0;
    var secs = app.querySelectorAll('section.active');
    var src = null;
    for (var i = 0; i < secs.length; i++) {
      var b = secs[i].querySelector('.tabbar');
      if (b) src = b;
    }
    var cur = topBar();
    if (!src) { if (cur && cur.parentNode) cur.parentNode.removeChild(cur); return; }
    if (src.style.display !== 'none') src.style.display = 'none';
    var onEl = src.querySelector('.tab.on');
    var on = onEl && onEl.dataset ? onEl.dataset.tab : '';
    if (!cur) { cur = src.cloneNode(true); cur.style.display = ''; app.appendChild(cur); }
    setOn(cur, on);
  }
  function queue(){ if (!raf) raf = requestAnimationFrame(sync); }
  new MutationObserver(queue).observe(app, {childList: true, subtree: true});
  sync();
})();
