# ڤيولينجو — تسليم الكود

تطبيق تعلّم إنجليزي بالعربي (RTL) على شكل دوولينجو، بهوية بنفسجية وشخصية البومة «فيو».
الموقع الحي: https://violingo.pages.dev — المستودع: https://github.com/a05629094-cloud/violingo
تحميل الأندرويد: https://violingo.pages.dev/violingo.apk

## البنية

```
index.html          القالب (فيه <script id="curriculum"> كبلاسهولدر)
app.js              كل منطق التطبيق (شاشات، تمارين، صوت، حسابات، إشعارات)
app.css             الأساسيات + الخط
screens.css         شاشات التعريف والتمارين
lesson.css          شاشة الدرس والإتمام والتوصيل
hub.css             المسار/المهام/الدوري/الأصدقاء/الجواهر/الإعدادات
content/curriculum.json   المنهج (كلمات وجُمل بترجمة)
assets/             صور فيو والحيوانات والأيقونات
fonts/              BalooBhaijaan2
sw.js               service worker لعرض الإشعارات
bundle.py           يبني ملف واحد: يحقن CSS+JS+الصور+الخط+المنهج جوه index.html
split.py            يحوّل الباندل إلى app-<ver>.js + app-<ver>.css + index.html صغير
```

## البناء والنشر

```bash
cd /workspace/violingo
echo $(date +%s) > /tmp/buildver.txt     # رقم النسخة
python3 bundle.py                        # -> /downloads/violingo-app.html
python3 split.py                         # -> /downloads/upload-b/app-<ver>.{js,css} + index.html
```

النشر على GitHub Pages (يدوي، من المتصفح):
1. افتح https://github.com/a05629094-cloud/violingo/upload/main
2. ارفع `app-<ver>.js` و`app-<ver>.css` (ملفات جديدة كل نسخة — لا تعيد استخدام اسم قديم).
3. Commit.
4. افتح https://github.com/a05629094-cloud/violingo/edit/main/index.html واملأ المحرر بمحتوى
   `/downloads/upload-b/index.html` ثم Commit. (المحرر لا يفتح ملفات 2MB، لكن index.html صغير ~2KB.)
5. تحقق: `https://violingo.pages.dev/` لازم يشاور على `app-<ver>.js`، والملفين يرجعوا 200.

مهم: GitHub يعيد تسمية الملف لو رفعت نفس الاسم في نفس الجلسة، والمحرر بيفرّغ الملفات الكبيرة —
عشان كده shell صغير + ملفات نسخ.

## المنهج (content/)

`content/curriculum.json` بيتحقن في الصفحة كـ `<script type="application/json" id="curriculum">`
عن طريق `bundle.py`. الشكل:

```json
{"version":1,"course":"en-ar","units":[
  {"id":"u1","title":"قدم واقبل المشروبات","subtitle":"القسم ١، الوحدة ١","lessons":[
    {"id":"u1l1","title":"في الكافيه",
     "words":[{"en":"coffee","ar":"قهوة"}],
     "sentences":[{"en":"I drink coffee every morning","ar":"بشرب قهوة كل صباح"}]}
  ]}
]}
```

في `app.js`: `CUR` بيتقرأ عند التحميل، و`curLesson(no)` / `activeWords(no)` / `activeSentences(no)`
بيغذّوا `buildPlan()` (خطة الدرس) و`contentQuiz()` (أسئلة تحديد المستوى) وعنوان الوحدة في المسار.
لو الملف مش موجود أو ناقص، التطبيق بيرجع لكلمات/جُمل مدمجة في الكود (fallback).
**وكيل المحتوى التاني بيضيف ملفات تحت `content/` — المطلوب دمجها في `curriculum.json` أو تعديل
`bundle.py` ليقرأ أكثر من ملف. لا تلمس المنطق.**

## التمارين

ستة أنواع في `buildPlan()`: `img` (اختيار صورة)، `word` (اختيار ترجمة)، `listen` (سمع واختار)،
`fill` (أكمل الجملة)، `bank` (ترتيب كلمات)، `write` (كتابة)، و`match` (توصيل أزواج)، و`speak` (نطق).
التصحيح في `isRight()` و`checkAnswer()`؛ الغلط بيتسجل في `L.wrong` وبيترجع تاني آخر نفس الدرس
(بيتضاف نسخة منه لخطة الدرس). XP: +10 لكل إجابة صح، وشاشة الإتمام بتحفظ الستريك والتقدم.

## الصوت

`speak(text, lang)` بيستخدم `speechSynthesis` مع اختيار صوت إنجليزي لو متاح.
زرار سماع في كل سؤال (`data-say`). لو الصوت مش متاح، التطبيق بيكمل من غيره.

## الحسابات والمزامنة (Supabase)

- المشروع: `ctmamcmqpbcglzzvmjas` (https://ctmamcmqpbcglzzvmjas.supabase.co) — خطة مجانية.
- المفتاح العام داخل `app.js`: `sb_publishable_...` (آمن للنشر مع RLS).
- الجداول: `profiles(id, handle unique, name, avatar, xp, streak, gems, league)`, `progress(user_id, data jsonb)`,
  `friendships(user_id, friend_id)` + view `leaderboard`. كلها RLS مفعّلة.
- trigger `handle_new_user` بيعمل بروفايل عند التسجيل. تأكيد الإيميل متوقف (auto-confirm).
- دالة `delete_my_account()` (security definer) بتمسح المستخدم من `auth.users` وكل صفوفه —
  «حذف الحساب» في الإعدادات بينده `rpc/delete_my_account`.
- التطبيق بيشتغل من غير حساب (offline-first) وبيزامن لما يسجل دخول (push/pull مع دمج).

## الإشعارات

`sw.js` + Notification API. في الإعدادات: مفتاح تشغيل + وقت (افتراضي 20:00) + زرار تجربة + رسالة
حالة الإذن بالعربي. `notifTick()` كل دقيقة بيبعت تنبيه الدرس اليومي، وتحذير ستريك الساعة 9 لو
مفيش درس النهارده.
**الحدود:** على المتصفح، الإشعار بيظهر والتطبيق مفتوح أو في الخلفية. لو التطبيق مقفول تمامًا،
المتصفح محتاج Push من سيرفر (VAPID). الـAPK (Capacitor) يقدر يعمل local notifications محليًا —
ده شغل في مشروع الأندرويد مش في الويب.

## الاختبار

- هارنس محلي: `python3 -m http.server 8123` في `/tmp/www` وبعده
  `google-chrome --headless=new --virtual-time-budget=20000 --dump-dom "http://localhost:8123/<test>.html"`
  مع سكربت ملحق بيشتغل بعد التحميل ويطبع النتيجة في `<title>`.
- روابط عميقة للفحص: `?deep=1#<screen>` (مثال `#settings`, `#board`, `#feed`, `#gems`)،
  و`?type=write#lesson` لتثبيت نوع تمرين، و`?done=1&miss=1` لشاشة الإتمام.
- في الإنتاج الريفريش بيفتح على المسار دايمًا (مش على آخر شاشة).

## اللي خلص

- كل الشاشات بتفتح من غير أخطاء JS (اختبار رندر لكل الـ29 شاشة)، والسكرول شغال في كل الشاشات الطويلة.
- المنهج من `content/`، والتمارين الستة بتتصحح وبتدي XP، والغلط بيرجع.
- اختبار تحديد مستوى حقيقي (6 أسئلة من المنهج) ونتيجته بتحدد الوحدة اللي يبدأ منها.
- حسابات Supabase: تسجيل/دخول/مزامنة/دوري/أصدقاء/حذف حساب حقيقي.
- ستريك واحد كمصدر للحقيقة ومكتوب في `violingo.profile` بشكلين (مسطّح + state) للودجت.
- إشعارات: تنبيه يومي بوقت يختاره المستخدم + تحذير ستريك + إذن ورسائل عربية.
- هوية بنفسجية بالكامل (مفيش أخضر)، وRTL مضبوط.

## اللي لسه مفتوح

- `content/` هتتوسّع من وكيل المحتوى — لازم دمج.
- إشعارات والتطبيق مقفول: محتاجة Push سيرفر أو Capacitor local notifications في مشروع الأندرويد.
- الثيم الفاتح مغطّى للكروت الأساسية، ممكن تفاصيل صغيرة تفضل غامقة.
- المسار بيفتح الدروس بالتتابع (زي دوولينجو) — القفل مقصود.

---

## تحديث ٢٤ ديسمبر ٢٠٢٦ — ١١:٠٠ م (منهج حقيقي + إشعارات + نشر آمن)

### اللي اتغيّر في الكود
- **المنهج بقى هو مصدر الدروس:** `content/curriculum.js` + `content/engine.js` + `content/placement.js` + `content/exercises.generated.json` (٥ وحدات × ٤ دروس، ٢٣٤ عنصر، ٣٦٠ تمرين بالأنواع الستة، ٢٥ سؤال تحديد).
  `bundle.py` بيحوّل الـESM لسكربت عادي **جوه IIFE** (مهم: الـtry لوحده مش scope، فكانت دوال المحتوى بتعمل override لدوال app.js — خصوصًا `checkAnswer`) وبيعرضها على `window.CT`:
  `CT.buildLessonPlan / CT.checkAnswer / CT.speakEnglish / CT.primeSpeech / CT.scorePlacement / CT.allLessons / CT.getLesson / CT.correctOptionText / CT.curriculum / CT.placement`.
- **شاشة الدرس** بتاخد خطة الدرس من `CT.buildLessonPlan` عبر `contentPlan(no)` + `adaptContentExercise`، والتصحيح من `CT.checkAnswer`، والغلط بيرجع تاني في آخر الدرس وفي زرار «راجع أخطاءك».
- **اختبار تحديد المستوى** بيستخدم `CT.placement.questions` (٢٥ سؤال) و`CT.scorePlacement` ويحفظ بداية المستخدم في `violingo.progress` (بيبدأ من الوحدة/الدرس الصح).
- **الجواهر مصدر واحد:** `profileState().gems` بس (`gemsGet` / `gemsSet`)، والهيدر والمتجر بيقروا منها. مفيش `state.gems` تاني.
- **الشراء:** `buyItem()` بيخصم، بيحفظ، بيشغّل صوت نجاح، وبيعرض توست تأكيد («تم — … · باقي معاك ٢٥ جوهرة»)، والعنصر الغالي بيبان مقفول مع رسالة «معاك ٢٥ جوهرة، ومحتاج ٥٠».
- **الإشعارات:** `sw.js` + `notifTick()` — تذكير يومي بالوقت اللي المستخدم يختاره (افتراضي ٢٠:٠٠) وتنبيه قبل ضياع الستريك، مع مفتاح في الإعدادات وطلب إذن برسالة عربي لو مرفوض.
- **`sw.js` بقى شبكة-أولًا:** أي تنقّل أو ملف `.js/.css/.html` بيتجاب من الشبكة بـ`no-store` ويتخزّن نسخة للطوارئ بس، وأي كاش قديم بيتمسح في `activate`. ده بيقفل مشكلة «كل مستخدم شايف نسخة».

### النشر (الطريقة اللي بتشتغل)
```bash
cd /workspace/violingo
echo $(date +%s) > /tmp/buildver.txt
python3 bundle.py     # -> /downloads/violingo-app.html
python3 split.py      # -> /downloads/upload-b/app-<ver>.js + .css + index.html
```
بعد كده: ارفع `app-<ver>.js` و`.css` (وباقي الملفات اللي اتغيّرت) على
`https://github.com/a05629094-cloud/violingo/upload/main` → Commit، وبعدها عدّل
`index.html` في المستودع بنفس محتوى `/downloads/upload-b/index.html` (بيشاور على `app-<ver>.js`).
**مهم:** المستودع لازم يبقى هو اللي لايف بالظبط — لو `index.html` في المستودع بيشاور على نسخة قديمة، المستخدم الجديد بياخد النسخة القديمة.

### المصدر
`violingo-src.zip` في جذر المستودع فيه المصدر كامل (`app.js`, `app.css`, `screens.css`, `lesson.css`, `hub.css`, `index.html`, `sw.js`, `content/`, `bundle.py`, `split.py`, `fonts/`). أي تعديل بيتم على المصدر ده وبعدها بنبني وننشر — مش على `app-<ver>.js` المبني.

### اختبارات اتعملت (٢٤ ديسمبر)
- `node content/validate.mjs`: ٥ وحدات، ٢٠ درس، ٢٣٤ عنصر، ٣٦٠ تمرين، ٢٥ سؤال تحديد — ١٠٥٨٧ فحص ✅.
- درس كامل من الوحدة ١: ١٨ تمرين بالأنواع الستة، ١٨٠ XP، شاشة إتمام، والحفظ في البروفايل.
- درس من الوحدة ٥: بيحمّل صح (أول تمرين «car»).
- تحديد المستوى: ٢٥ سؤال من المحتوى، النتيجة «مستوى متقدم — بنبدأ من الوحدة ٥»، والمسار فتح على الوحدة ٥.
