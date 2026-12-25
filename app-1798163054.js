(function(){
try {

/* ==== content/curriculum.js ==== */

/* ڤيولينجو — منهج الإنجليزي للمبتدئ العربي
   =========================================================
   ٥ وحدات × ٤ دروس. كل درس من ٨ لـ ١٢ عنصر (كلمة أو جملة) بترجمة مصرية مفهومة.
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
const CURRICULUM = {
  version: 1,
  language: 'en',
  native: 'ar-EG',
  units: [
    /* ===================== الوحدة ١ ===================== */
    {
      id: 'u1',
      index: 1,
      title_ar: 'الأساسيات',
      title_en: 'The basics',
      subtitle_ar: 'التحيات والتعريف بنفسك والأرقام والعيلة',
      level: 'A1',
      lessons: [
        {
          id: 'u1l1',
          index: 1,
          title_ar: 'التحيات',
          title_en: 'Greetings',
          goal_ar: 'تسلّم وتودّع وتشكر بأدب',
          items: [
            { id: 'hello', en: 'hello', ar: 'أهلاً', kind: 'word', accept: ['hi'],
              ex_ar: 'أول كلمة بنقولها لأي حد، صاحب أو غريب، في الشارع أو على التليفون.', example: { en: 'Hello, Ali!', ar: 'أهلاً يا علي!' } },
            { id: 'good-morning', en: 'good morning', ar: 'صباح الخير', kind: 'phrase',
              ex_ar: 'تحية من الصبح لحد قبل الضهر، وبنرد بيها بنفس الكلمة.', example: { en: 'Good morning, sir.', ar: 'صباح الخير يا فندم.' } },
            { id: 'good-evening', en: 'good evening', ar: 'مساء الخير', kind: 'phrase',
              ex_ar: 'تحية بعد العصر، بنقولها لما ندخل مكان أو نقابل حد بالليل.', example: { en: 'Good evening, Ali.', ar: 'مساء الخير يا علي.' } },
            { id: 'goodbye', en: 'goodbye', ar: 'باي', kind: 'word', accept: ['bye', 'good bye'],
              ex_ar: 'بنقولها وإحنا خارجين، وبتنفع في التليفون قبل ما تقفل.', example: { en: 'Goodbye, Ali!', ar: 'باي يا علي!' } },
            { id: 'please', en: 'please', ar: 'لو سمحت', kind: 'word',
              ex_ar: 'بنحطها في آخر الطلب أو أوله عشان نبقى مؤدبين.', example: { en: 'Yes, please.', ar: 'أيوه، لو سمحت.' } },
            { id: 'thank-you', en: 'thank you', ar: 'شكراً', kind: 'phrase', accept: ['thanks'],
              ex_ar: 'بنشكر بيها حد ساعدنا أو عمل حاجة كويسة.', example: { en: 'Thank you, Ali.', ar: 'شكراً يا علي.' } },
            { id: 'sorry', en: 'sorry', ar: 'آسف', kind: 'word',
              ex_ar: 'بنقولها لو غلطنا، أو لو بنقاطع حد عشان نسأله.', example: { en: 'Sorry, sir.', ar: 'آسف يا فندم.' } },
            { id: 'yes', en: 'yes', ar: 'أيوه', kind: 'word', accept: ['yeah'],
              ex_ar: 'رد بالموافقة، وبتيجي لوحدها أو مع كلمة بعدها.', example: { en: 'Yes, thank you.', ar: 'أيوه، شكراً.' } },
            { id: 'no', en: 'no', ar: 'لأ', kind: 'word', accept: ['nope'],
              ex_ar: 'رد بالرفض، وبنخففه بـ thank you عشان ميبقاش وقح.', example: { en: 'No, thank you.', ar: 'لأ، شكراً.' } },
            { id: 'gm-ali', en: 'Good morning, Ali.', ar: 'صباح الخير يا علي', kind: 'sentence',
              ex_ar: 'بتحيّي حد باسمه الصبح، والاسم بيخلّي الكلام أدفأ.', example: { en: 'Good morning, Ali, and thank you.', ar: 'صباح الخير يا علي، وشكراً.' } },
            { id: 'thanks-a-lot', en: 'Thank you very much.', ar: 'شكراً جزيلاً', kind: 'sentence',
              ex_ar: 'شكر أقوى من thank you لوحدها، لما حد يعمل حاجة كبيرة.', example: { en: 'Thank you very much, sir.', ar: 'شكراً جزيلاً يا فندم.' } },
            { id: 'bye-see-you', en: 'Goodbye, see you tomorrow.', ar: 'باي، أشوفك بكرة', kind: 'sentence',
              ex_ar: 'وداع فيه وعد إنك هتشوفه تاني، مش bye وخلاص.', example: { en: 'Goodbye, see you tomorrow, Ali.', ar: 'باي، أشوفك بكرة يا علي.' } },
          ]
        },
        {
          id: 'u1l2',
          index: 2,
          title_ar: 'عرّف نفسك',
          title_en: 'Introduce yourself',
          goal_ar: 'تقول اسمك وجاي منين وتسأل عن الحال',
          items: [
            { id: 'my-name-is', en: 'my name is', ar: 'اسمي', kind: 'phrase',
              ex_ar: 'أول حاجة بتقولها لما تعرّف بنفسك، وبعدها اسمك على طول.', example: { en: 'My name is Ali, and you?', ar: 'اسمي علي، وانت؟' } },
            { id: 'i-am', en: 'I am', ar: 'أنا', kind: 'phrase', accept: ["I'm"],
              ex_ar: 'بنقولها قبل الاسم أو قبل الحال: أنا علي، أنا كويس.', example: { en: 'I am Ali.', ar: 'أنا علي.' } },
            { id: 'you', en: 'you', ar: 'إنت', kind: 'word',
              ex_ar: 'لما تتكلم مع حد قدامك، مفرد أو جمع، بتبقى you.', example: { en: 'And you, Ali?', ar: 'وانت يا علي؟' } },
            { id: 'nice-to-meet-you', en: 'nice to meet you', ar: 'تشرّفنا', kind: 'phrase',
              ex_ar: 'بتقولها أول مرة تقابل حد، وبتنفع في المقابلات والشغل.', example: { en: 'Nice to meet you, Ali.', ar: 'تشرّفنا يا علي.' } },
            { id: 'how-are-you', en: 'How are you?', ar: 'إزيك؟', kind: 'phrase',
              ex_ar: 'سؤال عن الحال، مش عن الصحة، وردّه قصير.', example: { en: 'How are you, Ali?', ar: 'إزيك يا علي؟' } },
            { id: 'i-am-fine', en: 'I am fine', ar: 'أنا كويس', kind: 'phrase', accept: ["I'm fine"],
              ex_ar: 'رد قصير ومطمّن على سؤال «إزيك؟».', example: { en: 'I am fine, and you?', ar: 'أنا كويس، وانت؟' } },
            { id: 'and-you', en: 'and you?', ar: 'وانت؟', kind: 'phrase',
              ex_ar: 'بترجّع السؤال للي قدامك بعد ما تجاوب انت الأول.', example: { en: 'And you, how are you?', ar: 'وانت، إزيك؟' } },
            { id: 'name-ali', en: 'My name is Ali.', ar: 'اسمي علي', kind: 'sentence',
              ex_ar: 'جملة كاملة للتعريف بالاسم، وبتنفع في التليفون كمان.', example: { en: 'My name is Ali, nice to meet you.', ar: 'اسمي علي، تشرّفنا.' } },
            { id: 'from-egypt', en: 'I am from Egypt.', ar: 'أنا من مصر', kind: 'sentence',
              ex_ar: 'بتقول بلدك، وبتنفع مع المدينة كمان: أنا من القاهرة.', example: { en: 'I am from Egypt, and you?', ar: 'أنا من مصر، وانت؟' } },
            { id: 'fine-thanks', en: 'I am fine, thank you.', ar: 'أنا كويس، شكراً', kind: 'sentence',
              ex_ar: 'رد كامل ومؤدب، أحسن من fine لوحدها في الكلام الرسمي.', example: { en: 'I am fine, thank you, sir.', ar: 'أنا كويس، شكراً يا فندم.' } },
          ]
        },
        {
          id: 'u1l3',
          index: 3,
          title_ar: 'الأرقام',
          title_en: 'Numbers',
          goal_ar: 'تعدّ من واحد لعشرة وتسأل عن الكمية',
          items: [
            { id: 'one', en: 'one', ar: 'واحد', kind: 'word',
              ex_ar: 'أول رقم، وبيجي قبل الاسم المفرد.', example: { en: 'I have one book.', ar: 'عندي كتاب واحد.' } },
            { id: 'two', en: 'two', ar: 'اتنين', kind: 'word',
              ex_ar: 'رقم اتنين، والاسم بعده بيبقى جمع.', example: { en: 'Two books, please.', ar: 'كتابين، لو سمحت.' } },
            { id: 'three', en: 'three', ar: 'تلاتة', kind: 'word',
              ex_ar: 'رقم تلاتة، وبنستخدمه في العد والسعر.', example: { en: 'I have three books.', ar: 'عندي تلات كتب.' } },
            { id: 'four', en: 'four', ar: 'أربعة', kind: 'word',
              ex_ar: 'رقم أربعة، وبييجي بعد three في العد.', example: { en: 'One, two, three, four.', ar: 'واحد، اتنين، تلاتة، أربعة.' } },
            { id: 'five', en: 'five', ar: 'خمسة', kind: 'word',
              ex_ar: 'رقم خمسة، وبيتكرر كتير في الأسعار والمواعيد.', example: { en: 'I have five books.', ar: 'عندي خمس كتب.' } },
            { id: 'six', en: 'six', ar: 'ستة', kind: 'word',
              ex_ar: 'رقم ستة، وبييجي بعد five في العد.', example: { en: 'Six books, please.', ar: 'ست كتب، لو سمحت.' } },
            { id: 'seven', en: 'seven', ar: 'سبعة', kind: 'word',
              ex_ar: 'رقم سبعة، وبيتقابل كتير في أيام الأسبوع.', example: { en: 'I have seven books.', ar: 'عندي سبع كتب.' } },
            { id: 'eight', en: 'eight', ar: 'تمانية', kind: 'word',
              ex_ar: 'رقم تمانية، ونطقها إيت، والـ gh مش بننطقها.', example: { en: 'Eight books, please.', ar: 'تمانية كتب، لو سمحت.' } },
            { id: 'nine', en: 'nine', ar: 'تسعة', kind: 'word',
              ex_ar: 'رقم تسعة، ونطقها ناين.', example: { en: 'I have nine books.', ar: 'عندي تسع كتب.' } },
            { id: 'ten', en: 'ten', ar: 'عشرة', kind: 'word',
              ex_ar: 'رقم عشرة، وآخر رقم في العد البسيط.', example: { en: 'Ten books, please.', ar: 'عشر كتب، لو سمحت.' } },
            { id: 'how-many-books', en: 'How many books?', ar: 'كام كتاب؟', kind: 'sentence',
              ex_ar: 'سؤال عن العدد، وبيرد عليه برقم على طول.', example: { en: 'How many books, Ali?', ar: 'كام كتاب يا علي؟' } },
            { id: 'two-brothers', en: 'I have two brothers.', ar: 'عندي أخوين', kind: 'sentence',
              ex_ar: 'بتقول عدد إخواتك، والاسم بعد الرقم بيبقى جمع.', example: { en: 'I have two brothers and one sister.', ar: 'عندي أخوين وأخت واحدة.' } },
          ]
        },
        {
          id: 'u1l4',
          index: 4,
          title_ar: 'العيلة',
          title_en: 'Family',
          goal_ar: 'تتكلم عن أفراد عيلتك',
          items: [
            { id: 'mother', en: 'mother', ar: 'أم', kind: 'word', accept: ['mom'],
              ex_ar: 'الأم، وبنستخدمها في الكلام الرسمي، ومع أمي بنقول my mother.', example: { en: 'My mother is fine.', ar: 'أمي كويسة.' } },
            { id: 'father', en: 'father', ar: 'أب', kind: 'word', accept: ['dad'],
              ex_ar: 'الأب، ونفس الحكاية: my father يعني أبويا.', example: { en: 'My father is fine.', ar: 'أبويا كويس.' } },
            { id: 'brother', en: 'brother', ar: 'أخ', kind: 'word',
              ex_ar: 'الأخ، سواء أكبر منك أو أصغر.', example: { en: 'I have one brother.', ar: 'عندي أخ واحد.' } },
            { id: 'sister', en: 'sister', ar: 'أخت', kind: 'word',
              ex_ar: 'الأخت، وبتنفع للكبيرة والصغيرة.', example: { en: 'My sister is fine.', ar: 'أختي كويسة.' } },
            { id: 'son', en: 'son', ar: 'ابن', kind: 'word',
              ex_ar: 'الابن، الولد بالنسبة لأبوه أو أمه.', example: { en: 'My son is Ali.', ar: 'ابني اسمه علي.' } },
            { id: 'daughter', en: 'daughter', ar: 'ابنة', kind: 'word',
              ex_ar: 'بنتك في العيلة، والكلمة واحدة مهما كان سنها.', example: { en: 'My daughter is fine.', ar: 'بنتي كويسة.' } },
            { id: 'family', en: 'family', ar: 'عيلة', kind: 'word',
              ex_ar: 'العيلة كلها: أب وأم وأولاد، وبتيجي مع big وsmall.', example: { en: 'My family is fine.', ar: 'عيلتي كويسة.' } },
            { id: 'grandmother', en: 'grandmother', ar: 'تيتة', kind: 'word', accept: ['grandma'],
              ex_ar: 'الجدة، وفي مصر بنقول تيتة أو ست الكل.', example: { en: 'My grandmother is fine.', ar: 'تيتة كويسة.' } },
            { id: 'this-my-mother', en: 'This is my mother.', ar: 'دي أمي', kind: 'sentence',
              ex_ar: 'بتعرّف حد واقف معاك، وبتدي اسمه على طول.', example: { en: 'This is my mother, and this is my father.', ar: 'دي أمي، وده أبويا.' } },
            { id: 'one-sister', en: 'I have one sister.', ar: 'عندي أخت واحدة', kind: 'sentence',
              ex_ar: 'بتقول عدد الأخوات، والواحد بياخد الاسم المفرد.', example: { en: 'I have one sister and two brothers.', ar: 'عندي أخت واحدة وأخوين.' } },
            { id: 'family-big', en: 'My family is big.', ar: 'عيلتي كبيرة', kind: 'sentence',
              ex_ar: 'وصف حجم العيلة، وضدها إن العيلة تكون صغيرة.', example: { en: 'My family is big, and I have one sister.', ar: 'عيلتي كبيرة، وعندي أخت واحدة.' } },
          ]
        }
      ]
    },

    /* ===================== الوحدة ٢ ===================== */
    {
      id: 'u2',
      index: 2,
      title_ar: 'البيت والأكل',
      title_en: 'Home and food',
      subtitle_ar: 'أوض البيت والأكل والشرب وكلام البيت',
      level: 'A1',
      lessons: [
        {
          id: 'u2l1',
          index: 1,
          title_ar: 'أوض البيت',
          title_en: 'Rooms at home',
          goal_ar: 'تسمّي أوض البيت والأساسيات اللي فيه',
          items: [
            { id: 'house', en: 'house', ar: 'بيت', kind: 'word',
              ex_ar: 'البيت كله، وبنقولها للمبنى مش للأوضة.', example: { en: 'This is my house.', ar: 'ده بيتي.' } },
            { id: 'room', en: 'room', ar: 'أوضة', kind: 'word',
              ex_ar: 'أوضة واحدة جوه البيت، وأي أوضة.', example: { en: 'My room is clean.', ar: 'أوضتي نضيفة.' } },
            { id: 'kitchen', en: 'kitchen', ar: 'مطبخ', kind: 'word',
              ex_ar: 'المطبخ، مكان الطبخ والأكل.', example: { en: 'My mother is in the kitchen.', ar: 'أمي في المطبخ.' } },
            { id: 'bathroom', en: 'bathroom', ar: 'حمام', kind: 'word',
              ex_ar: 'الحمام، وبنقولها للحمام اللي فيه دش.', example: { en: 'The bathroom is clean.', ar: 'الحمام نضيف.' } },
            { id: 'bedroom', en: 'bedroom', ar: 'أوضة النوم', kind: 'word',
              ex_ar: 'أوضة النوم، وبتتكوّن من bed + room.', example: { en: 'My bedroom is clean.', ar: 'أوضة نومي نضيفة.' } },
            { id: 'door', en: 'door', ar: 'باب', kind: 'word',
              ex_ar: 'الباب، اللي بيدخل منه الناس.', example: { en: 'Open the door, please.', ar: 'افتح الباب، لو سمحت.' } },
            { id: 'window', en: 'window', ar: 'شباك', kind: 'word',
              ex_ar: 'الشباك، اللي بيدخل منه هوا ونور.', example: { en: 'The window is clean.', ar: 'الشباك نضيف.' } },
            { id: 'table', en: 'table', ar: 'ترابيزة', kind: 'word',
              ex_ar: 'الترابيزة، اللي بنحط عليها الأكل والحاجات.', example: { en: 'The plate is on the table.', ar: 'الطبق على الترابيزة.' } },
            { id: 'chair', en: 'chair', ar: 'كرسي', kind: 'word',
              ex_ar: 'الكرسي، اللي بنقعد عليه.', example: { en: 'The chair is clean.', ar: 'الكرسي نضيف.' } },
            { id: 'bed', en: 'bed', ar: 'سرير', kind: 'word',
              ex_ar: 'السرير، اللي بننام عليه.', example: { en: 'My bed is clean.', ar: 'سريري نضيف.' } },
            { id: 'door-open', en: 'The door is open.', ar: 'الباب مفتوح', kind: 'sentence',
              ex_ar: 'بتوصف حالة الباب، وبتنفع تطلب من حد يقفله.', example: { en: 'The door is open, and the window is open.', ar: 'الباب مفتوح، والشباك مفتوح.' } },
            { id: 'this-my-room', en: 'This is my room.', ar: 'دي أوضتي', kind: 'sentence',
              ex_ar: 'بتعرّف حد على أوضتك وإنت واقف جنبها.', example: { en: 'This is my room, and this is my bed.', ar: 'دي أوضتي، وده سريري.' } },
          ]
        },
        {
          id: 'u2l2',
          index: 2,
          title_ar: 'أكل وشرب',
          title_en: 'Food and drink',
          goal_ar: 'تطلب أكل وشرب وتسمّيهم',
          items: [
            { id: 'water', en: 'water', ar: 'مية', kind: 'word',
              ex_ar: 'مية، وبنطلبها في أي مكان بكلمة please.', example: { en: 'Water, please.', ar: 'مية، لو سمحت.' } },
            { id: 'bread', en: 'bread', ar: 'عيش', kind: 'word',
              ex_ar: 'العيش، والكلمة دي بتشمل الخبز كله.', example: { en: 'I want bread, please.', ar: 'عايز عيش، لو سمحت.' } },
            { id: 'milk', en: 'milk', ar: 'لبن', kind: 'word',
              ex_ar: 'اللبن، وبندلعه على الشاي والقهوة كمان.', example: { en: 'I drink milk.', ar: 'أنا بشرب لبن.' } },
            { id: 'tea', en: 'tea', ar: 'شاي', kind: 'word',
              ex_ar: 'الشاي، والمشروب الساخن الأشهر في مصر.', example: { en: 'I want tea, please.', ar: 'عايز شاي، لو سمحت.' } },
            { id: 'coffee', en: 'coffee', ar: 'قهوة', kind: 'word',
              ex_ar: 'القهوة، وبنقولها للفنجان اللي بيصحّي الصبح.', example: { en: 'I drink coffee.', ar: 'أنا بشرب قهوة.' } },
            { id: 'rice', en: 'rice', ar: 'رز', kind: 'word',
              ex_ar: 'الرز، وبيتقدم جنب أي أكل.', example: { en: 'I want rice, please.', ar: 'عايز رز، لو سمحت.' } },
            { id: 'egg', en: 'egg', ar: 'بيضة', kind: 'word',
              ex_ar: 'البيضة، والجمع بيبقى eggs.', example: { en: 'I want one egg.', ar: 'عايز بيضة واحدة.' } },
            { id: 'cheese', en: 'cheese', ar: 'جبنة', kind: 'word',
              ex_ar: 'الجبنة، والكلمة مش بتحدد النوع.', example: { en: 'I want cheese, please.', ar: 'عايز جبنة، لو سمحت.' } },
            { id: 'apple', en: 'apple', ar: 'تفاحة', kind: 'word',
              ex_ar: 'التفاحة، وفاكهة سهلة تطلبها في أي مكان.', example: { en: 'I want one apple.', ar: 'عايز تفاحة واحدة.' } },
            { id: 'drink-tea', en: 'I drink tea.', ar: 'أنا بشرب شاي', kind: 'sentence',
              ex_ar: 'جملة عن عادة يومية، مش عن اللحظة دي بالظبط.', example: { en: 'I drink tea, and I drink coffee.', ar: 'بشرب شاي، وبشرب قهوة.' } },
            { id: 'want-water', en: 'I want water, please.', ar: 'عايز مية، لو سمحت', kind: 'sentence',
              ex_ar: 'جملة طلب مؤدبة في البيت أو المطعم.', example: { en: 'I want water, please, and bread.', ar: 'عايز مية، لو سمحت، وعيش.' } },
            { id: 'bread-fresh', en: 'The bread is fresh.', ar: 'العيش طازة', kind: 'sentence',
              ex_ar: 'بتوصف العيش لما يكون طالع من الفرن جديد.', example: { en: 'The bread is fresh, thank you.', ar: 'العيش طازة، شكراً.' } },
          ]
        },
        {
          id: 'u2l3',
          index: 3,
          title_ar: 'في المطبخ',
          title_en: 'In the kitchen',
          goal_ar: 'تتكلم عن الأكل والجوع والعطش',
          items: [
            { id: 'plate', en: 'plate', ar: 'طبق', kind: 'word',
              ex_ar: 'الطبق، اللي بتحط فيه الأكل.', example: { en: 'The plate is clean.', ar: 'الطبق نضيف.' } },
            { id: 'cup', en: 'cup', ar: 'كوباية', kind: 'word',
              ex_ar: 'الكوباية، وبنستخدمها للشاي والقهوة.', example: { en: 'The cup is clean.', ar: 'الكوباية نضيفة.' } },
            { id: 'spoon', en: 'spoon', ar: 'معلقة', kind: 'word',
              ex_ar: 'المعلقة، وبنشرب بيها الشاي واللبن.', example: { en: 'The spoon is clean.', ar: 'المعلقة نضيفة.' } },
            { id: 'fork', en: 'fork', ar: 'شوكة', kind: 'word',
              ex_ar: 'الشوكة، وبنستخدمها مع الأكل اللي محتاج تقطيع.', example: { en: 'The fork is clean.', ar: 'الشوكة نضيفة.' } },
            { id: 'knife', en: 'knife', ar: 'سكينة', kind: 'word',
              ex_ar: 'السكينة، وبنقطع بيها الأكل؛ خد بالك منها.', example: { en: 'The knife is clean.', ar: 'السكينة نضيفة.' } },
            { id: 'salt', en: 'salt', ar: 'ملح', kind: 'word',
              ex_ar: 'الملح، وبنضيفه على الأكل عشان الطعم.', example: { en: 'I want salt, please.', ar: 'عايز ملح، لو سمحت.' } },
            { id: 'sugar', en: 'sugar', ar: 'سكر', kind: 'word',
              ex_ar: 'السكر، وبنحطه في الشاي والقهوة.', example: { en: 'I want sugar, please.', ar: 'عايز سكر، لو سمحت.' } },
            { id: 'hungry', en: 'hungry', ar: 'جعان', kind: 'word',
              ex_ar: 'جعان، وبنقولها مع I am: أنا جعان.', example: { en: 'I am hungry, and I want bread.', ar: 'أنا جعان، وعايز عيش.' } },
            { id: 'thirsty', en: 'thirsty', ar: 'عطشان', kind: 'word',
              ex_ar: 'عطشان، لما الجسم يحتاج مية.', example: { en: 'I am thirsty, and I want water.', ar: 'أنا عطشان، وعايز مية.' } },
            { id: 'i-am-hungry', en: 'I am hungry.', ar: 'أنا جعان', kind: 'sentence',
              ex_ar: 'جملة بتقول حالة جسمك قبل ما تطلب أكل.', example: { en: 'I am hungry, and I want rice.', ar: 'أنا جعان، وعايز رز.' } },
            { id: 'cup-of-tea', en: 'Can I have a cup of tea?', ar: 'ممكن كوباية شاي؟', kind: 'sentence',
              ex_ar: 'طلب مؤدب في البيت أو الكافيه، وبيبدأ بـ Can I have.', example: { en: 'Can I have a cup of tea, please?', ar: 'ممكن كوباية شاي، لو سمحت؟' } },
            { id: 'plate-on-table', en: 'The plate is on the table.', ar: 'الطبق على الترابيزة', kind: 'sentence',
              ex_ar: 'بتقول مكان حاجة، وبنستخدم on مع الترابيزة.', example: { en: 'The plate is on the table, and the spoon is on the table.', ar: 'الطبق على الترابيزة، والمعلقة على الترابيزة.' } },
          ]
        },
        {
          id: 'u2l4',
          index: 4,
          title_ar: 'كلام البيت',
          title_en: 'Talking at home',
          goal_ar: 'تطلب حاجة وتوصف حاجة مفتوحة أو نضيفة',
          items: [
            { id: 'i-want', en: 'I want', ar: 'عايز', kind: 'phrase',
              ex_ar: 'أقصر طريقة تطلب بيها حاجة، وبعدها الحاجة على طول.', example: { en: 'I want bread and cheese.', ar: 'عايز عيش وجبنة.' } },
            { id: 'i-need', en: 'I need', ar: 'محتاج', kind: 'phrase',
              ex_ar: 'محتاج، أقوى من عايز: الحاجة ضرورية مش رفاهية.', example: { en: 'I need water.', ar: 'أنا محتاج مية.' } },
            { id: 'open', en: 'open', ar: 'مفتوح', kind: 'word',
              ex_ar: 'مفتوح، وبتوصف الباب أو الشباك أو المحل.', example: { en: 'The window is open.', ar: 'الشباك مفتوح.' } },
            { id: 'closed', en: 'closed', ar: 'مقفول', kind: 'word',
              ex_ar: 'مقفول، عكس open بالظبط.', example: { en: 'The door is closed.', ar: 'الباب مقفول.' } },
            { id: 'clean', en: 'clean', ar: 'نضيف', kind: 'word',
              ex_ar: 'نضيف، وبنقولها للأوضة أو الطبق أو الهدوم.', example: { en: 'The kitchen is clean.', ar: 'المطبخ نضيف.' } },
            { id: 'dirty', en: 'dirty', ar: 'وسخ', kind: 'word',
              ex_ar: 'وسخ، عكس clean، وبنقولها للأوضة والهدوم.', example: { en: 'The plate is dirty.', ar: 'الطبق وسخ.' } },
            { id: 'where-kitchen', en: 'Where is the kitchen?', ar: 'المطبخ فين؟', kind: 'sentence',
              ex_ar: 'سؤال عن مكان حاجة، وبيبدأ بـ Where is.', example: { en: 'Where is the kitchen, please?', ar: 'المطبخ فين، لو سمحت؟' } },
            { id: 'want-cup-water', en: 'I want a cup of water.', ar: 'عايز كوباية مية', kind: 'sentence',
              ex_ar: 'طلب واضح في البيت، وبتحدد الكمية واللي عايزه.', example: { en: 'I want a cup of water, please.', ar: 'عايز كوباية مية، لو سمحت.' } },
            { id: 'window-closed', en: 'The window is closed.', ar: 'الشباك مقفول', kind: 'sentence',
              ex_ar: 'بتقول إن الشباك مقفول، وممكن تطلب فتحه بعدها.', example: { en: 'The window is closed, and the door is closed.', ar: 'الشباك مقفول، والباب مقفول.' } },
            { id: 'room-clean', en: 'My room is clean.', ar: 'أوضتي نضيفة', kind: 'sentence',
              ex_ar: 'بتوصف أوضتك، وبتنفع تفتخر بيها قدام حد.', example: { en: 'My room is clean, and my bed is clean.', ar: 'أوضتي نضيفة، وسريري نضيف.' } },
            { id: 'chair-dirty', en: 'The chair is dirty.', ar: 'الكرسي وسخ', kind: 'sentence',
              ex_ar: 'بتقول إن الحاجة محتاجة تنضيف قبل ما تقعد عليها.', example: { en: 'The chair is dirty, and the plate is dirty.', ar: 'الكرسي وسخ، والطبق وسخ.' } },
          ]
        }
      ]
    },

    /* ===================== الوحدة ٣ ===================== */
    {
      id: 'u3',
      index: 3,
      title_ar: 'اليوم والشغل',
      title_en: 'Day and work',
      subtitle_ar: 'أيام الأسبوع والوقت والشغل والروتين',
      level: 'A2',
      lessons: [
        {
          id: 'u3l1',
          index: 1,
          title_ar: 'أيام الأسبوع',
          title_en: 'Days of the week',
          goal_ar: 'تعرف أيام الأسبوع وتقول النهاردة إيه',
          items: [
            { id: 'day', en: 'day', ar: 'يوم', kind: 'word',
              ex_ar: 'يوم، وبتستخدم في أي كلام عن الوقت.', example: { en: 'Today is a good day.', ar: 'النهاردة يوم كويس.' } },
            { id: 'week', en: 'week', ar: 'أسبوع', kind: 'word',
              ex_ar: 'أسبوع، سبعة أيام، وبيبدأ في مصر يوم السبت.', example: { en: 'I study every week.', ar: 'بذاكر كل أسبوع.' } },
            { id: 'today', en: 'today', ar: 'النهاردة', kind: 'word',
              ex_ar: 'النهاردة، اليوم اللي إحنا فيه دلوقتي.', example: { en: 'Today is Friday.', ar: 'النهاردة الجمعة.' } },
            { id: 'saturday', en: 'Saturday', ar: 'السبت', kind: 'word',
              ex_ar: 'السبت، أول يوم في الأسبوع في مصر.', example: { en: 'Saturday is a good day.', ar: 'السبت يوم كويس.' } },
            { id: 'sunday', en: 'Sunday', ar: 'الحد', kind: 'word',
              ex_ar: 'الحد، تاني يوم بعد السبت، وفيه إجازة ناس كتير.', example: { en: 'Sunday is a good day.', ar: 'الحد يوم كويس.' } },
            { id: 'monday', en: 'Monday', ar: 'الاتنين', kind: 'word',
              ex_ar: 'الاتنين، وبيبدأ بيه الشغل في معظم البلاد.', example: { en: 'Today is Monday.', ar: 'النهاردة الاتنين.' } },
            { id: 'tuesday', en: 'Tuesday', ar: 'التلات', kind: 'word',
              ex_ar: 'التلات، تالت يوم في الأسبوع.', example: { en: 'Today is Tuesday.', ar: 'النهاردة التلات.' } },
            { id: 'wednesday', en: 'Wednesday', ar: 'الأربع', kind: 'word',
              ex_ar: 'الأربع، ونص الأسبوع.', example: { en: 'Today is Wednesday.', ar: 'النهاردة الأربع.' } },
            { id: 'thursday', en: 'Thursday', ar: 'الخميس', kind: 'word',
              ex_ar: 'الخميس، وآخر يوم شغل لناس كتير.', example: { en: 'Today is Thursday.', ar: 'النهاردة الخميس.' } },
            { id: 'friday', en: 'Friday', ar: 'الجمعة', kind: 'word',
              ex_ar: 'الجمعة، يوم الإجازة الأسبوعية في مصر.', example: { en: 'Friday is a good day.', ar: 'الجمعة يوم كويس.' } },
            { id: 'today-saturday', en: 'Today is Saturday.', ar: 'النهاردة السبت', kind: 'sentence',
              ex_ar: 'جملة بتربط اليوم بالتاريخ، وبتتقال كل يوم.', example: { en: 'Today is Saturday, and tomorrow is Sunday.', ar: 'النهاردة السبت، وبكرة الحد.' } },
            { id: 'week-seven', en: 'The week has seven days.', ar: 'الأسبوع فيه سبعة أيام', kind: 'sentence',
              ex_ar: 'معلومة عن الأسبوع، وبنستخدمها في العد.', example: { en: 'The week has seven days, and one day is Friday.', ar: 'الأسبوع فيه سبعة أيام، ويوم منهم الجمعة.' } },
          ]
        },
        {
          id: 'u3l2',
          index: 2,
          title_ar: 'الوقت',
          title_en: 'Time',
          goal_ar: 'تسأل عن الساعة وتقول بتصحى امتى',
          items: [
            { id: 'tomorrow', en: 'tomorrow', ar: 'بكرة', kind: 'word',
              ex_ar: 'بكرة، اليوم اللي بعد النهاردة.', example: { en: 'I study tomorrow.', ar: 'هذاكر بكرة.' } },
            { id: 'yesterday', en: 'yesterday', ar: 'امبارح', kind: 'word',
              ex_ar: 'امبارح، اليوم اللي فات.', example: { en: 'Yesterday is Friday.', ar: 'امبارح كان الجمعة.' } },
            { id: 'morning', en: 'morning', ar: 'الصبح', kind: 'word',
              ex_ar: 'الصبح، من الفجر لحد الضهر تقريبًا.', example: { en: 'I study in the morning.', ar: 'بذاكر الصبح.' } },
            { id: 'evening', en: 'evening', ar: 'المسا', kind: 'word',
              ex_ar: 'المسا، من بعد العصر لحد بداية الليل.', example: { en: 'I study in the evening.', ar: 'بذاكر بالمسا.' } },
            { id: 'night', en: 'night', ar: 'الليل', kind: 'word',
              ex_ar: 'الليل، وقت النوم، وبنقول at night.', example: { en: 'I sleep at night.', ar: 'بنام بالليل.' } },
            { id: 'hour', en: 'hour', ar: 'ساعة', kind: 'word',
              ex_ar: 'ساعة، ٦٠ دقيقة، وبنستخدمها في المواعيد.', example: { en: 'I study one hour every day.', ar: 'بذاكر ساعة كل يوم.' } },
            { id: 'minute', en: 'minute', ar: 'دقيقة', kind: 'word',
              ex_ar: 'دقيقة، و٦٠ دقيقة بتعمل ساعة.', example: { en: 'One minute, please.', ar: 'دقيقة واحدة، لو سمحت.' } },
            { id: 'now', en: 'now', ar: 'دلوقتي', kind: 'word',
              ex_ar: 'دلوقتي، في اللحظة دي بالظبط.', example: { en: 'I am fine now.', ar: 'أنا كويس دلوقتي.' } },
            { id: 'early', en: 'early', ar: 'بدري', kind: 'word',
              ex_ar: 'بدري، قبل الوقت المعتاد.', example: { en: 'I study early.', ar: 'بذاكر بدري.' } },
            { id: 'late', en: 'late', ar: 'متأخر', kind: 'word',
              ex_ar: 'متأخر، بعد الوقت المعتاد.', example: { en: 'I am late, sorry.', ar: 'أنا متأخر، آسف.' } },
            { id: 'what-time', en: 'What time is it?', ar: 'الساعة كام؟', kind: 'sentence',
              ex_ar: 'سؤال عن الساعة، وردّه بيبدأ بـ It is.', example: { en: 'What time is it, Ali?', ar: 'الساعة كام يا علي؟' } },
            { id: 'wake-early', en: 'I wake up early.', ar: 'أنا بصحى بدري', kind: 'sentence',
              ex_ar: 'جملة بتحكي عادة الصحيان بدري.', example: { en: 'I wake up early, and I study English.', ar: 'أنا بصحى بدري، وبذاكر إنجليزي.' } },
          ]
        },
        {
          id: 'u3l3',
          index: 3,
          title_ar: 'الشغل والدراسة',
          title_en: 'Work and study',
          goal_ar: 'تقول بتشتغل إيه أو بتدرس فين',
          items: [
            { id: 'work', en: 'work', ar: 'شغل', kind: 'word',
              ex_ar: 'شغل، اسم أو فعل: الشغل، وأنا بشتغل.', example: { en: 'This is my work.', ar: 'ده شغلي.' } },
            { id: 'office', en: 'office', ar: 'مكتب', kind: 'word',
              ex_ar: 'مكتب، المكان اللي فيه ناس بتشتغل.', example: { en: 'This is my office.', ar: 'ده مكتبي.' } },
            { id: 'teacher', en: 'teacher', ar: 'مدرس', kind: 'word',
              ex_ar: 'مدرس، وبيشتغل في مدرسة أو درس خصوصي.', example: { en: 'My father is a teacher.', ar: 'أبويا مدرس.' } },
            { id: 'student', en: 'student', ar: 'طالب', kind: 'word',
              ex_ar: 'طالب، في مدرسة أو جامعة.', example: { en: 'My brother is a student.', ar: 'أخويا طالب.' } },
            { id: 'doctor', en: 'doctor', ar: 'دكتور', kind: 'word',
              ex_ar: 'دكتور، والكلمة دي للطبيب.', example: { en: 'My mother is a doctor.', ar: 'أمي دكتورة.' } },
            { id: 'engineer', en: 'engineer', ar: 'مهندس', kind: 'word',
              ex_ar: 'مهندس، وبنقولها بـ an مش a قبل الكلمة.', example: { en: 'My father is an engineer.', ar: 'أبويا مهندس.' } },
            { id: 'school', en: 'school', ar: 'مدرسة', kind: 'word',
              ex_ar: 'مدرسة، المكان اللي فيه الطلبة والمدرسين.', example: { en: 'This is my school.', ar: 'دي مدرستي.' } },
            { id: 'book', en: 'book', ar: 'كتاب', kind: 'word',
              ex_ar: 'كتاب، وبنستخدمها للقراية والدراسة.', example: { en: 'This is my book.', ar: 'ده كتابي.' } },
            { id: 'pen', en: 'pen', ar: 'قلم', kind: 'word',
              ex_ar: 'قلم، اللي بنكتب بيه.', example: { en: 'This is my pen.', ar: 'ده قلمي.' } },
            { id: 'i-am-student', en: 'I am a student.', ar: 'أنا طالب', kind: 'sentence',
              ex_ar: 'أول جملة بيعرّف بيها الطالب نفسه.', example: { en: 'I am a student, and my brother is a student.', ar: 'أنا طالب، وأخويا طالب.' } },
            { id: 'father-office', en: 'My father works in an office.', ar: 'أبويا بيشتغل في مكتب', kind: 'sentence',
              ex_ar: 'بتقول شغل حد من عيلتك، وبنستخدم works مع he.', example: { en: 'My father works in an office, and my mother works in a school.', ar: 'أبويا بيشتغل في مكتب، وأمي بتشتغل في مدرسة.' } },
            { id: 'read-book', en: 'I read a book every week.', ar: 'بقرا كتاب كل أسبوع', kind: 'sentence',
              ex_ar: 'جملة عن عادة القراية، وبتنفع تقولها في أي مقابلة.', example: { en: 'I read a book every week, and my sister is a student.', ar: 'بقرا كتاب كل أسبوع، وأختي طالبة.' } },
          ]
        },
        {
          id: 'u3l4',
          index: 4,
          title_ar: 'الروتين اليومي',
          title_en: 'Daily routine',
          goal_ar: 'تحكي يومك من الصحيان للنوم',
          items: [
            { id: 'i-wake-up', en: 'I wake up', ar: 'بصحى', kind: 'phrase',
              ex_ar: 'بصحى، وبنجيب معاها الوقت: بصحى بدري.', example: { en: 'I wake up early and I study.', ar: 'بصحى بدري وبذاكر.' } },
            { id: 'i-go', en: 'I go', ar: 'بروح', kind: 'phrase',
              ex_ar: 'بروح، وبعدها المكان أو الشغل.', example: { en: 'I go to work.', ar: 'بروح الشغل.' } },
            { id: 'i-study', en: 'I study', ar: 'بذاكر', kind: 'phrase',
              ex_ar: 'بذاكر، وبنقولها للدراسة في أي وقت.', example: { en: 'I study English.', ar: 'بذاكر إنجليزي.' } },
            { id: 'i-eat', en: 'I eat', ar: 'باكل', kind: 'phrase',
              ex_ar: 'باكل، وبعدها الأكل على طول.', example: { en: 'I eat bread and cheese.', ar: 'باكل عيش وجبنة.' } },
            { id: 'i-sleep', en: 'I sleep', ar: 'بنام', kind: 'phrase',
              ex_ar: 'بنام، وبنستخدمها مع الوقت كمان.', example: { en: 'I sleep early and I wake up early.', ar: 'بنام بدري وبصحى بدري.' } },
            { id: 'i-work', en: 'I work', ar: 'بشتغل', kind: 'phrase',
              ex_ar: 'بشتغل، وبعدها المكان أو نوع الشغل.', example: { en: 'I work in an office.', ar: 'بشتغل في مكتب.' } },
            { id: 'breakfast', en: 'breakfast', ar: 'فطار', kind: 'word',
              ex_ar: 'فطار، أول أكل في اليوم.', example: { en: 'I eat breakfast.', ar: 'بفطر.' } },
            { id: 'study-english', en: 'I study English every day.', ar: 'بذاكر إنجليزي كل يوم', kind: 'sentence',
              ex_ar: 'جملة عن عادة يومية، وبنستخدم معاها every day.', example: { en: 'I study English every day, and I work every day.', ar: 'بذاكر إنجليزي كل يوم، وبشتغل كل يوم.' } },
            { id: 'eat-breakfast', en: 'I eat breakfast in the morning.', ar: 'بفطر الصبح', kind: 'sentence',
              ex_ar: 'بتقول إمتى بتفطر، وبتيجي مع كلمة الصبح.', example: { en: 'I eat breakfast in the morning, and I go to work.', ar: 'بفطر الصبح، وبروح الشغل.' } },
            { id: 'go-work-eight', en: 'I go to work at eight.', ar: 'بروح الشغل الساعة تمانية', kind: 'sentence',
              ex_ar: 'جملة فيها موعد، وبنستخدم at مع الساعة.', example: { en: 'I go to work at eight, and I study at night.', ar: 'بروح الشغل الساعة تمانية، وبذاكر بالليل.' } },
            { id: 'sleep-early', en: 'I sleep early.', ar: 'بنام بدري', kind: 'sentence',
              ex_ar: 'جملة عن النوم بدري، وبتنفع تقولها لصاحبك.', example: { en: 'I sleep early, and I eat breakfast early.', ar: 'بنام بدري، وبفطر بدري.' } },
          ]
        }
      ]
    },

    /* ===================== الوحدة ٤ ===================== */
    {
      id: 'u4',
      index: 4,
      title_ar: 'السوق والفلوس',
      title_en: 'Shopping and money',
      subtitle_ar: 'المحل والهدوم والمطعم وكلام الشراء',
      level: 'A2',
      lessons: [
        {
          id: 'u4l1',
          index: 1,
          title_ar: 'في المحل',
          title_en: 'At the shop',
          goal_ar: 'تسأل عن السعر وتقول غالي ولا رخيص',
          items: [
            { id: 'shop', en: 'shop', ar: 'محل', kind: 'word',
              ex_ar: 'محل، أي مكان بتبيع حاجة، صغير أو كبير.', example: { en: 'The shop is open.', ar: 'المحل مفتوح.' } },
            { id: 'market', en: 'market', ar: 'سوق', kind: 'word',
              ex_ar: 'سوق، مكان فيه محلات كتير، وبنقولها للسوق الأسبوعي كمان.', example: { en: 'The market is open.', ar: 'السوق مفتوح.' } },
            { id: 'price', en: 'price', ar: 'سعر', kind: 'word',
              ex_ar: 'سعر، وبنستخدمها لما نسأل عن تمن الحاجة.', example: { en: 'The price is good.', ar: 'السعر كويس.' } },
            { id: 'money', en: 'money', ar: 'فلوس', kind: 'word',
              ex_ar: 'فلوس، وبنطلبها بفعل زي محتاج أو عايز.', example: { en: 'I need money.', ar: 'أنا محتاج فلوس.' } },
            { id: 'cheap', en: 'cheap', ar: 'رخيص', kind: 'word',
              ex_ar: 'رخيص، لما الحاجة تمنها قليل.', example: { en: 'This is cheap.', ar: 'دي رخيصة.' } },
            { id: 'expensive', en: 'expensive', ar: 'غالي', kind: 'word',
              ex_ar: 'غالي، وبنجيب معاها too عشان نقول غالي أوي.', example: { en: 'The shop is expensive.', ar: 'المحل غالي.' } },
            { id: 'buy', en: 'buy', ar: 'أشتري', kind: 'word',
              ex_ar: 'أشتري، يعني أدفع فلوس وآخد الحاجة.', example: { en: 'I want to buy bread.', ar: 'عايز أشتري عيش.' } },
            { id: 'sell', en: 'sell', ar: 'أبيع', kind: 'word',
              ex_ar: 'أبيع، عكس أشتري بالظبط.', example: { en: 'I sell bread.', ar: 'أنا ببيع عيش.' } },
            { id: 'pound', en: 'pound', ar: 'جنيه', kind: 'word',
              ex_ar: 'جنيه، عملة مصر، وبنستخدمها في الأسعار.', example: { en: 'One pound, please.', ar: 'جنيه واحد، لو سمحت.' } },
            { id: 'how-much-this', en: 'How much is this?', ar: 'دي بكام؟', kind: 'sentence',
              ex_ar: 'أشهر سؤال في أي محل، وردّه سعر على طول.', example: { en: 'How much is this, please?', ar: 'دي بكام، لو سمحت؟' } },
            { id: 'too-expensive', en: 'It is too expensive.', ar: 'دي غالية أوي', kind: 'sentence',
              ex_ar: 'بتقول إن السعر فوق ميزانيتك من غير ما تزعل حد.', example: { en: 'It is too expensive, sorry.', ar: 'دي غالية أوي، آسف.' } },
            { id: 'want-buy', en: 'I want to buy this.', ar: 'عايز أشتري دا', kind: 'sentence',
              ex_ar: 'جملة بتحدد اللي عايز تشتريه قبل ما تسأل عن السعر.', example: { en: 'I want to buy this, and I have money.', ar: 'عايز أشتري دا، ومعايا فلوس.' } },
          ]
        },
        {
          id: 'u4l2',
          index: 2,
          title_ar: 'الهدوم',
          title_en: 'Clothes',
          goal_ar: 'تسمّي الهدوم وتطلب مقاسك',
          items: [
            { id: 'shirt', en: 'shirt', ar: 'قميص', kind: 'word',
              ex_ar: 'قميص، وبيتلبس فوق أو لوحده.', example: { en: 'This shirt is good.', ar: 'القميص دا كويس.' } },
            { id: 'trousers', en: 'trousers', ar: 'بنطلون', kind: 'word', accept: ['pants'],
              ex_ar: 'بنطلون، والكلمة دي جمع دايمًا، مفيش trouser.', example: { en: 'The trousers are black.', ar: 'البنطلون أسود.' } },
            { id: 'dress', en: 'dress', ar: 'فستان', kind: 'word',
              ex_ar: 'فستان، وبيتلبس في المناسبات غالبًا.', example: { en: 'This dress is good.', ar: 'الفستان دا كويس.' } },
            { id: 'shoes', en: 'shoes', ar: 'جزمة', kind: 'word',
              ex_ar: 'جزمة، والكلمة جمع دايمًا لأنها الاتنين مع بعض.', example: { en: 'The shoes are black.', ar: 'الجزمة سودا.' } },
            { id: 'bag', en: 'bag', ar: 'شنطة', kind: 'word',
              ex_ar: 'شنطة، سواء للشغل أو للسوق.', example: { en: 'This bag is good.', ar: 'الشنطة دي كويسة.' } },
            { id: 'size', en: 'size', ar: 'مقاس', kind: 'word',
              ex_ar: 'مقاس، وأهم كلمة وإنت بتشتري هدوم.', example: { en: 'I want this size.', ar: 'عايز المقاس دا.' } },
            { id: 'big', en: 'big', ar: 'كبير', kind: 'word',
              ex_ar: 'كبير، وبتوصف المقاس أو الحاجة نفسها.', example: { en: 'This shirt is big.', ar: 'القميص دا كبير.' } },
            { id: 'small', en: 'small', ar: 'صغير', kind: 'word',
              ex_ar: 'صغير، عكس big بالظبط.', example: { en: 'This size is small.', ar: 'المقاس دا صغير.' } },
            { id: 'colour', en: 'colour', ar: 'لون', kind: 'word', accept: ['color'],
              ex_ar: 'لون، وبنقولها لما نسأل عن لون حاجة.', example: { en: 'The colour is black.', ar: 'اللون أسود.' } },
            { id: 'black', en: 'black', ar: 'أسود', kind: 'word',
              ex_ar: 'أسود، لون أساسي في الهدوم.', example: { en: 'I want black shoes.', ar: 'عايز جزمة سودا.' } },
            { id: 'bigger-size', en: 'I want a bigger size.', ar: 'عايز مقاس أكبر', kind: 'sentence',
              ex_ar: 'طلب المقاس الأكبر، وبنستخدم bigger مش big.', example: { en: 'I want a bigger size, please.', ar: 'عايز مقاس أكبر، لو سمحت.' } },
            { id: 'shirt-black', en: 'This shirt is black.', ar: 'القميص دا أسود', kind: 'sentence',
              ex_ar: 'بتوصف لون حاجة معينة، وبنستخدم is مع القميص.', example: { en: 'This shirt is black, and the shoes are black.', ar: 'القميص دا أسود، والجزمة سودا.' } },
          ]
        },
        {
          id: 'u4l3',
          index: 3,
          title_ar: 'الطلب والأكل',
          title_en: 'At the restaurant',
          goal_ar: 'تطلب أكل وتطلب الحساب',
          items: [
            { id: 'menu', en: 'menu', ar: 'منيو', kind: 'word',
              ex_ar: 'المنيو، الورقة اللي فيها الأكل والأسعار.', example: { en: 'The menu is on the table.', ar: 'المنيو على الترابيزة.' } },
            { id: 'food', en: 'food', ar: 'أكل', kind: 'word',
              ex_ar: 'أكل بشكل عام، مش طبق معين.', example: { en: 'The food is good.', ar: 'الأكل كويس.' } },
            { id: 'order', en: 'order', ar: 'أطلب', kind: 'word',
              ex_ar: 'أطلب، يعني تقول للجرسون عايز إيه.', example: { en: 'I order rice and fish.', ar: 'بطلب رز وسمك.' } },
            { id: 'waiter', en: 'waiter', ar: 'جرسون', kind: 'word',
              ex_ar: 'الجرسون، اللي بياخد الطلب ويجيب الأكل.', example: { en: 'The waiter is good.', ar: 'الجرسون كويس.' } },
            { id: 'bill', en: 'bill', ar: 'الحساب', kind: 'word',
              ex_ar: 'الحساب، اللي بتدفعه آخر الأكل.', example: { en: 'I want the bill, please.', ar: 'عايز الحساب، لو سمحت.' } },
            { id: 'chicken', en: 'chicken', ar: 'فراخ', kind: 'word',
              ex_ar: 'فراخ، وطبق مشهور في أي مطعم.', example: { en: 'I want chicken and rice.', ar: 'عايز فراخ ورز.' } },
            { id: 'meat', en: 'meat', ar: 'لحمة', kind: 'word',
              ex_ar: 'لحمة، والكلمة دي عامة لأي لحم.', example: { en: 'I want meat and rice.', ar: 'عايز لحمة ورز.' } },
            { id: 'fish', en: 'fish', ar: 'سمك', kind: 'word',
              ex_ar: 'سمك، وبيتقدم مشوي أو مقلي.', example: { en: 'I want fish, please.', ar: 'عايز سمك، لو سمحت.' } },
            { id: 'juice', en: 'juice', ar: 'عصير', kind: 'word',
              ex_ar: 'عصير، وبيبقى بارد غالبًا.', example: { en: 'I want juice, please.', ar: 'عايز عصير، لو سمحت.' } },
            { id: 'delicious', en: 'delicious', ar: 'لذيذ', kind: 'word',
              ex_ar: 'لذيذ، وبتتقال بعد أول لقمة.', example: { en: 'The food is delicious.', ar: 'الأكل لذيذ.' } },
            { id: 'see-menu', en: 'Can I see the menu?', ar: 'ممكن أشوف المنيو؟', kind: 'sentence',
              ex_ar: 'طلب مؤدب تشوف المنيو قبل ما تطلب.', example: { en: 'Can I see the menu, please?', ar: 'ممكن أشوف المنيو، لو سمحت؟' } },
            { id: 'bill-please', en: 'The bill, please.', ar: 'الحساب لو سمحت', kind: 'sentence',
              ex_ar: 'أشهر جملة آخر الأكل، وبتتقال للجرسون.', example: { en: 'The bill, please, and thank you.', ar: 'الحساب لو سمحت، وشكراً.' } },
          ]
        },
        {
          id: 'u4l4',
          index: 4,
          title_ar: 'كلام الشراء',
          title_en: 'Shopping talk',
          goal_ar: 'تسأل عن الخصم وتدفع كاش ولا كارت',
          items: [
            { id: 'how-much', en: 'how much?', ar: 'بكام؟', kind: 'phrase',
              ex_ar: 'سؤال عن السعر باختصار، من غير جملة كاملة.', example: { en: 'How much, please?', ar: 'بكام، لو سمحت؟' } },
            { id: 'would-like', en: 'I would like', ar: 'أحب آخد', kind: 'phrase',
              ex_ar: 'أحب آخد، أرقى من I want في المحل والمطعم.', example: { en: 'I would like this bag.', ar: 'أحب آخد الشنطة دي.' } },
            { id: 'card', en: 'card', ar: 'كارت', kind: 'word',
              ex_ar: 'كارت، وبنقول by card لما تدفع بالفيزا.', example: { en: 'I want to pay by card.', ar: 'عايز أدفع بالكارت.' } },
            { id: 'cash', en: 'cash', ar: 'كاش', kind: 'word',
              ex_ar: 'كاش، فلوس في الإيد من غير كارت.', example: { en: 'I have cash.', ar: 'معايا كاش.' } },
            { id: 'discount', en: 'discount', ar: 'خصم', kind: 'word',
              ex_ar: 'خصم، لما السعر ينزل عن الأصلي.', example: { en: 'I want a discount.', ar: 'عايز خصم.' } },
            { id: 'receipt', en: 'receipt', ar: 'فاتورة', kind: 'word',
              ex_ar: 'فاتورة، الورقة اللي بتثبت إنك اشتريت.', example: { en: 'I need the receipt.', ar: 'محتاج الفاتورة.' } },
            { id: 'have-bigger', en: 'Do you have a bigger size?', ar: 'عندك مقاس أكبر؟', kind: 'sentence',
              ex_ar: 'سؤال مهم في محل الهدوم لما المقاس يضيّق.', example: { en: 'Do you have a bigger size, please?', ar: 'عندك مقاس أكبر، لو سمحت؟' } },
            { id: 'pay-card', en: 'Can I pay by card?', ar: 'ممكن أدفع بالكارت؟', kind: 'sentence',
              ex_ar: 'سؤال مؤدب قبل ما تطلع الكارت.', example: { en: 'Can I pay by card, please?', ar: 'ممكن أدفع بالكارت، لو سمحت؟' } },
            { id: 'any-discount', en: 'Is there a discount?', ar: 'في خصم؟', kind: 'sentence',
              ex_ar: 'سؤال عن الخصم، وبيتقال قبل الدفع.', example: { en: 'Is there a discount, please?', ar: 'في خصم، لو سمحت؟' } },
            { id: 'pay-cash', en: 'I will pay cash.', ar: 'هدفع كاش', kind: 'sentence',
              ex_ar: 'بتقول إزاي هتدفع، وبتنفع في السوق أكتر من المحل.', example: { en: 'I will pay cash, thank you.', ar: 'هدفع كاش، شكراً.' } },
            { id: 'my-receipt', en: 'This is my receipt.', ar: 'دي الفاتورة', kind: 'sentence',
              ex_ar: 'بتوري الفاتورة لو حد طلبها منك.', example: { en: 'This is my receipt, and this is my bag.', ar: 'دي الفاتورة، ودي الشنطة.' } },
          ]
        }
      ]
    },

    /* ===================== الوحدة ٥ ===================== */
    {
      id: 'u5',
      index: 5,
      title_ar: 'المواصلات والسفر',
      title_en: 'Transport and travel',
      subtitle_ar: 'المواصلات والسؤال عن الطريق والسفر والفندق',
      level: 'B1',
      lessons: [
        {
          id: 'u5l1',
          index: 1,
          title_ar: 'المواصلات',
          title_en: 'Transport',
          goal_ar: 'تسمّي المواصلات وتقول بتروح إزاي',
          items: [
            { id: 'car', en: 'car', ar: 'عربية', kind: 'word',
              ex_ar: 'عربية، والكلمة دي للعربية الخاصة مش الأتوبيس.', example: { en: 'My car is black.', ar: 'عربيتي سودا.' } },
            { id: 'bus', en: 'bus', ar: 'أتوبيس', kind: 'word',
              ex_ar: 'أتوبيس، وبنجيب معاها by لما تقول بتروح إزاي.', example: { en: 'I go by bus.', ar: 'بروح بالأتوبيس.' } },
            { id: 'train', en: 'train', ar: 'قطار', kind: 'word',
              ex_ar: 'قطار، وبنستخدمه للسفر بين المدن.', example: { en: 'The train is late.', ar: 'القطار متأخر.' } },
            { id: 'taxi', en: 'taxi', ar: 'تاكسي', kind: 'word',
              ex_ar: 'تاكسي، وبنطلبه لما نكون مستعجلين.', example: { en: 'I want a taxi, please.', ar: 'عايز تاكسي، لو سمحت.' } },
            { id: 'plane', en: 'plane', ar: 'طيارة', kind: 'word',
              ex_ar: 'طيارة، وبنسافر بيها بين البلاد.', example: { en: 'The plane is late.', ar: 'الطيارة متأخرة.' } },
            { id: 'ticket', en: 'ticket', ar: 'تذكرة', kind: 'word',
              ex_ar: 'تذكرة، وبنشتريها قبل الرحلة.', example: { en: 'I want a ticket, please.', ar: 'عايز تذكرة، لو سمحت.' } },
            { id: 'station', en: 'station', ar: 'محطة', kind: 'word',
              ex_ar: 'محطة، مكان ما القطر أو الأتوبيس بيقف.', example: { en: 'The station is near.', ar: 'المحطة قريبة.' } },
            { id: 'airport', en: 'airport', ar: 'مطار', kind: 'word',
              ex_ar: 'مطار، مكان الطيارات، وبنسافر منه.', example: { en: 'The airport is near.', ar: 'المطار قريب.' } },
            { id: 'drive', en: 'drive', ar: 'أسوق', kind: 'word',
              ex_ar: 'أسوق، يعني أنا اللي ماسك العربية.', example: { en: 'I drive to work.', ar: 'بسوق للشغل.' } },
            { id: 'walk', en: 'walk', ar: 'أتمشى', kind: 'word',
              ex_ar: 'أتمشى، الحركة على رجليّ، مش بالعربية.', example: { en: 'I walk to work.', ar: 'بروح الشغل مشي.' } },
            { id: 'by-bus', en: 'I go to work by bus.', ar: 'بروح الشغل بالأتوبيس', kind: 'sentence',
              ex_ar: 'بتقول مواصلاتك اليومية، وبنستخدم by قبل الوسيلة.', example: { en: 'I go to work by bus, and I go by train.', ar: 'بروح الشغل بالأتوبيس، وبروح بالقطار.' } },
            { id: 'where-station', en: 'Where is the station?', ar: 'المحطة فين؟', kind: 'sentence',
              ex_ar: 'سؤال مهم وإنت في بلد مش عارفها.', example: { en: 'Where is the station, please?', ar: 'المحطة فين، لو سمحت؟' } },
          ]
        },
        {
          id: 'u5l2',
          index: 2,
          title_ar: 'السؤال عن الطريق',
          title_en: 'Asking the way',
          goal_ar: 'تسأل عن مكان وتفهم شمال ويمين',
          items: [
            { id: 'where', en: 'where', ar: 'فين', kind: 'word',
              ex_ar: 'فين، وبتيجي في أول السؤال.', example: { en: 'Where is the airport?', ar: 'المطار فين؟' } },
            { id: 'here', en: 'here', ar: 'هنا', kind: 'word',
              ex_ar: 'هنا، المكان اللي إنت واقف فيه.', example: { en: 'The station is here.', ar: 'المحطة هنا.' } },
            { id: 'there', en: 'there', ar: 'هناك', kind: 'word',
              ex_ar: 'هناك، مكان بعيد شوية عنك.', example: { en: 'The airport is there.', ar: 'المطار هناك.' } },
            { id: 'left', en: 'left', ar: 'شمال', kind: 'word',
              ex_ar: 'شمال، وبنستخدمها في وصف الطريق.', example: { en: 'Turn left, please.', ar: 'خد شمال، لو سمحت.' } },
            { id: 'right', en: 'right', ar: 'يمين', kind: 'word',
              ex_ar: 'يمين، عكس شمال.', example: { en: 'Turn right, please.', ar: 'خد يمين، لو سمحت.' } },
            { id: 'straight', en: 'straight', ar: 'على طول', kind: 'word',
              ex_ar: 'على طول، يعني كمّل من غير ما تلف.', example: { en: 'Go straight, please.', ar: 'كمّل على طول، لو سمحت.' } },
            { id: 'near', en: 'near', ar: 'قريب', kind: 'word',
              ex_ar: 'قريب، مسافة صغيرة.', example: { en: 'The hotel is near.', ar: 'الفندق قريب.' } },
            { id: 'far', en: 'far', ar: 'بعيد', kind: 'word',
              ex_ar: 'بعيد، مسافة كبيرة.', example: { en: 'The airport is far.', ar: 'المطار بعيد.' } },
            { id: 'street', en: 'street', ar: 'شارع', kind: 'word',
              ex_ar: 'شارع، وبنستخدمها في العنوان.', example: { en: 'This street is good.', ar: 'الشارع دا كويس.' } },
            { id: 'address', en: 'address', ar: 'عنوان', kind: 'word',
              ex_ar: 'عنوان، اللي بيكتب فيه الشارع والرقم.', example: { en: 'This is my address.', ar: 'ده عنواني.' } },
            { id: 'turn-left', en: 'Turn left.', ar: 'خد شمال', kind: 'sentence',
              ex_ar: 'أمر مؤدب في الطريق، وبنستخدمه مع السواق.', example: { en: 'Turn left, and go straight.', ar: 'خد شمال، وكمّل على طول.' } },
            { id: 'near-airport', en: 'It is near the airport.', ar: 'قريب من المطار', kind: 'sentence',
              ex_ar: 'بتقول إن المكان قريب من حاجة معروفة.', example: { en: 'It is near the airport, and the hotel is near.', ar: 'قريب من المطار، والفندق قريب.' } },
          ]
        },
        {
          id: 'u5l3',
          index: 3,
          title_ar: 'السفر',
          title_en: 'Travel',
          goal_ar: 'تتكلم عن رحلة وحجز وفندق',
          items: [
            { id: 'travel', en: 'travel', ar: 'سفر', kind: 'word',
              ex_ar: 'سفر، وبتنفع للكلام عن الرحلات عمومًا.', example: { en: 'I want to travel.', ar: 'عايز أسافر.' } },
            { id: 'trip', en: 'trip', ar: 'رحلة', kind: 'word',
              ex_ar: 'رحلة، من أول ما تسافر لحد ما ترجع.', example: { en: 'This trip is good.', ar: 'الرحلة دي كويسة.' } },
            { id: 'hotel', en: 'hotel', ar: 'فندق', kind: 'word',
              ex_ar: 'فندق، اللي بتنام فيه وإنت مسافر.', example: { en: 'This hotel is good.', ar: 'الفندق دا كويس.' } },
            { id: 'passport', en: 'passport', ar: 'جواز سفر', kind: 'word',
              ex_ar: 'جواز السفر، لازم في أي سفر برّه البلد.', example: { en: 'This is my passport.', ar: 'ده جواز سفري.' } },
            { id: 'luggage', en: 'luggage', ar: 'شنطة السفر', kind: 'word',
              ex_ar: 'شنطة السفر، وبتشيل هدومك في الرحلة.', example: { en: 'This is my luggage.', ar: 'دي شنطة سفري.' } },
            { id: 'arrive', en: 'arrive', ar: 'أوصل', kind: 'word',
              ex_ar: 'أوصل، يعني توصل المكان.', example: { en: 'I arrive at eight.', ar: 'أوصل الساعة تمانية.' } },
            { id: 'leave', en: 'leave', ar: 'أمشي', kind: 'word',
              ex_ar: 'أسيب المكان وأمشي، أو أسافر من بلد لبلد.', example: { en: 'I leave at eight.', ar: 'أمشي الساعة تمانية.' } },
            { id: 'country', en: 'country', ar: 'بلد', kind: 'word',
              ex_ar: 'بلد، وبنسافر لبلد تاني.', example: { en: 'Egypt is a good country.', ar: 'مصر بلد كويس.' } },
            { id: 'visit', en: 'visit', ar: 'أزور', kind: 'word',
              ex_ar: 'أزور، يعني تروح تشوف حد أو مكان.', example: { en: 'I visit Egypt.', ar: 'أزور مصر.' } },
            { id: 'ticket-cairo', en: 'I want a ticket to Cairo.', ar: 'عايز تذكرة للقاهرة', kind: 'sentence',
              ex_ar: 'جملة طلب تذكرة، وبتحدد الوجهة.', example: { en: 'I want a ticket to Cairo, please.', ar: 'عايز تذكرة للقاهرة، لو سمحت.' } },
            { id: 'arrive-tomorrow', en: 'I arrive tomorrow.', ar: 'أوصل بكرة', kind: 'sentence',
              ex_ar: 'بتقول موعد وصولك، وبتنفع في التليفون.', example: { en: 'I arrive tomorrow, and I leave on Friday.', ar: 'أوصل بكرة، وأسافر يوم الجمعة.' } },
            { id: 'leave-friday', en: 'I leave on Friday.', ar: 'أسافر يوم الجمعة', kind: 'sentence',
              ex_ar: 'بتقول يوم السفر، وبنستخدم on مع الأيام.', example: { en: 'I leave on Friday, and I arrive tomorrow.', ar: 'أسافر يوم الجمعة، وأوصل بكرة.' } },
          ]
        },
        {
          id: 'u5l4',
          index: 4,
          title_ar: 'في الفندق',
          title_en: 'At the hotel',
          goal_ar: 'تعمل حجز وتسأل عن الفطار والواي فاي',
          items: [
            { id: 'key', en: 'key', ar: 'مفتاح', kind: 'word',
              ex_ar: 'مفتاح، اللي بتفتح بيه الباب.', example: { en: 'This is my key.', ar: 'ده مفتاحي.' } },
            { id: 'floor', en: 'floor', ar: 'دور', kind: 'word',
              ex_ar: 'دور في العمارة أو الفندق.', example: { en: 'My room is on the first floor.', ar: 'أوضتي في الدور الأول.' } },
            { id: 'elevator', en: 'elevator', ar: 'أسانسير', kind: 'word', accept: ['lift'],
              ex_ar: 'أسانسير، بيرفعك للدور اللي فوق.', example: { en: 'The elevator is near.', ar: 'الأسانسير قريب.' } },
            { id: 'reservation', en: 'reservation', ar: 'حجز', kind: 'word',
              ex_ar: 'حجز، بتحجزه قبل ما تروح.', example: { en: 'This is my reservation.', ar: 'ده حجزي.' } },
            { id: 'guest', en: 'guest', ar: 'ضيف', kind: 'word',
              ex_ar: 'ضيف، حد جاي عندك أو في الفندق.', example: { en: 'The guest is here.', ar: 'الضيف هنا.' } },
            { id: 'service', en: 'service', ar: 'خدمة', kind: 'word',
              ex_ar: 'خدمة، اللي بتتقدم لك في الفندق أو المطعم.', example: { en: 'The service is good.', ar: 'الخدمة كويسة.' } },
            { id: 'wifi', en: 'wifi', ar: 'واي فاي', kind: 'word', accept: ['wi-fi', 'wi fi'],
              ex_ar: 'واي فاي، الإنترنت اللاسلكي.', example: { en: 'The wifi is good.', ar: 'الواي فاي كويس.' } },
            { id: 'price-per-night', en: 'price per night', ar: 'سعر الليلة', kind: 'phrase',
              ex_ar: 'سعر الليلة، أهم رقم في الفندق.', example: { en: 'The price per night is good.', ar: 'سعر الليلة كويس.' } },
            { id: 'have-reservation', en: 'I have a reservation.', ar: 'عندي حجز', kind: 'sentence',
              ex_ar: 'أول جملة بتقولها على استقبال الفندق.', example: { en: 'I have a reservation, thank you.', ar: 'عندي حجز، شكراً.' } },
            { id: 'key-on-table', en: 'The key is on the table.', ar: 'المفتاح على الترابيزة', kind: 'sentence',
              ex_ar: 'بتقول مكان المفتاح، وبتنفع تسأل عنه.', example: { en: 'The key is on the table, and the cup is on the table.', ar: 'المفتاح على الترابيزة، والكوباية على الترابيزة.' } },
            { id: 'breakfast-included', en: 'Is breakfast included?', ar: 'الفطار مشمول؟', kind: 'sentence',
              ex_ar: 'سؤال مهم في الفندق قبل ما تحجز.', example: { en: 'Is breakfast included, please?', ar: 'الفطار مشمول، لو سمحت؟' } },
            { id: 'third-floor', en: 'My room is on the third floor.', ar: 'أوضتي في الدور التالت', kind: 'sentence',
              ex_ar: 'بتقول دور أوضتك، وبنستخدم on مع الدور.', example: { en: 'My room is on the third floor, and the elevator is near.', ar: 'أوضتي في الدور التالت، والأسانسير قريب.' } },
          ]
        }
      ]
    }
  ]
};
CURRICULUM;

/* =====================================================================
   الدروس الإضافية (الدرس ٥ لكل وحدة) + شرح قاعدة لكل درس
   ===================================================================== */

const LESSON_TIPS = {
  'u1l1': 'التحيات بنستخدمها حسب الوقت: hello في أي وقت، good morning قبل الضهر، good evening بعد المغرب.\ngoodbye لما تمشي، وplease في الطلب، وthank you في الشكر.\nمثال من الدرس: Good morning, Ali. / Thank you very much.\nخلي بالك: الرد على thank you بيبقى you are welcome.',
  'u1l2': 'بنعرّف بنفسنا بـ my name is أو I am، والاسم بييجي بعدهم على طول.\nmy مع اسمك، وyour مع اللي قدامك.\nمثال من الدرس: My name is Ali. / I am from Egypt.\nالسؤال عن الحال How are you? والرد I am fine, thank you.',
  'u1l3': 'الأرقام من one لعشرة بنحفظها بالترتيب، والاسم بعد الرقم بيبقى جمع.\nالسؤال عن العدد بيبدأ بـ How many.\nمثال من الدرس: I have two brothers. / How many books?\nمفيش a قبل الرقم لما تقول كمية: two books مش a two books.',
  'u1l4': 'أفراد العيلة بنقولهم بالاسم: mother, father, brother, sister.\nمع العيلة بنستخدم my: my mother, my family.\nمثال من الدرس: This is my mother. / I have one sister.\nالوصف بييجي بعد is: my family is big.',
  'u1l5': 'اللون بييجي قبل الاسم أو بعد is: a red car / the car is red.\nnew وold بيوصفوا الحاجة، ومش بنضيف s للصفة.\nمثال من الدرس: The car is red. / This is my bag.\nبنقول a قبل الصفة: a new bag، مش new bag لوحدها.',
  'u2l1': 'كل أوضة ليها اسمها: kitchen, bathroom, bedroom.\na قبل الحرف الساكن (a room)، وan قبل المتحرك (an office).\nمثال من الدرس: This is my room. / The door is open.\nالجمع بضيف s: rooms, doors, windows.',
  'u2l2': 'الأكل والشرب اللي مش بنعده (water, bread, milk) مالوش a ولا جمع.\nلو عايز كمية: a cup of tea أو a glass of water.\nمثال من الدرس: I drink tea. / I want water, please.\nالصفة بعد is: the bread is fresh.',
  'u2l3': 'أدوات الأكل: plate, cup, spoon, fork, knife، والجمع بضيف s.\nالطلب المؤدب بيبدأ بـ Can I have وبينتهي بـ please.\nمثال من الدرس: Can I have a cup of tea? / I am hungry.\nبنقول I am hungry مش I have hungry.',
  'u2l4': 'I want عايز وI need محتاج، وبعدهم الحاجة على طول.\nالصفات عكس بعض: open/closed وclean/dirty.\nمثال من الدرس: I want a cup of water. / The window is closed.\nالسؤال عن المكان: Where is the kitchen?',
  'u2l5': 'في المطعم: menu, waiter, bill، والطلب بـ I will have.\nspicy حرّاق وsweet مسكّر، وtip البقشيش.\nمثال من الدرس: I will have soup. / Can we pay, please?\nبنقول Can we pay مش Can we paying.',
  'u3l1': 'أيام الأسبوع بتبدأ بحرف كبير: Saturday, Sunday, Monday.\nاليوم اللي إحنا فيه today، والأسبوع week.\nمثال من الدرس: Today is Saturday. / The week has seven days.\nبنقول on Saturday مش in Saturday.',
  'u3l2': 'السؤال عن الساعة: What time is it? والرد It is seven.\nmorning قبل الضهر، evening بعد العصر، night بالليل.\nمثال من الدرس: I wake up early. / What time is it?\nearly بدري وlate متأخر، وبنقول at seven مع الساعة.',
  'u3l3': 'a قبل الوظيفة (a teacher) وan قبل المتحرك (an engineer).\nمع he وshe وit الفعل بياخد s: my father works.\nمثال من الدرس: I am a student. / My father works in an office.\nبنقول work in an office مش work at office.',
  'u3l4': 'بنحكي اليوم بالترتيب: I wake up, I eat breakfast, I go to work.\nبنقول I go to work، مش I go work.\nمثال من الدرس: I study English every day. / I sleep early.\nكل يوم = every day، ومش بنقول every days.',
  'u3l5': 'كلمات الشغل: boss, colleague, salary, task, report.\nbusy مشغول وfree فاضي، وbreak الاستراحة.\nمثال من الدرس: Send me an email. / My boss is in a meeting.\nالمواعيد: at 9، on Sunday، in May.',
  'u4l1': 'السؤال عن السعر: How much is this? والرد It is ten pounds.\ncheap رخيص وexpensive غالي، وbuy بتشتري وsell بتبيع.\nمثال من الدرس: It is too expensive. / I want to buy this.\nبنقول How much مش How many مع الفلوس.',
  'u4l2': 'الهدوم اللي بتيجي جمع: trousers, shoes، والقطعة الواحدة a shirt أو a dress.\nsize المقاس وcolour اللون.\nمثال من الدرس: I want a bigger size. / This shirt is black.\nاللون بييجي بعد is: the shirt is black.',
  'u4l3': 'في المطعم بنبدأ بـ Can I see the menu? وبعدين I would like.\nآخر الأكل بنقول The bill, please.\nمثال من الدرس: Can I see the menu? / The bill, please.\ndelicious لذيذ، وorder يعني يطلب.',
  'u4l4': 'I would like أرقى من I want، وبعدها الحاجة على طول.\nالدفع cash كاش أو by card بالكارت، والفاتورة receipt.\nمثال من الدرس: Can I pay by card? / Is there a discount?\nبنقول by card مش with card.',
  'u4l5': 'save بيوفّر، وborrow بيستلف (أنا اللي باخد)، وlend بيسلّف (أنا اللي بدي).\naccount الحساب وwallet المحفظة، وcost يكلّف.\nمثال من الدرس: I save money every month. / The bank is closed.\nبنقول The bank is closed مش The bank is close.',
  'u5l1': 'بنقول by bus / by car / by train من غير a.\nلكن المشي on foot، مش by foot.\nمثال من الدرس: I go to work by bus. / Where is the station?\nstation المحطة وairport المطار.',
  'u5l2': 'السؤال عن المكان: Where is …? والرد It is near / far.\nالاتجاهات: turn right يمين، turn left شمال، go straight على طول.\nمثال من الدرس: Turn left. / It is near the airport.\nبنقول on the left مش in the left.',
  'u5l3': 'passport الجواز، luggage الشنط، hotel الفندق.\narrive توصل، leave تمشي، visit تزور.\nمثال من الدرس: I arrive tomorrow. / I leave on Friday.\nبنقول arrive in Cairo مش arrive to Cairo.',
  'u5l4': 'في الفندق: reservation الحجز، key المفتاح، floor الدور، elevator الأسانسير.\nالسؤال المهم: Is breakfast included?\nمثال من الدرس: I have a reservation. / The key is on the table.\nبنقول on the third floor مش in the third floor.',
  'u5l5': 'أنواع الأوض: single room لفرد، double room لفردين.\ncheck in عند الوصول، وcheck out عند المشي.\nمثال من الدرس: I want a quiet room. / Can I have a towel?\nبنقول a quiet room، والصفة قبل الاسم.',
};

const EXTRA_LESSONS = {
  u1: [{
    id: 'u1l5', index: 5, title_ar: 'الألوان والوصف', title_en: 'Colours and describing',
    goal_ar: 'توصف حاجة بلونها وحجمها',
    items: [
            { id: 'red', en: 'red', ar: 'أحمر', kind: 'word',
              ex_ar: 'لون أساسي، وبنحطه قبل الاسم: a red car.', example: { en: 'The car is red.', ar: 'العربية حمرا.' } },
            { id: 'blue', en: 'blue', ar: 'أزرق', kind: 'word',
              ex_ar: 'لون السما والبحر.', example: { en: 'My bag is blue.', ar: 'شنطتي زرقا.' } },
            { id: 'green', en: 'green', ar: 'أخضر', kind: 'word',
              ex_ar: 'لون الشجر، وبيتقابل في إشارة المرور.', example: { en: 'The door is green.', ar: 'الباب أخضر.' } },
            { id: 'orange', en: 'orange', ar: 'برتقالي', kind: 'word',
              ex_ar: 'لون بين الأحمر والأصفر، واسم الفاكهة نفسها.', example: { en: 'The orange is orange.', ar: 'البرتقانة لونها برتقالي.' } },
            { id: 'pink', en: 'pink', ar: 'وردي', kind: 'word',
              ex_ar: 'لون فاتح بين الأحمر والأبيض.', example: { en: 'Her dress is pink.', ar: 'فستانها وردي.' } },
            { id: 'brown', en: 'brown', ar: 'بني', kind: 'word',
              ex_ar: 'لون الخشب والشوكولاتة.', example: { en: 'My shoes are brown.', ar: 'جزماي بني.' } },
            { id: 'yellow', en: 'yellow', ar: 'أصفر', kind: 'word',
              ex_ar: 'لون الشمس والليمون.', example: { en: 'The sun is yellow.', ar: 'الشمس صفرا.' } },
            { id: 'white', en: 'white', ar: 'أبيض', kind: 'word',
              ex_ar: 'لون اللبن والورق.', example: { en: 'My shirt is white.', ar: 'قميصي أبيض.' } },
            { id: 'new', en: 'new', ar: 'جديد', kind: 'word',
              ex_ar: 'عكس old، وبنقولها للحاجات اللي لسه جايبها.', example: { en: 'This phone is new.', ar: 'الموبايل ده جديد.' } },
            { id: 'old', en: 'old', ar: 'قديم', kind: 'word',
              ex_ar: 'عكس new، وبتيجي كمان مع السن.', example: { en: 'My car is old.', ar: 'عربيتي قديمة.' } },
            { id: 'this-is-my-bag', en: 'This is my bag.', ar: 'دي شنطتي', kind: 'sentence',
              ex_ar: 'بنعرّف حد على حاجة بتاعتك.', example: { en: 'This is my bag, and that is yours.', ar: 'دي شنطتي، ودي بتاعتك.' } },
            { id: 'the-car-is-red', en: 'The car is red.', ar: 'العربية حمرا', kind: 'sentence',
              ex_ar: 'وصف بلون: بنقول الحاجة + is + اللون.', example: { en: 'The car is red and new.', ar: 'العربية حمرا وجديدة.' } }
    ]
  }],
  u2: [{
    id: 'u2l5', index: 5, title_ar: 'في المطعم', title_en: 'At the restaurant',
    goal_ar: 'تطلب أكل في مطعم وتطلب الحساب',
    items: [
            { id: 'salad', en: 'salad', ar: 'سلطة', kind: 'word',
              ex_ar: 'طبق بارد من خضار، وبييجي قبل الأكل.', example: { en: 'I want a salad, please.', ar: 'عايز سلطة لو سمحت.' } },
            { id: 'soup', en: 'soup', ar: 'شوربة', kind: 'word',
              ex_ar: 'أول طبق ساخن في المطعم.', example: { en: 'The soup is hot.', ar: 'الشوربة سخنة.' } },
            { id: 'dessert', en: 'dessert', ar: 'حلو', kind: 'word',
              ex_ar: 'اللي بناكلها بعد الأكل الأساسي.', example: { en: 'Do you have dessert?', ar: 'عندكم حلو؟' } },
            { id: 'drink', en: 'drink', ar: 'مشروب', kind: 'word',
              ex_ar: 'أي حاجة بنشربها، أو فعل الشرب.', example: { en: 'What drink do you want?', ar: 'عايز تشرب إيه؟' } },
            { id: 'spicy', en: 'spicy', ar: 'حرّاق', kind: 'word',
              ex_ar: 'وصف للأكل اللي فيه شطة كتير.', example: { en: 'This food is spicy.', ar: 'الأكل ده حرّاق.' } },
            { id: 'sweet', en: 'sweet', ar: 'مسكّر', kind: 'word',
              ex_ar: 'طعم السكر، وبنقولها على الحلويات.', example: { en: 'The tea is too sweet.', ar: 'الشاي مسكّر أوي.' } },
            { id: 'napkin', en: 'napkin', ar: 'مناديل', kind: 'word',
              ex_ar: 'الورق اللي بنمسح بيه إيدينا.', example: { en: 'Can I have a napkin?', ar: 'ممكن منديل؟' } },
            { id: 'tip', en: 'tip', ar: 'بقشيش', kind: 'word',
              ex_ar: 'فلوس زيادة بنسيبها للويتر.', example: { en: 'Here is the tip.', ar: 'اتفضل البقشيش.' } },
            { id: 'ill-have-soup', en: 'I will have soup.', ar: 'هاخد شوربة', kind: 'sentence',
              ex_ar: 'طريقة مؤدبة لطلب طبق.', example: { en: 'I will have soup and salad.', ar: 'هاخد شوربة وسلطة.' } },
            { id: 'can-we-pay', en: 'Can we pay, please?', ar: 'ممكن نحاسب لو سمحت؟', kind: 'sentence',
              ex_ar: 'طلب الحساب بعد الأكل.', example: { en: 'Can we pay, please? We are late.', ar: 'ممكن نحاسب لو سمحت؟ إحنا متأخرين.' } },
            { id: 'the-food-is-delicious', en: 'The food is delicious.', ar: 'الأكل لذيذ', kind: 'sentence',
              ex_ar: 'مدح الأكل بعد ما تاكل.', example: { en: 'The food is delicious here.', ar: 'الأكل هنا لذيذ.' } }
    ]
  }],
  u3: [{
    id: 'u3l5', index: 5, title_ar: 'في الشغل', title_en: 'At work',
    goal_ar: 'تتكلم عن شغلك ومهامك',
    items: [
            { id: 'computer', en: 'computer', ar: 'كمبيوتر', kind: 'word',
              ex_ar: 'الجهاز اللي بنشتغل عليه في المكتب.', example: { en: 'My computer is new.', ar: 'الكمبيوتر بتاعي جديد.' } },
            { id: 'email', en: 'email', ar: 'إيميل', kind: 'word',
              ex_ar: 'رسالة بنبعتها على النت.', example: { en: 'I send an email every day.', ar: 'ببعت إيميل كل يوم.' } },
            { id: 'boss', en: 'boss', ar: 'المدير', kind: 'word',
              ex_ar: 'اللي مسؤول عنك في الشغل.', example: { en: 'My boss is busy.', ar: 'المدير مشغول.' } },
            { id: 'colleague', en: 'colleague', ar: 'زميل', kind: 'word',
              ex_ar: 'اللي بيشتغل معاك في نفس المكان.', example: { en: 'My colleague is friendly.', ar: 'زميلي ودود.' } },
            { id: 'salary', en: 'salary', ar: 'راتب', kind: 'word',
              ex_ar: 'الفلوس اللي بتاخدها كل شهر من الشغل.', example: { en: 'My salary is good.', ar: 'راتبي كويس.' } },
            { id: 'busy', en: 'busy', ar: 'مشغول', kind: 'word',
              ex_ar: 'عندك شغل كتير ومش فاضي.', example: { en: 'I am busy now.', ar: 'أنا مشغول دلوقتي.' } },
            { id: 'free', en: 'free', ar: 'فاضي', kind: 'word',
              ex_ar: 'عكس busy، ومعناها كمان مجاني.', example: { en: 'Are you free today?', ar: 'إنت فاضي النهاردة؟' } },
            { id: 'break', en: 'break', ar: 'استراحة', kind: 'word',
              ex_ar: 'وقفة قصيرة وسط الشغل.', example: { en: 'I take a break at twelve.', ar: 'باخد استراحة الساعة اتناشر.' } },
            { id: 'task', en: 'task', ar: 'مهمة', kind: 'word',
              ex_ar: 'حاجة محددة مطلوب منك تعملها.', example: { en: 'This task is easy.', ar: 'المهمة دي سهلة.' } },
            { id: 'report', en: 'report', ar: 'تقرير', kind: 'word',
              ex_ar: 'ملف فيه نتايج شغلك.', example: { en: 'I write a report every week.', ar: 'بكتب تقرير كل أسبوع.' } },
            { id: 'send-email', en: 'Send me an email.', ar: 'ابعتلي إيميل', kind: 'sentence',
              ex_ar: 'طلب شغل شائع بين الزمايل.', example: { en: 'Send me an email today.', ar: 'ابعتلي إيميل النهاردة.' } },
            { id: 'boss-in-meeting', en: 'My boss is in a meeting.', ar: 'المدير في اجتماع', kind: 'sentence',
              ex_ar: 'بتقولها لما حد يسأل عن المدير.', example: { en: 'My boss is in a meeting now.', ar: 'المدير في اجتماع دلوقتي.' } }
    ]
  }],
  u4: [{
    id: 'u4l5', index: 5, title_ar: 'البنك والفلوس', title_en: 'Money and the bank',
    goal_ar: 'تتعامل مع البنك والفلوس',
    items: [
            { id: 'bank', en: 'bank', ar: 'بنك', kind: 'word',
              ex_ar: 'المكان اللي بنحفظ فيه فلوسنا.', example: { en: 'The bank is near.', ar: 'البنك قريب.' } },
            { id: 'coin', en: 'coin', ar: 'عملة معدنية', kind: 'word',
              ex_ar: 'فلوس معدنية صغيرة.', example: { en: 'I have one coin.', ar: 'معايا عملة واحدة.' } },
            { id: 'note', en: 'note', ar: 'ورقة فلوس', kind: 'word',
              ex_ar: 'الفلوس الورقية زي الخمسين جنيه.', example: { en: 'This note is fifty pounds.', ar: 'الورقة دي خمسين جنيه.' } },
            { id: 'save', en: 'save', ar: 'يوفّر', kind: 'word',
              ex_ar: 'تحوش فلوس بدل ما تصرفها.', example: { en: 'I save money every month.', ar: 'بوفر فلوس كل شهر.' } },
            { id: 'borrow', en: 'borrow', ar: 'يستلف', kind: 'word',
              ex_ar: 'تاخد فلوس من حد وترجعها.', example: { en: 'Can I borrow ten pounds?', ar: 'ممكن أستلف عشرة جنيه؟' } },
            { id: 'lend', en: 'lend', ar: 'يُسلّف', kind: 'word',
              ex_ar: 'إنت اللي بتدي فلوس لحد.', example: { en: 'Can you lend me a pen?', ar: 'ممكن تسلفني قلم؟' } },
            { id: 'account', en: 'account', ar: 'حساب', kind: 'word',
              ex_ar: 'حسابك في البنك.', example: { en: 'I open a bank account.', ar: 'بفتح حساب في البنك.' } },
            { id: 'cost', en: 'cost', ar: 'يكلّف', kind: 'word',
              ex_ar: 'السعر اللي بتدفعه للحاجة.', example: { en: 'How much does it cost?', ar: 'بيكلف كام؟' } },
            { id: 'wallet', en: 'wallet', ar: 'محفظة', kind: 'word',
              ex_ar: 'اللي بنحط فيه الفلوس والكروت.', example: { en: 'My wallet is in my bag.', ar: 'محفظتي في شنطتي.' } },
            { id: 'i-need-money', en: 'I need money.', ar: 'محتاج فلوس', kind: 'sentence',
              ex_ar: 'جملة مباشرة لما تكون محتاج كاش.', example: { en: 'I need money for the bus.', ar: 'محتاج فلوس للأتوبيس.' } },
            { id: 'bank-is-closed', en: 'The bank is closed.', ar: 'البنك مقفول', kind: 'sentence',
              ex_ar: 'بتقولها في الأجازات أو بعد المواعيد.', example: { en: 'The bank is closed today.', ar: 'البنك مقفول النهاردة.' } },
            { id: 'save-every-month', en: 'I save money every month.', ar: 'بوفر فلوس كل شهر', kind: 'sentence',
              ex_ar: 'بتتكلم عن عادة توفير.', example: { en: 'I save money every month for a phone.', ar: 'بوفر فلوس كل شهر عشان موبايل.' } }
    ]
  }],
  u5: [{
    id: 'u5l5', index: 5, title_ar: 'حجز الأوضة', title_en: 'At the hotel',
    goal_ar: 'تحجز أوضة وتتعامل مع الاستقبال',
    items: [
            { id: 'pillow', en: 'pillow', ar: 'مخدة', kind: 'word',
              ex_ar: 'اللي بتحط راسك عليه وقت النوم.', example: { en: 'The pillow is soft.', ar: 'المخدة ناعمة.' } },
            { id: 'reception', en: 'reception', ar: 'الاستقبال', kind: 'word',
              ex_ar: 'المكتب اللي بتاخد منه مفتاح أوضتك.', example: { en: 'Reception is on the first floor.', ar: 'الاستقبال في الدور الأول.' } },
            { id: 'blanket', en: 'blanket', ar: 'بطانية', kind: 'word',
              ex_ar: 'الغطا اللي بتتدفى بيه في السرير.', example: { en: 'The blanket is warm.', ar: 'البطانية دافية.' } },
            { id: 'towel', en: 'towel', ar: 'فوطة', kind: 'word',
              ex_ar: 'الفوطة اللي بتستخدمها بعد الحمام.', example: { en: 'Can I have a towel?', ar: 'ممكن فوطة؟' } },
            { id: 'soap', en: 'soap', ar: 'صابونة', kind: 'word',
              ex_ar: 'اللي بتغسل بيه إيديك.', example: { en: 'There is soap in the bathroom.', ar: 'فيه صابونة في الحمام.' } },
            { id: 'single-room', en: 'single room', ar: 'أوضة فردية', kind: 'phrase',
              ex_ar: 'أوضة لشخص واحد بس.', example: { en: 'I want a single room.', ar: 'عايز أوضة فردية.' } },
            { id: 'double-room', en: 'double room', ar: 'أوضة مزدوجة', kind: 'phrase',
              ex_ar: 'أوضة سرير كبير لشخصين.', example: { en: 'A double room, please.', ar: 'أوضة مزدوجة لو سمحت.' } },
            { id: 'check-in', en: 'check in', ar: 'تسجيل الوصول', kind: 'phrase',
              ex_ar: 'لما توصل الفندق وتسجل.', example: { en: 'I want to check in now.', ar: 'عايز أسجل وصول دلوقتي.' } },
            { id: 'check-out', en: 'check out', ar: 'تسجيل الخروج', kind: 'phrase',
              ex_ar: 'لما تسيب الفندق.', example: { en: 'What time is check out?', ar: 'معاد الخروج الساعة كام؟' } },
            { id: 'my-room-is-big', en: 'My room is big.', ar: 'أوضتي كبيرة', kind: 'sentence',
              ex_ar: 'بتوصف أوضتك، وبنستخدم big مع الأوضة الكبيرة.', example: { en: 'My room is big and clean.', ar: 'أوضتي كبيرة ونضيفة.' } },
            { id: 'quiet-room', en: 'I want a quiet room.', ar: 'عايز أوضة هادية', kind: 'sentence',
              ex_ar: 'بتطلب أوضة بعيد عن الدوشة.', example: { en: 'I want a quiet room, please.', ar: 'عايز أوضة هادية لو سمحت.' } },
            { id: 'can-i-have-towel', en: 'Can I have a towel?', ar: 'ممكن فوطة؟', kind: 'sentence',
              ex_ar: 'طلب مؤدب لحاجة من الاستقبال أو الخدمة.', example: { en: 'Can I have a towel, please?', ar: 'ممكن فوطة لو سمحت؟' } }
    ]
  }]
};

CURRICULUM.units.forEach(function (u) {
  const extra = EXTRA_LESSONS[u.id];
  if (extra) { extra.forEach(function (l) { u.lessons.push(l); }); }
  (u.lessons || []).forEach(function (l) { if (LESSON_TIPS[l.id]) l.tip_ar = LESSON_TIPS[l.id]; });
});

/* ================= الوحدات ٦–١٠ ================= */

const UNITS_6_10 = [
{
  id: 'u6',
  index: 6,
  title_ar: 'الماضي البسيط',
  title_en: 'The past simple',
  level: 'A2',
  lessons: [
    {
      id: 'u6l1',
      index: 1,
      title_ar: 'كان وكانت',
      title_en: 'Was and were',
      goal_ar: 'تحكي عن حاجة كانت في الماضي',
      tip_ar: 'الماضي البسيط بيحكي عن حاجة خلصت.\nمع I وhe وshe وit بنقول was، ومع we وyou وthey بنقول were.\nالنفي: wasn\'t و weren\'t.\nالسؤال: Was she at school? / Were they happy?',
      items: [
        { id: 'was', en: 'was', ar: 'كان', kind: 'word',
          ex_ar: 'كان أو كانت في الماضي، وبتيجي مع I وhe وshe وit.', example: { en: 'She was at home.', ar: 'كانت في البيت.' } },
        { id: 'were', en: 'were', ar: 'كانوا', kind: 'word',
          ex_ar: 'كانوا أو كنتم في الماضي، وبتيجي مع we وyou وthey.', example: { en: 'They were at the shop.', ar: 'كانوا في المحل.' } },
        { id: 'wasnt', en: "wasn't", ar: 'ما كانش', kind: 'word',
          ex_ar: 'اختصار was not، وبننفي بيها حاجة في الماضي.', example: { en: 'He wasn\'t at school yesterday.', ar: 'مكانش في المدرسة امبارح.' } },
        { id: 'werent', en: "weren't", ar: 'ما كانوش', kind: 'word',
          ex_ar: 'اختصار were not، وبننفي بيها الجمع في الماضي.', example: { en: 'They weren\'t at home.', ar: 'مكانوش في البيت.' } },
        { id: 'ago', en: 'ago', ar: 'من كذا', kind: 'word',
          ex_ar: 'بتيجي في آخر الجملة بعد المدة: من سنتين، من تلات أيام.', example: { en: 'I saw him two days ago.', ar: 'شوفته من يومين.' } },
        { id: 'last-night', en: 'last night', ar: 'امبارح بالليل', kind: 'phrase',
          ex_ar: 'وقت محدد في الماضي، وبتيجي مع الفعل في الماضي.', example: { en: 'She called me last night.', ar: 'كلمتني امبارح بالليل.' } },
        { id: 'last-week', en: 'last week', ar: 'الأسبوع اللي فات', kind: 'phrase',
          ex_ar: 'الأسبوع اللي قبله، وبنستخدمها مع الماضي على طول.', example: { en: 'We met last week.', ar: 'اتقابلنا الأسبوع اللي فات.' } },
        { id: 'tired', en: 'tired', ar: 'تعبان', kind: 'word',
          ex_ar: 'تعبان من مجهود، وبتيجي مع was أو were.', example: { en: 'I was tired after work.', ar: 'كنت تعبان بعد الشغل.' } },
        { id: 'i-was-home', en: 'I was at home last night.', ar: 'كنت في البيت امبارح بالليل', kind: 'sentence',
          ex_ar: 'جملة بتحكي مكانك في وقت فات.', example: { en: 'I was at home last night with my family.', ar: 'كنت في البيت امبارح بالليل مع عيلتي.' } },
        { id: 'they-were-tired', en: 'They were very tired.', ar: 'كانوا تعبانين جدًا', kind: 'sentence',
          ex_ar: 'بتوصف حالة مجموعة في الماضي.', example: { en: 'They were very tired after work.', ar: 'كانوا تعبانين جدًا بعد الشغل.' } },
        { id: 'was-she-school', en: 'Was she at school?', ar: 'كانت في المدرسة؟', kind: 'sentence',
          ex_ar: 'سؤال في الماضي، وبنقدّم was على الفاعل.', example: { en: 'Was she at school this morning?', ar: 'كانت في المدرسة الصبح؟' } },
        { id: 'we-werent-office', en: "We weren't at the office.", ar: 'مكناش في المكتب', kind: 'sentence',
          ex_ar: 'نفي جملة كان، وبنحط not بعد were.', example: { en: "We weren't at the office all day.", ar: 'مكناش في المكتب طول اليوم.' } }
      ]
    },
    {
      id: 'u6l2',
      index: 2,
      title_ar: 'أفعال شاذة في الماضي',
      title_en: 'Irregular past verbs',
      goal_ar: 'تستخدم أشهر الأفعال الشاذة في الكلام',
      tip_ar: 'أفعال كتير مش بتاخد ed في الماضي، وليها شكل تاني بنحفظه.\ngo بتبقى went، وsee بتبقى saw، وhave بتبقى had.\neat بتبقى ate، وdrink بتبقى drank، وbuy بتبقى bought.\nالفعل في الماضي بيبقى واحد مع كل الضمائر.',
      items: [
        { id: 'went', en: 'went', ar: 'رحت', kind: 'word',
          ex_ar: 'ماضي go، وبتنفع مع أي فاعل من غير تغيير.', example: { en: 'I went to the market.', ar: 'رحت السوق.' } },
        { id: 'saw', en: 'saw', ar: 'شفت', kind: 'word',
          ex_ar: 'ماضي see، يعني شفت بعينك.', example: { en: 'I saw him yesterday.', ar: 'شوفته امبارح.' } },
        { id: 'had', en: 'had', ar: 'كان عندي', kind: 'word',
          ex_ar: 'ماضي have، وبتنفع لامتلاك حاجة أو لأكل وجبة.', example: { en: 'I had a small shop last year.', ar: 'كان عندي محل صغير السنة اللي فاتت.' } },
        { id: 'did', en: 'did', ar: 'عملت', kind: 'word',
          ex_ar: 'ماضي do، وبتنفع في السؤال والنفي كمان.', example: { en: 'I did my homework.', ar: 'عملت واجبي.' } },
        { id: 'ate', en: 'ate', ar: 'أكلت', kind: 'word',
          ex_ar: 'ماضي eat، والكلمة بتتقري إيت.', example: { en: 'She ate an apple this morning.', ar: 'أكلت تفاحة الصبح.' } },
        { id: 'drank', en: 'drank', ar: 'شربت', kind: 'word',
          ex_ar: 'ماضي drink، وبتنفع مع أي مشروب.', example: { en: 'He drank a cup of tea.', ar: 'شرب كوباية شاي.' } },
        { id: 'met', en: 'met', ar: 'قابلت', kind: 'word',
          ex_ar: 'ماضي meet، يعني اتقابلت مع حد.', example: { en: 'I met my teacher yesterday.', ar: 'قابلت مدرسي امبارح.' } },
        { id: 'bought', en: 'bought', ar: 'اشتريت', kind: 'word',
          ex_ar: 'ماضي buy، ونطقها بوت.', example: { en: 'I bought this shirt last week.', ar: 'اشتريت القميص دا الأسبوع اللي فات.' } },
        { id: 'went-market', en: 'I went to the market yesterday.', ar: 'رحت السوق امبارح', kind: 'sentence',
          ex_ar: 'جملة كاملة بتحكي مشوار في الماضي.', example: { en: 'I went to the market yesterday with my mother.', ar: 'رحت السوق امبارح مع أمي.' } },
        { id: 'we-ate-fish', en: 'We ate fish and rice.', ar: 'أكلنا سمك ورز', kind: 'sentence',
          ex_ar: 'بتقول أكلت إيه في الماضي، وبنستخدم ate.', example: { en: 'We ate fish and rice at the restaurant.', ar: 'أكلنا سمك ورز في المطعم.' } },
        { id: 'she-saw-friend', en: 'She saw her friend at the shop.', ar: 'شافت صاحبتها في المحل', kind: 'sentence',
          ex_ar: 'جملة بتحكي مقابلة حد في الماضي.', example: { en: 'She saw her friend at the shop and they talked.', ar: 'شافت صاحبتها في المحل واتكلموا.' } },
        { id: 'he-bought-phone', en: 'He bought a new phone.', ar: 'اشترى تليفون جديد', kind: 'sentence',
          ex_ar: 'بتقول حاجة اتشرت في الماضي.', example: { en: 'He bought a new phone last week.', ar: 'اشترى تليفون جديد الأسبوع اللي فات.' } }
      ]
    },
    {
      id: 'u6l3',
      index: 3,
      title_ar: 'الماضي المنتظم',
      title_en: 'Regular past with -ed',
      goal_ar: 'تحوّل الفعل العادي للماضي بإضافة ed',
      tip_ar: 'معظم الأفعال بتاخد ed في الماضي: work بتبقى worked.\nلو الفعل آخره e بنضيف d بس: live بتبقى lived.\nلو الفعل قصير وآخره حرف ساكن بنضاعفه: stop بتبقى stopped.\nالماضي واحد مع كل الضمائر، ومش بنغير الفعل.',
      items: [
        { id: 'visited', en: 'visited', ar: 'زرت', kind: 'word',
          ex_ar: 'ماضي visit، وبنزور بيها حد أو مكان.', example: { en: 'We visited the museum.', ar: 'زرنا المتحف.' } },
        { id: 'worked', en: 'worked', ar: 'اشتغلت', kind: 'word',
          ex_ar: 'ماضي work، وبتنفع مع أي شغل.', example: { en: 'I worked all day yesterday.', ar: 'اشتغلت طول اليوم امبارح.' } },
        { id: 'played', en: 'played', ar: 'لعبت', kind: 'word',
          ex_ar: 'ماضي play، وبتنفع للعب والرياضة والمزيكا.', example: { en: 'The children played in the park.', ar: 'العيال لعبوا في الجنينة.' } },
        { id: 'watched', en: 'watched', ar: 'اتفرجت', kind: 'word',
          ex_ar: 'ماضي watch، وبتيجي مع التليفزيون والفيلم.', example: { en: 'I watched TV last night.', ar: 'اتفرجت على التليفزيون امبارح بالليل.' } },
        { id: 'cooked', en: 'cooked', ar: 'طبخت', kind: 'word',
          ex_ar: 'ماضي cook، وبتنفع في المطبخ وفي الكلام عن الأكل.', example: { en: 'My mother cooked rice.', ar: 'أمي طبخت رز.' } },
        { id: 'cleaned', en: 'cleaned', ar: 'نضفت', kind: 'word',
          ex_ar: 'ماضي clean، وبتنفع للأوضة والأدوات.', example: { en: 'I cleaned the kitchen this morning.', ar: 'نضفت المطبخ الصبح.' } },
        { id: 'walked', en: 'walked', ar: 'مشيت', kind: 'word',
          ex_ar: 'ماضي walk، وبتنفع للمشي في الشارع.', example: { en: 'We walked to the station.', ar: 'مشينا للمحطة.' } },
        { id: 'listened', en: 'listened', ar: 'استمعت', kind: 'word',
          ex_ar: 'ماضي listen، وبتيجي مع to بعدها.', example: { en: 'I listened to the radio.', ar: 'استمعت للراديو.' } },
        { id: 'visited-gm', en: 'I visited my grandmother last week.', ar: 'زرت تيتتي الأسبوع اللي فات', kind: 'sentence',
          ex_ar: 'جملة كاملة عن زيارة في الماضي.', example: { en: 'I visited my grandmother last week and we ate together.', ar: 'زرت تيتتي الأسبوع اللي فات وأكلنا مع بعض.' } },
        { id: 'watched-film', en: 'We watched a film at home.', ar: 'اتفرجنا على فيلم في البيت', kind: 'sentence',
          ex_ar: 'بتقول إيه اللي اتفرجت عليه وإنت فين.', example: { en: 'We watched a film at home on Friday.', ar: 'اتفرجنا على فيلم في البيت يوم الجمعة.' } },
        { id: 'cooked-dinner', en: 'She cooked dinner for the family.', ar: 'طبخت عشا للعيلة', kind: 'sentence',
          ex_ar: 'جملة بتحكي حد طبخ لمين.', example: { en: 'She cooked dinner for the family after work.', ar: 'طبخت عشا للعيلة بعد الشغل.' } },
        { id: 'played-football', en: 'They played football after school.', ar: 'لعبوا كورة بعد المدرسة', kind: 'sentence',
          ex_ar: 'بتقول لعبة ووقتها في الماضي.', example: { en: 'They played football after school yesterday.', ar: 'لعبوا كورة بعد المدرسة امبارح.' } }
      ]
    },
    {
      id: 'u6l4',
      index: 4,
      title_ar: 'النفي والسؤال في الماضي',
      title_en: 'Past negative and questions',
      goal_ar: 'تنفي وتسأل عن حاجة حصلت في الماضي',
      tip_ar: 'بننفي الماضي بـ didn\'t وبعدها الفعل في المصدر من غير ed.\nالسؤال بيبدأ بـ Did وبعدها الفاعل والفعل في المصدر.\nيعني بنقول Did you go مش Did you went.\nالرد القصير: Yes, I did. / No, I didn\'t.',
      items: [
        { id: 'didnt', en: "didn't", ar: 'ما...ش', kind: 'word',
          ex_ar: 'اختصار did not، وبننفي بيه الماضي، وبعدها الفعل في المصدر.', example: { en: "I didn't eat lunch.", ar: 'ماكلتش غدا.' } },
        { id: 'did-you', en: 'Did you...?', ar: 'إنت عملت...؟', kind: 'sentence',
          ex_ar: 'بداية سؤال في الماضي، وبعدها الفعل في المصدر.', example: { en: 'Did you call your mother?', ar: 'كلمت أمك؟' } },
        { id: 'yesterday-morning', en: 'yesterday morning', ar: 'امبارح الصبح', kind: 'phrase',
          ex_ar: 'وقت محدد فات، وبنستخدمها مع الماضي.', example: { en: 'I called him yesterday morning.', ar: 'كلمته امبارح الصبح.' } },
        { id: 'two-days-ago', en: 'two days ago', ar: 'من يومين', kind: 'phrase',
          ex_ar: 'بتحدد وقت حصل فيه الحدث، وبتيجي في آخر الجملة.', example: { en: 'We finished the work two days ago.', ar: 'خلصنا الشغل من يومين.' } },
        { id: 'didnt-go-work', en: "I didn't go to work yesterday.", ar: 'مجتش الشغل امبارح', kind: 'sentence',
          ex_ar: 'نفي كامل في الماضي، وبعد didn\'t الفعل مصدر.', example: { en: "I didn't go to work yesterday because I was ill.", ar: 'مجتش الشغل امبارح عشان كنت عيان.' } },
        { id: 'did-you-see-doctor', en: 'Did you see the doctor?', ar: 'شفت الدكتور؟', kind: 'sentence',
          ex_ar: 'سؤال في الماضي عن حاجة حصلت ولا لأ.', example: { en: 'Did you see the doctor this morning?', ar: 'شفت الدكتور الصبح؟' } },
        { id: 'she-didnt-eat', en: "She didn't eat breakfast.", ar: 'ماكلتش فطار', kind: 'sentence',
          ex_ar: 'نفي أكل في الماضي، وبعدها الفعل eat مش ate.', example: { en: "She didn't eat breakfast before work.", ar: 'ماكلتش فطار قبل الشغل.' } },
        { id: 'did-they-arrive', en: 'Did they arrive early?', ar: 'وصلوا بدري؟', kind: 'sentence',
          ex_ar: 'سؤال عن وصول حد في الماضي.', example: { en: 'Did they arrive early this morning?', ar: 'وصلوا بدري الصبح؟' } },
        { id: 'he-didnt-call', en: "He didn't call me.", ar: 'مكلمنيش', kind: 'sentence',
          ex_ar: 'جملة نفي قصيرة، وبتنفع في الشكوى الهادية.', example: { en: "He didn't call me last night.", ar: 'مكلمنيش امبارح بالليل.' } },
        { id: 'what-did-you-do', en: 'What did you do last night?', ar: 'عملت إيه امبارح بالليل؟', kind: 'sentence',
          ex_ar: 'سؤال مفتوح عن نشاط في الماضي.', example: { en: 'What did you do last night at home?', ar: 'عملت إيه امبارح بالليل في البيت؟' } },
        { id: 'didnt-have-time', en: "I didn't have time.", ar: 'مكنش عندي وقت', kind: 'sentence',
          ex_ar: 'عذر شائع في الماضي، وبنستخدمها كتير في الشغل.', example: { en: "I didn't have time to finish the report.", ar: 'مكنش عندي وقت أخلص التقرير.' } },
        { id: 'did-you-like-food', en: 'Did you like the food?', ar: 'عجبك الأكل؟', kind: 'sentence',
          ex_ar: 'سؤال مؤدب بعد الأكل عن رأي حد.', example: { en: 'Did you like the food at the restaurant?', ar: 'عجبك الأكل في المطعم؟' } }
      ]
    },
    {
      id: 'u6l5',
      index: 5,
      title_ar: 'حكاية يوم',
      title_en: 'Telling a day story',
      goal_ar: 'تحكي يوم كامل بالترتيب في الماضي',
      tip_ar: 'لما تحكي يوم، بتبدأ بالوقت وبعدها الأفعال بالماضي.\nبنربط الجمل بكلمات زي then و after that و finally.\nخلي الترتيب واضح: الأول، وبعدين، وفي الآخر.\nكل فعل في الحكاية يبقى ماضي، مش مضارع.',
      items: [
        { id: 'woke-up', en: 'woke up', ar: 'صحيت', kind: 'phrase',
          ex_ar: 'ماضي wake up، وأول حاجة بتحصل في حكاية اليوم.', example: { en: 'I woke up at seven.', ar: 'صحيت الساعة سبعة.' } },
        { id: 'left-house', en: 'left the house', ar: 'خرجت من البيت', kind: 'phrase',
          ex_ar: 'ماضي leave، يعني مشيت وخرجت من المكان.', example: { en: 'She left the house at nine.', ar: 'خرجت من البيت الساعة تسعة.' } },
        { id: 'took', en: 'took', ar: 'خدت', kind: 'word',
          ex_ar: 'ماضي take، وبتنفع مع المواصلات والوقت.', example: { en: 'I took the bus to work.', ar: 'خدت الأتوبيس للشغل.' } },
        { id: 'came', en: 'came', ar: 'جيت', kind: 'word',
          ex_ar: 'ماضي come، وبتنفع لما توصل مكان.', example: { en: 'He came home late.', ar: 'جه البيت متأخر.' } },
        { id: 'then', en: 'then', ar: 'بعد كده', kind: 'word',
          ex_ar: 'بتوصل حكاية بحكاية، وبتيجي في أول الجملة.', example: { en: 'Then I met my friends.', ar: 'بعد كده قابلت أصحابي.' } },
        { id: 'after-that', en: 'after that', ar: 'بعدها', kind: 'phrase',
          ex_ar: 'زي then بالظبط، وبتنفع لو الحكاية طويلة.', example: { en: 'After that, we went home.', ar: 'بعد كده رحنا البيت.' } },
        { id: 'finally', en: 'finally', ar: 'في الآخر', kind: 'word',
          ex_ar: 'بتقفل بيها الحكاية، يعني آخر حاجة حصلت.', example: { en: 'Finally, I went to bed.', ar: 'في الآخر نمت.' } },
        { id: 'yesterday-woke', en: 'Yesterday I woke up at seven.', ar: 'امبارح صحيت الساعة سبعة', kind: 'sentence',
          ex_ar: 'بداية حكاية يوم، وبنبدأ بالوقت.', example: { en: 'Yesterday I woke up at seven and had breakfast.', ar: 'امبارح صحيت الساعة سبعة وفطرت.' } },
        { id: 'had-breakfast-left', en: 'I had breakfast and left the house.', ar: 'فطرت وخرجت من البيت', kind: 'sentence',
          ex_ar: 'جملتين ورا بعض بـ and، والترتيب واضح.', example: { en: 'I had breakfast and left the house at eight.', ar: 'فطرت وخرجت من البيت الساعة تمانية.' } },
        { id: 'met-friends-park', en: 'Then I met my friends in the park.', ar: 'بعد كده قابلت أصحابي في الجنينة', kind: 'sentence',
          ex_ar: 'بتكمل الحكاية، وبنستخدم in مع المكان.', example: { en: 'Then I met my friends in the park near my house.', ar: 'بعد كده قابلت أصحابي في الجنينة اللي جنب بيتي.' } },
        { id: 'walked-hour-came-back', en: 'We walked for an hour and came back.', ar: 'مشينا ساعة ورجعنا', kind: 'sentence',
          ex_ar: 'بتقول مدة النشاط ونهايته في الماضي.', example: { en: 'We walked for an hour and came back before lunch.', ar: 'مشينا ساعة ورجعنا قبل الغدا.' } },
        { id: 'finally-bed', en: 'Finally, I went to bed early.', ar: 'في الآخر نمت بدري', kind: 'sentence',
          ex_ar: 'آخر جملة في حكاية اليوم.', example: { en: 'Finally, I went to bed early after a long day.', ar: 'في الآخر نمت بدري بعد يوم طويل.' } }
      ]
    }
  ]
},
{
  id: 'u7',
  index: 7,
  title_ar: 'المستقبل',
  title_en: 'The future',
  level: 'A2',
  lessons: [
    {
      id: 'u7l1',
      index: 1,
      title_ar: 'going to للخطط',
      title_en: 'Going to for plans',
      goal_ar: 'تحكي عن خطة مرتبة ليها',
      tip_ar: 'بنستخدم going to للخطط اللي قررت تعملها قبل الكلام.\nالتكوين: am/is/are + going to + الفعل في المصدر.\nمثال: I am going to travel next week.\nالنفي: I am not going to travel.',
      items: [
        { id: 'going-to', en: 'going to', ar: 'ناوي', kind: 'phrase',
          ex_ar: 'بتقول خطة قررت تعملها، وبعدها الفعل في المصدر.', example: { en: 'I am going to buy a ticket.', ar: 'ناوي أشتري تذكرة.' } },
        { id: 'plan', en: 'plan', ar: 'خطة', kind: 'word',
          ex_ar: 'حاجة مرتبة هتعملها، وبنستخدمها مع going to.', example: { en: 'What is your plan for tomorrow?', ar: 'خطتك بكرة إيه؟' } },
        { id: 'tomorrow-morning', en: 'tomorrow morning', ar: 'بكرة الصبح', kind: 'phrase',
          ex_ar: 'وقت جاي قريب، وبتيجي مع المستقبل.', example: { en: 'I am going to call you tomorrow morning.', ar: 'هكلمك بكرة الصبح.' } },
        { id: 'next-week', en: 'next week', ar: 'الأسبوع الجاي', kind: 'phrase',
          ex_ar: 'الأسبوع اللي بعد دا، وبتيجي مع الخطط.', example: { en: 'I will see you next week.', ar: 'هشوفك الأسبوع الجاي.' } },
        { id: 'going-visit-uncle', en: 'I am going to visit my uncle.', ar: 'هزور عمي', kind: 'sentence',
          ex_ar: 'جملة خطة عائلية، وبنستخدم am مع I.', example: { en: 'I am going to visit my uncle on Friday.', ar: 'هزور عمي يوم الجمعة.' } },
        { id: 'going-travel-week', en: 'We are going to travel next week.', ar: 'هنسافر الأسبوع الجاي', kind: 'sentence',
          ex_ar: 'خطة جماعية، وبنستخدم are مع we.', example: { en: 'We are going to travel next week by train.', ar: 'هنسافر الأسبوع الجاي بالقطار.' } },
        { id: 'going-buy-car', en: 'She is going to buy a new car.', ar: 'هتشتري عربية جديدة', kind: 'sentence',
          ex_ar: 'خطة شخص تاني، وبنستخدم is مع she.', example: { en: 'She is going to buy a new car next month.', ar: 'هتشتري عربية جديدة الشهر الجاي.' } },
        { id: 'going-move-house', en: 'They are going to move to a new house.', ar: 'هنقلوا لبيت جديد', kind: 'sentence',
          ex_ar: 'خطة نقل من مكان لمكان.', example: { en: 'They are going to move to a new house in summer.', ar: 'هنقلوا لبيت جديد في الصيف.' } },
        { id: 'what-going-do', en: 'What are you going to do?', ar: 'هتعمل إيه؟', kind: 'sentence',
          ex_ar: 'سؤال عن خطة حد، وبنقدّم are على الفاعل.', example: { en: 'What are you going to do after work?', ar: 'هتعمل إيه بعد الشغل؟' } },
        { id: 'not-going-work', en: 'I am not going to work tomorrow.', ar: 'مش هروح الشغل بكرة', kind: 'sentence',
          ex_ar: 'نفي خطة، وبنحط not بعد am.', example: { en: 'I am not going to work tomorrow because it is a holiday.', ar: 'مش هروح الشغل بكرة عشان إجازة.' } },
        { id: 'going-study-medicine', en: 'He is going to study medicine.', ar: 'هيدرس طب', kind: 'sentence',
          ex_ar: 'خطة دراسية، وبنستخدم is مع he.', example: { en: 'He is going to study medicine at university.', ar: 'هيدرس طب في الجامعة.' } },
        { id: 'going-come-with-us', en: 'Are you going to come with us?', ar: 'هتيجي معانا؟', kind: 'sentence',
          ex_ar: 'دعوة على شكل سؤال عن خطة.', example: { en: 'Are you going to come with us tonight?', ar: 'هتيجي معانا النهاردة بالليل؟' } }
      ]
    },
    {
      id: 'u7l2',
      index: 2,
      title_ar: 'will للقرار والوعد',
      title_en: 'Will for decisions and promises',
      goal_ar: 'تاخد قرار في اللحظة وتوعد حد',
      tip_ar: 'بنستخدم will للقرار اللي بتاخده وإنت بتتكلم، أو للوعد.\nالتكوين: will + الفعل في المصدر، وبتيجي مع كل الضمائر.\nالنفي: won\'t + الفعل.\nمش بنستخدم will مع خطة مرتبة قبل الكلام.',
      items: [
        { id: 'will', en: 'will', ar: 'هعمل', kind: 'word',
          ex_ar: 'بتقول حاجة هتحصل في المستقبل، وبعدها الفعل مصدر.', example: { en: 'I will call you tonight.', ar: 'هكلمك النهاردة بالليل.' } },
        { id: 'wont', en: "won't", ar: 'مش هعمل', kind: 'word',
          ex_ar: 'اختصار will not، وبننفي بيها أي حاجة جاية.', example: { en: "I won't be late.", ar: 'مش هتأخر.' } },
        { id: 'promise', en: 'promise', ar: 'أوعد', kind: 'word',
          ex_ar: 'كلمة قوية، وبتيجي مع will عشان تطمن حد.', example: { en: 'I promise I will help you.', ar: 'أوعدك هساعدك.' } },
        { id: 'soon', en: 'soon', ar: 'في وقت قريب', kind: 'word',
          ex_ar: 'وقت قصير في المستقبل، ومش محدد بيوم.', example: { en: 'He will be here soon.', ar: 'هيكون هنا قريب.' } },
        { id: 'later', en: 'later', ar: 'بعد شوية', kind: 'word',
          ex_ar: 'بعد وقت قصير، وبتنفع تأجل بيها كلام أو شغل.', example: { en: 'I will finish it later.', ar: 'هخلصه بعد شوية.' } },
        { id: 'will-help-you', en: 'I will help you.', ar: 'هساعدك', kind: 'sentence',
          ex_ar: 'عرض مساعدة بقرار سريع.', example: { en: 'I will help you with the bags.', ar: 'هساعدك في الشنط.' } },
        { id: 'wont-forget', en: "I won't forget your birthday.", ar: 'مش هنسى عيد ميلادك', kind: 'sentence',
          ex_ar: 'وعد بالنفي، وبيطمن الشخص اللي قدامك.', example: { en: "I won't forget your birthday next week.", ar: 'مش هنسى عيد ميلادك الأسبوع الجاي.' } },
        { id: 'promise-call', en: 'I promise I will call you.', ar: 'أوعدك هكلمك', kind: 'sentence',
          ex_ar: 'وعد واضح، وبنستخدم promise قبله.', example: { en: 'I promise I will call you after work.', ar: 'أوعدك هكلمك بعد الشغل.' } },
        { id: 'will-rain', en: 'It will rain soon.', ar: 'هتمطر قريب', kind: 'sentence',
          ex_ar: 'بتتكلم عن الجو في المستقبل، وبنستخدم it.', example: { en: 'It will rain soon, take an umbrella.', ar: 'هتمطر قريب، خد شمسية.' } },
        { id: 'will-see-later', en: 'We will see you later.', ar: 'هشوفك بعد شوية', kind: 'sentence',
          ex_ar: 'وداع خفيف مع وعد باللقاء قريب.', example: { en: 'We will see you later at the party.', ar: 'هشوفك بعد شوية في الحفلة.' } },
        { id: 'will-be-here-six', en: 'She will be here at six.', ar: 'هتكون هنا الساعة ستة', kind: 'sentence',
          ex_ar: 'موعد في المستقبل، وبنستخدم at مع الساعة.', example: { en: 'She will be here at six with the tickets.', ar: 'هتكون هنا الساعة ستة ومعاها التذاكر.' } },
        { id: 'will-you-party', en: 'Will you come to the party?', ar: 'هتيجي الحفلة؟', kind: 'sentence',
          ex_ar: 'سؤال عن المستقبل، وبيبدأ بـ will.', example: { en: 'Will you come to the party on Friday?', ar: 'هتيجي الحفلة يوم الجمعة؟' } }
      ]
    },
    {
      id: 'u7l3',
      index: 3,
      title_ar: 'كلمات المستقبل',
      title_en: 'Future time words',
      goal_ar: 'تحدد المواعيد الجاية بدقة',
      tip_ar: 'كلمات الوقت هي اللي بتوضح إن الجملة عن المستقبل.\nبنقول tonight للنهاردة بالليل، و next month للشهر الجاي.\nin two days يعني بعد يومين، و the day after tomorrow يعني بعد بكرة.\nمش بنستخدم yesterday ولا ago مع المستقبل.',
      items: [
        { id: 'tonight', en: 'tonight', ar: 'النهاردة بالليل', kind: 'word',
          ex_ar: 'الليلة الجاية، وبتبقى مع will أو going to.', example: { en: 'I will study tonight.', ar: 'هذاكر النهاردة بالليل.' } },
        { id: 'next-month', en: 'next month', ar: 'الشهر الجاي', kind: 'phrase',
          ex_ar: 'الشهر اللي بعد دا، وبتيجي مع الخطط.', example: { en: 'We will travel next month.', ar: 'هنسافر الشهر الجاي.' } },
        { id: 'next-year', en: 'next year', ar: 'السنة الجاية', kind: 'phrase',
          ex_ar: 'السنة اللي بعد دي، وبتنفع مع الأهداف الكبيرة.', example: { en: 'I will buy a car next year.', ar: 'هشتري عربية السنة الجاية.' } },
        { id: 'in-two-days', en: 'in two days', ar: 'بعد يومين', kind: 'phrase',
          ex_ar: 'بنستخدم in مع المدة، يعني بعد كام يوم من دلوقتي.', example: { en: 'I will finish the work in two days.', ar: 'هخلص الشغل بعد يومين.' } },
        { id: 'day-after-tomorrow', en: 'the day after tomorrow', ar: 'بعد بكرة', kind: 'phrase',
          ex_ar: 'اليوم اللي بعد بكرة، وبنستخدمها في المواعيد.', example: { en: 'I will see you the day after tomorrow.', ar: 'هشوفك بعد بكرة.' } },
        { id: 'calendar', en: 'calendar', ar: 'التقويم', kind: 'word',
          ex_ar: 'الجدول اللي فيه الأيام والشهور، وبنشوف فيه المواعيد.', example: { en: 'Write it on the calendar.', ar: 'اكتبه على التقويم.' } },
        { id: 'finish-report-tonight', en: 'I will finish the report tonight.', ar: 'هخلص التقرير النهاردة بالليل', kind: 'sentence',
          ex_ar: 'وعد شغل بموعد قريب.', example: { en: 'I will finish the report tonight before dinner.', ar: 'هخلص التقرير النهاردة بالليل قبل العشا.' } },
        { id: 'move-next-month', en: 'We are going to move next month.', ar: 'هنقل الشهر الجاي', kind: 'sentence',
          ex_ar: 'خطة مرتبة بموعد واضح.', example: { en: 'We are going to move next month to a bigger flat.', ar: 'هنقل الشهر الجاي لشقة أكبر.' } },
        { id: 'start-job-next-year', en: 'He will start a new job next year.', ar: 'هيبدأ شغل جديد السنة الجاية', kind: 'sentence',
          ex_ar: 'قرار مستقبلي، وبنستخدم will.', example: { en: 'He will start a new job next year in Dubai.', ar: 'هيبدأ شغل جديد السنة الجاية في دبي.' } },
        { id: 'course-in-two-days', en: 'The course starts in two days.', ar: 'الكورس بيبدأ بعد يومين', kind: 'sentence',
          ex_ar: 'موعد قريب، وبنستخدم in مع المدة.', example: { en: 'The course starts in two days, are you ready?', ar: 'الكورس بيبدأ بعد يومين، جاهز؟' } },
        { id: 'see-after-tomorrow', en: 'See you the day after tomorrow.', ar: 'أشوفك بعد بكرة', kind: 'sentence',
          ex_ar: 'وداع بموعد محدد، وبتنفع في الشغل.', example: { en: 'See you the day after tomorrow at the office.', ar: 'أشوفك بعد بكرة في المكتب.' } },
        { id: 'study-tonight-plan', en: 'I am going to study tonight.', ar: 'هدرس النهاردة بالليل', kind: 'sentence',
          ex_ar: 'خطة شخصية بموعد قريب، وبنستخدم going to.', example: { en: 'I am going to study tonight for the exam.', ar: 'هدرس النهاردة بالليل للامتحان.' } }
      ]
    },
    {
      id: 'u7l4',
      index: 4,
      title_ar: 'خطط السفر',
      title_en: 'Travel plans',
      goal_ar: 'تحجز وتسافر وتتكلم عن رحلتك الجاية',
      tip_ar: 'في السفر بنستخدم going to للخطة المرتبة، و will للقرار السريع.\nبنقول book a flight يعني أحجز طيارة، و pack يعني أحزم.\nstay معناها أقعد في مكان، و return يعني أرجع.\nبنستخدم on مع الأيام و in مع الشهور.',
      items: [
        { id: 'book-flight', en: 'book a flight', ar: 'أحجز طيارة', kind: 'phrase',
          ex_ar: 'خطوة أولى في أي سفر، وبتيجي مع going to.', example: { en: 'I am going to book a flight for two people.', ar: 'هحجز طيارة لاتنين.' } },
        { id: 'pack', en: 'pack', ar: 'أحزم', kind: 'word',
          ex_ar: 'تحط هدومك في الشنطة قبل السفر.', example: { en: 'I need to pack my bag.', ar: 'محتاج أحزم شنطتي.' } },
        { id: 'stay', en: 'stay', ar: 'أقعد', kind: 'word',
          ex_ar: 'تقعد في مكان أو فندق لمدة، مش تسكن فيه للأبد.', example: { en: 'We will stay for three nights.', ar: 'هنقعد تلات ليالي.' } },
        { id: 'return', en: 'return', ar: 'أرجع', kind: 'word',
          ex_ar: 'ترجع البلد أو المكان اللي جيت منه.', example: { en: 'I will return on Sunday.', ar: 'هرجع يوم الحد.' } },
        { id: 'leave-for', en: 'leave for', ar: 'أسافر لـ', kind: 'phrase',
          ex_ar: 'بتقول الوجهة اللي مسافر لها، وبعدها اسم البلد.', example: { en: 'We will leave for the airport at six.', ar: 'هنسافر للمطار الساعة ستة.' } },
        { id: 'itinerary', en: 'itinerary', ar: 'برنامج الرحلة', kind: 'word',
          ex_ar: 'الورقة اللي فيها خطة الرحلة يوم بيوم.', example: { en: 'I will send you the itinerary.', ar: 'هبعتلك برنامج الرحلة.' } },
        { id: 'book-flight-cairo', en: 'I am going to book a flight to Cairo.', ar: 'هحجز طيارة للقاهرة', kind: 'sentence',
          ex_ar: 'خطة سفر كاملة، وبنستخدم to مع الوجهة.', example: { en: 'I am going to book a flight to Cairo for Monday.', ar: 'هحجز طيارة للقاهرة يوم الاتنين.' } },
        { id: 'stay-small-hotel', en: 'We will stay in a small hotel.', ar: 'هنقعد في فندق صغير', kind: 'sentence',
          ex_ar: 'قرار إقامة، وبنستخدم in مع المكان.', example: { en: 'We will stay in a small hotel near the beach.', ar: 'هنقعد في فندق صغير جنب البحر.' } },
        { id: 'pack-tonight', en: 'She is going to pack tonight.', ar: 'هتحزم شنطتها النهاردة بالليل', kind: 'sentence',
          ex_ar: 'خطة قبل السفر، وبتيجي مع tonight.', example: { en: 'She is going to pack tonight before the flight.', ar: 'هتحزم شنطتها النهاردة بالليل قبل الطيارة.' } },
        { id: 'when-return', en: 'When will you return?', ar: 'هترجع امتى؟', kind: 'sentence',
          ex_ar: 'سؤال عن موعد الرجوع، وبيبدأ بـ when.', example: { en: 'When will you return from your trip?', ar: 'هترجع امتى من رحلتك؟' } },
        { id: 'leave-turkey-friday', en: 'They are going to leave for Turkey on Friday.', ar: 'هيسافروا تركيا يوم الجمعة', kind: 'sentence',
          ex_ar: 'بتحدد الوجهة واليوم، وبنستخدم on مع الأيام.', example: { en: 'They are going to leave for Turkey on Friday morning.', ar: 'هيسافروا تركيا يوم الجمعة الصبح.' } },
        { id: 'itinerary-ready', en: 'Our itinerary is ready.', ar: 'برنامج رحلتنا جاهز', kind: 'sentence',
          ex_ar: 'جملة قصيرة تطمن بيها اللي مسافر معاك.', example: { en: 'Our itinerary is ready, I will send it to you.', ar: 'برنامج رحلتنا جاهز، هبعتهولك.' } }
      ]
    },
    {
      id: 'u7l5',
      index: 5,
      title_ar: 'أسئلة المستقبل',
      title_en: 'Future questions',
      goal_ar: 'تسأل عن خطط الناس وترد باحتمالات',
      tip_ar: 'سؤال الخطة بيبدأ بـ Are you going to، وسؤال will بيبدأ بـ Will you.\nالرد القصير: Yes, I am. / No, I am not. أو Yes, I will. / No, I won\'t.\nلو مش متأكد بنستخدم probably أو maybe.\nالاحتمال بييجي قبل will أو في أول الجملة.',
      items: [
        { id: 'are-you-going-to', en: 'Are you going to...?', ar: 'ناوي تعمل...؟', kind: 'sentence',
          ex_ar: 'بداية سؤال عن خطة، وبنقدّم are على الفاعل.', example: { en: 'Are you going to buy that shirt?', ar: 'هتشتري القميص دا؟' } },
        { id: 'will-you', en: 'Will you...?', ar: 'هتعمل...؟', kind: 'sentence',
          ex_ar: 'سؤال مؤدب عن المستقبل أو طلب، وبيبدأ بـ will.', example: { en: 'Will you help me, please?', ar: 'هتساعدني، لو سمحت؟' } },
        { id: 'probably', en: 'probably', ar: 'غالبًا', kind: 'word',
          ex_ar: 'احتمال كبير بس مش أكيد، وبتيجي قبل الفعل المساعد.', example: { en: 'Probably, he will arrive late.', ar: 'غالبًا هيوصل متأخر.' } },
        { id: 'maybe', en: 'maybe', ar: 'يمكن', kind: 'word',
          ex_ar: 'احتمال ضعيف أو مش محسوم، وبتيجي في أول الجملة.', example: { en: 'Maybe I will stay at home.', ar: 'يمكن أقعد في البيت.' } },
        { id: 'sure', en: 'sure', ar: 'متأكد', kind: 'word',
          ex_ar: 'واثق من حاجة، وبنقول I am sure أو I am not sure.', example: { en: 'I am not sure about the time.', ar: 'مش متأكد من الوقت.' } },
        { id: 'travel-summer', en: 'Are you going to travel this summer?', ar: 'هتسافر الصيف دا؟', kind: 'sentence',
          ex_ar: 'سؤال عن خطة سفر، وبنستخدم this مع الموسم.', example: { en: 'Are you going to travel this summer with your family?', ar: 'هتسافر الصيف دا مع عيلتك؟' } },
        { id: 'home-tonight', en: 'Will you be at home tonight?', ar: 'هتكون في البيت النهاردة بالليل؟', kind: 'sentence',
          ex_ar: 'سؤال بسيط عن وجود حد في مكان.', example: { en: 'Will you be at home tonight after eight?', ar: 'هتكون في البيت النهاردة بالليل بعد تمانية؟' } },
        { id: 'probably-gym', en: 'Probably, I will go to the gym.', ar: 'غالبًا هروح الجيم', kind: 'sentence',
          ex_ar: 'رد باحتمال كبير، وبنستخدم probably.', example: { en: 'Probably, I will go to the gym after work.', ar: 'غالبًا هروح الجيم بعد الشغل.' } },
        { id: 'maybe-come', en: 'Maybe she will come with us.', ar: 'يمكن تيجي معانا', kind: 'sentence',
          ex_ar: 'رد مش محسوم عن خطة حد تاني.', example: { en: 'Maybe she will come with us if she finishes early.', ar: 'يمكن تيجي معانا لو خلصت بدري.' } },
        { id: 'not-sure', en: 'I am not sure.', ar: 'مش متأكد', kind: 'sentence',
          ex_ar: 'رد مهذب لما متعرفش الإجابة.', example: { en: 'I am not sure, I will check and tell you.', ar: 'مش متأكد، هشوف وأقولك.' } },
        { id: 'meet-tomorrow', en: 'Are we going to meet tomorrow?', ar: 'هنتقابل بكرة؟', kind: 'sentence',
          ex_ar: 'سؤال عن لقاء جاي، وبنستخدم we مع are.', example: { en: 'Are we going to meet tomorrow at the office?', ar: 'هنتقابل بكرة في المكتب؟' } },
        { id: 'tell-you-later', en: 'I will tell you later.', ar: 'هقولك بعد شوية', kind: 'sentence',
          ex_ar: 'بتأجل الإجابة بأدب، وبتنفع في الشغل.', example: { en: 'I will tell you later when I know.', ar: 'هقولك بعد شوية لما أعرف.' } }
      ]
    }
  ]
},
{
  id: 'u8',
  index: 8,
  title_ar: 'المقارنة والتفضيل',
  title_en: 'Comparing things',
  level: 'A2',
  lessons: [
    {
      id: 'u8l1',
      index: 1,
      title_ar: 'المقارنة بـ er',
      title_en: 'Comparing with -er',
      goal_ar: 'تقارن بين حاجتين أو شخصين',
      tip_ar: 'الصفة القصيرة بتاخد er لما نقارن: tall بتبقى taller.\nبعد الصفة بنحط than، يعني من: taller than me.\nلو الصفة آخره y بنحولها لـ i ونضيف er: easy بتبقى easier.\nلو الصفة قصيرة جدًا بنضاعف الحرف: big بتبقى bigger.',
      items: [
        { id: 'taller', en: 'taller', ar: 'أطول', kind: 'word',
          ex_ar: 'مقارنة بين شخصين في الطول، وبتيجي قبل than.', example: { en: 'He is taller than his father.', ar: 'هو أطول من أبوه.' } },
        { id: 'shorter', en: 'shorter', ar: 'أقصر', kind: 'word',
          ex_ar: 'بتقارن الطول أو المدة، وهي عكس taller.', example: { en: 'This street is shorter than that one.', ar: 'الشارع دا أقصر من دا.' } },
        { id: 'older', en: 'older', ar: 'أكبر سنًا', kind: 'word',
          ex_ar: 'بتقارن السن، وبتيجي مع than لو قلت أكبر من مين.', example: { en: 'My sister is older than me.', ar: 'أختي أكبر مني.' } },
        { id: 'younger', en: 'younger', ar: 'أصغر سنًا', kind: 'word',
          ex_ar: 'عكس older، وبتنفع في الكلام عن العيلة.', example: { en: 'My brother is younger than my cousin.', ar: 'أخويا أصغر من ابن خالتي.' } },
        { id: 'faster', en: 'faster', ar: 'أسرع', kind: 'word',
          ex_ar: 'بتقارن السرعة بين مواصلة ومواصلة.', example: { en: 'The metro is faster than the bus.', ar: 'المترو أسرع من الأتوبيس.' } },
        { id: 'slower', en: 'slower', ar: 'أبطأ', kind: 'word',
          ex_ar: 'عكس faster، وبتنفع مع الأجهزة والمواصلات.', example: { en: 'This computer is slower than the new one.', ar: 'الكمبيوتر دا أبطأ من الجديد.' } },
        { id: 'than', en: 'than', ar: 'من', kind: 'word',
          ex_ar: 'كلمة المقارنة، وبتيجي بعد الصفة المشددة.', example: { en: 'Cairo is bigger than Alexandria.', ar: 'القاهرة أكبر من إسكندرية.' } },
        { id: 'bigger', en: 'bigger', ar: 'أكبر', kind: 'word',
          ex_ar: 'مقارنة الحجم، وبنتضاعف الحرف الأخير قبل er.', example: { en: 'My bag is bigger than yours.', ar: 'شنطتي أكبر من بتاعتك.' } },
        { id: 'brother-taller', en: 'My brother is taller than me.', ar: 'أخويا أطول مني', kind: 'sentence',
          ex_ar: 'جملة مقارنة كاملة بين شخصين.', example: { en: 'My brother is taller than me by ten centimetres.', ar: 'أخويا أطول مني بعشرة سنتي.' } },
        { id: 'train-faster-bus', en: 'This train is faster than the bus.', ar: 'القطر دا أسرع من الأتوبيس', kind: 'sentence',
          ex_ar: 'بتقارن مواصلتين في السرعة.', example: { en: 'This train is faster than the bus in the morning.', ar: 'القطر دا أسرع من الأتوبيس الصبح.' } },
        { id: 'older-two-years', en: 'She is two years older than him.', ar: 'هي أكبر منه بسنتين', kind: 'sentence',
          ex_ar: 'بتحدد فرق السن بالظبط في المقارنة.', example: { en: 'She is two years older than him and works with us.', ar: 'هي أكبر منه بسنتين وبتشتغل معانا.' } },
        { id: 'phone-slower', en: 'My phone is slower than yours.', ar: 'تليفوني أبطأ من بتاعك', kind: 'sentence',
          ex_ar: 'مقارنة بين جهازين، وبنستخدم yours للملكية.', example: { en: 'My phone is slower than yours when I open the app.', ar: 'تليفوني أبطأ من بتاعك لما أفتح التطبيق.' } }
      ]
    },
    {
      id: 'u8l2',
      index: 2,
      title_ar: 'more مع الصفات الطويلة',
      title_en: 'More with long adjectives',
      goal_ar: 'تقارن بصفات طويلة من غير er',
      tip_ar: 'الصفة الطويلة مش بتاخد er، وبنحط قبلها more.\nمثال: more interesting، مش interestinger.\nبنقول less لو الحاجة أقل: less difficult.\nالترتيب: more + الصفة + than.',
      items: [
        { id: 'more', en: 'more', ar: 'أكتر', kind: 'word',
          ex_ar: 'بتيجي قبل الصفة الطويلة عشان تعمل المقارنة.', example: { en: 'This car is more expensive than mine.', ar: 'العربية دي أغلى من بتاعتي.' } },
        { id: 'less', en: 'less', ar: 'أقل', kind: 'word',
          ex_ar: 'عكس more، وبتنفع تقول حاجة أقل من التانية.', example: { en: 'I have less time today.', ar: 'عندي وقت أقل النهاردة.' } },
        { id: 'interesting', en: 'interesting', ar: 'مشوق', kind: 'word',
          ex_ar: 'بتوصف حاجة بتشدّك، وبتاخد more في المقارنة.', example: { en: 'The story is very interesting.', ar: 'القصة مشوقة جدًا.' } },
        { id: 'difficult', en: 'difficult', ar: 'صعب', kind: 'word',
          ex_ar: 'حاجة محتاجة مجهود، وعكسها easy.', example: { en: 'The exam was difficult.', ar: 'الامتحان كان صعب.' } },
        { id: 'comfortable', en: 'comfortable', ar: 'مريح', kind: 'word',
          ex_ar: 'بتوصف الكرسي أو السرير أو الهدوم اللي بتريحك.', example: { en: 'This bed is very comfortable.', ar: 'السرير دا مريح جدًا.' } },
        { id: 'beautiful', en: 'beautiful', ar: 'جميل', kind: 'word',
          ex_ar: 'بتوصف الشكل أو المنظر، وبتيجي مع more في المقارنة.', example: { en: 'The weather is beautiful today.', ar: 'الجو جميل النهاردة.' } },
        { id: 'modern', en: 'modern', ar: 'حديث', kind: 'word',
          ex_ar: 'بتوصف المباني والأجهزة الجديدة الطراز.', example: { en: 'Our office is very modern.', ar: 'مكتبنا حديث جدًا.' } },
        { id: 'crowded', en: 'crowded', ar: 'زحمة', kind: 'word',
          ex_ar: 'بتوصف مكان فيه ناس كتير، زي السوق أو المترو.', example: { en: 'The market is crowded on Friday.', ar: 'السوق زحمة يوم الجمعة.' } },
        { id: 'book-more-interesting', en: 'This book is more interesting than that one.', ar: 'الكتاب دا أمتع من دا', kind: 'sentence',
          ex_ar: 'مقارنة بصفة طويلة، وبنستخدم more قبلها.', example: { en: 'This book is more interesting than that one for beginners.', ar: 'الكتاب دا أمتع من دا للمبتدئين.' } },
        { id: 'less-difficult', en: 'English is less difficult than I thought.', ar: 'الإنجليزي أقل صعوبة مما كنت فاكر', kind: 'sentence',
          ex_ar: 'بتقول حاجة أقل صعوبة من اللي توقعته.', example: { en: 'English is less difficult than I thought at the beginning.', ar: 'الإنجليزي أقل صعوبة مما كنت فاكر في الأول.' } },
        { id: 'chair-more-comfortable', en: 'This chair is more comfortable than the old one.', ar: 'الكرسي دا أريح من القديم', kind: 'sentence',
          ex_ar: 'مقارنة بين حاجتين، وبنستخدم more مع الصفة الطويلة.', example: { en: 'This chair is more comfortable than the old one in my room.', ar: 'الكرسي دا أريح من القديم اللي في أوضتي.' } },
        { id: 'dress-more-beautiful', en: 'Her dress is more beautiful than mine.', ar: 'فستانها أجمل من بتاعي', kind: 'sentence',
          ex_ar: 'مقارنة شكل بين حاجتين، وبنستخدم more.', example: { en: 'Her dress is more beautiful than mine at the party.', ar: 'فستانها أجمل من بتاعي في الحفلة.' } }
      ]
    },
    {
      id: 'u8l3',
      index: 3,
      title_ar: 'التفضيل',
      title_en: 'The superlative',
      goal_ar: 'تقول إن حاجة هي الأحسن أو الأكبر',
      tip_ar: 'للتفضيل بنحط the قبل الصفة، والصفة القصيرة بتاخد est: the tallest.\nالصفة الطويلة بتاخد the most: the most expensive.\nبنستخدم in مع المكان أو المجموعة: the best in town.\nأشهر شكلين شاذين: the best و the worst.',
      items: [
        { id: 'the-best', en: 'the best', ar: 'الأفضل', kind: 'phrase',
          ex_ar: 'تفضيل الخير، وبنستخدمها لما حاجة مفيش أحسن منها.', example: { en: 'She is the best teacher in the school.', ar: 'هي أفضل مدرسة في المدرسة.' } },
        { id: 'the-biggest', en: 'the biggest', ar: 'الأكبر', kind: 'phrase',
          ex_ar: 'تفضيل الحجم، وبنتضاعف الحرف الأخير قبل est.', example: { en: 'This is the biggest room in the house.', ar: 'دي أكبر أوضة في البيت.' } },
        { id: 'the-most', en: 'the most', ar: 'الأكتر', kind: 'phrase',
          ex_ar: 'بتيجي قبل الصفة الطويلة عشان تعمل التفضيل.', example: { en: 'This is the most difficult lesson.', ar: 'دا أصعب درس.' } },
        { id: 'the-worst', en: 'the worst', ar: 'الأسوأ', kind: 'phrase',
          ex_ar: 'عكس the best، وبتوصف أسوأ حاجة في مجموعة.', example: { en: 'This is the worst film.', ar: 'دا أسوأ فيلم.' } },
        { id: 'the-tallest', en: 'the tallest', ar: 'الأطول', kind: 'phrase',
          ex_ar: 'تفضيل الطول بين مجموعة، وبنستخدمها مع in.', example: { en: 'He is the tallest in his family.', ar: 'هو الأطول في عيلته.' } },
        { id: 'the-cheapest', en: 'the cheapest', ar: 'الأرخص', kind: 'phrase',
          ex_ar: 'تفضيل السعر، وبتنفع وإنت بتقارن عروض.', example: { en: 'This is the cheapest ticket.', ar: 'دي أرخص تذكرة.' } },
        { id: 'town', en: 'town', ar: 'مدينة صغيرة', kind: 'word',
          ex_ar: 'بلدة أو مدينة صغيرة، أصغر من city.', example: { en: 'I live in a small town.', ar: 'أنا عايش في مدينة صغيرة.' } },
        { id: 'important', en: 'important', ar: 'مهم', kind: 'word',
          ex_ar: 'حاجة ليها قيمة، وبتاخد the most في التفضيل.', example: { en: 'This is an important email.', ar: 'دا إيميل مهم.' } },
        { id: 'best-restaurant-town', en: 'This is the best restaurant in town.', ar: 'دا أحسن مطعم في البلد', kind: 'sentence',
          ex_ar: 'تفضيل مطعم، وبنستخدم in مع المكان.', example: { en: 'This is the best restaurant in town for fish.', ar: 'دا أحسن مطعم في البلد للسمك.' } },
        { id: 'tallest-student-class', en: 'He is the tallest student in the class.', ar: 'هو أطول طالب في الفصل', kind: 'sentence',
          ex_ar: 'تفضيل بين مجموعة، وبنستخدم in the class.', example: { en: 'He is the tallest student in the class this year.', ar: 'هو أطول طالب في الفصل السنة دي.' } },
        { id: 'most-expensive-hotel', en: 'It is the most expensive hotel here.', ar: 'دا أغلى فندق هنا', kind: 'sentence',
          ex_ar: 'تفضيل بصفة طويلة، وبنستخدم the most.', example: { en: 'It is the most expensive hotel here, but it is beautiful.', ar: 'دا أغلى فندق هنا، بس هو جميل.' } },
        { id: 'worst-day', en: 'That was the worst day.', ar: 'دا كان أسوأ يوم', kind: 'sentence',
          ex_ar: 'بتوصف يوم سيء جدًا في الماضي.', example: { en: 'That was the worst day of my life.', ar: 'دا كان أسوأ يوم في حياتي.' } }
      ]
    },
    {
      id: 'u8l4',
      index: 4,
      title_ar: 'زي ومش زي',
      title_en: 'As ... as',
      goal_ar: 'تقول حاجتين زي بعض أو مش زي بعض',
      tip_ar: 'as + الصفة + as معناها زي: as fast as yours.\nالنفي not as ... as معناه مش زي، يعني أقل منه.\nthe same معناها نفس الحاجة بالظبط.\ndifferent معناها مختلف، وبتيجي مع from أو لوحدها.',
      items: [
        { id: 'as-as', en: 'as ... as', ar: 'زي... زي', kind: 'sentence',
          ex_ar: 'بتقول حاجتين نفس المستوى، وبتحط الصفة في النص.', example: { en: 'Her phone is as new as mine.', ar: 'تليفونها جديد زي تليفوني.' } },
        { id: 'not-as-as', en: 'not as ... as', ar: 'مش زي', kind: 'sentence',
          ex_ar: 'بتقول حاجة أقل من التانية، وبنحط not قبل أول as.', example: { en: 'This test is not as easy as the first one.', ar: 'الامتحان دا مش سهل زي الأول.' } },
        { id: 'the-same', en: 'the same', ar: 'نفس الحاجة', kind: 'phrase',
          ex_ar: 'بتقول حاجتين متطابقين، مش مجرد متشابهين.', example: { en: 'We have the same bag.', ar: 'إحنا عندنا نفس الشنطة.' } },
        { id: 'different', en: 'different', ar: 'مختلف', kind: 'word',
          ex_ar: 'عكس the same، وبتوصف حاجة مش زي التانية.', example: { en: 'The prices are different in every shop.', ar: 'الأسعار مختلفة في كل محل.' } },
        { id: 'age', en: 'age', ar: 'سن', kind: 'word',
          ex_ar: 'عدد السنين اللي عشتها، وبنستخدمها في المقارنة.', example: { en: 'He is my age.', ar: 'هو في سني.' } },
        { id: 'easy', en: 'easy', ar: 'سهل', kind: 'word',
          ex_ar: 'حاجة مش محتاجة مجهود، وعكسها difficult.', example: { en: 'The test was easy.', ar: 'الامتحان كان سهل.' } },
        { id: 'test', en: 'test', ar: 'اختبار', kind: 'word',
          ex_ar: 'امتحان صغير أو تجربة، وبتنفع في المدرسة والشغل.', example: { en: 'I have a test tomorrow.', ar: 'عندي امتحان بكرة.' } },
        { id: 'tall', en: 'tall', ar: 'طويل', kind: 'word',
          ex_ar: 'بتوصف طول الشخص، وبتيجي مع as ... as.', example: { en: 'My father is very tall.', ar: 'أبويا طويل جدًا.' } },
        { id: 'car-as-fast', en: 'My car is as fast as yours.', ar: 'عربيتي سريعة زي بتاعتك', kind: 'sentence',
          ex_ar: 'مقارنة تساوي، وبنستخدم as ... as.', example: { en: 'My car is as fast as yours on the highway.', ar: 'عربيتي سريعة زي بتاعتك على الطريق السريع.' } },
        { id: 'room-not-as-big', en: 'This room is not as big as that one.', ar: 'الأوضة دي مش كبيرة زي دي', kind: 'sentence',
          ex_ar: 'مقارنة بالنفي، يعني الأوضة دي أصغر.', example: { en: 'This room is not as big as that one but it is clean.', ar: 'الأوضة دي مش كبيرة زي دي بس هي نضيفة.' } },
        { id: 'same-age', en: 'We are the same age.', ar: 'إحنا في نفس السن', kind: 'sentence',
          ex_ar: 'بتقول إن سنكم واحد بالظبط.', example: { en: 'We are the same age and we work together.', ar: 'إحنا في نفس السن وبنشتغل مع بعض.' } },
        { id: 'bags-different', en: 'The two bags are different.', ar: 'الشنطتين مختلفين', kind: 'sentence',
          ex_ar: 'بتقارن حاجتين وتقول إنهم مش زي بعض.', example: { en: 'The two bags are different in colour and size.', ar: 'الشنطتين مختلفين في اللون والمقاس.' } }
      ]
    },
    {
      id: 'u8l5',
      index: 5,
      title_ar: 'رأي واختيار',
      title_en: 'Opinions and choices',
      goal_ar: 'تقول رأيك وتختار بين حاجتين',
      tip_ar: 'بنبدأ الرأي بـ I think أو In my opinion.\nعشان نسأل عن رأي بنقول What do you think of ...?\nللمقارنة بين اختيارين بنستخدم better و prefer.\nبنستخدم should عشان ننصح حد بحاجة.',
      items: [
        { id: 'i-think', en: 'I think', ar: 'أظن', kind: 'phrase',
          ex_ar: 'بداية كلام عن رأيك، وبعدها الجملة على طول.', example: { en: 'I think it will rain.', ar: 'أظن هتمطر.' } },
        { id: 'better', en: 'better', ar: 'أحسن', kind: 'word',
          ex_ar: 'مقارنة غير منتظمة للخير، وبتيجي مع than.', example: { en: 'This one is better than that one.', ar: 'دا أحسن من دا.' } },
        { id: 'which-one', en: 'Which one?', ar: 'أنهي واحد؟', kind: 'phrase',
          ex_ar: 'سؤال للاختيار بين حاجتين أو أكتر.', example: { en: 'Which one do you want?', ar: 'عايز أنهي واحد؟' } },
        { id: 'prefer', en: 'prefer', ar: 'أفضّل', kind: 'word',
          ex_ar: 'بتقول إيه اللي بتحبه أكتر، وبتيجي مع to.', example: { en: 'I prefer tea to coffee.', ar: 'أفضّل الشاي على القهوة.' } },
        { id: 'opinion', en: 'opinion', ar: 'رأي', kind: 'word',
          ex_ar: 'الفكرة اللي إنت شايفها، وبنقول in my opinion.', example: { en: 'I want your opinion.', ar: 'عايز رأيك.' } },
        { id: 'choice', en: 'choice', ar: 'اختيار', kind: 'word',
          ex_ar: 'الحاجة اللي اخترتها من بين كذا حاجة.', example: { en: 'This is a good choice.', ar: 'دا اختيار كويس.' } },
        { id: 'should', en: 'should', ar: 'المفروض', kind: 'word',
          ex_ar: 'نصيحة، يعني الأحسن تعمل كذا.', example: { en: 'You should study every day.', ar: 'المفروض تذاكر كل يوم.' } },
        { id: 'earlier', en: 'earlier', ar: 'أبدر', kind: 'word',
          ex_ar: 'مقارنة في الوقت، يعني قبل الوقت المعتاد.', example: { en: 'I will take the earlier train.', ar: 'هاخد القطر الأبدر.' } },
        { id: 'red-one-better', en: 'I think the red one is better.', ar: 'أظن الأحمر أحسن', kind: 'sentence',
          ex_ar: 'رأي مع مقارنة بين حاجتين.', example: { en: 'I think the red one is better for the party.', ar: 'أظن الأحمر أحسن للحفلة.' } },
        { id: 'which-prefer', en: 'Which one do you prefer?', ar: 'تفضّل أنهي واحد؟', kind: 'sentence',
          ex_ar: 'سؤال عن التفضيل بين اختيارين.', example: { en: 'Which one do you prefer, tea or coffee?', ar: 'تفضّل أنهي واحد، الشاي ولا القهوة؟' } },
        { id: 'in-my-opinion', en: 'In my opinion, this is the best choice.', ar: 'في رأيي، دا أحسن اختيار', kind: 'sentence',
          ex_ar: 'بتدي رأيك بشكل واضح ومهذب.', example: { en: 'In my opinion, this is the best choice for us.', ar: 'في رأيي، دا أحسن اختيار لينا.' } },
        { id: 'think-of-shirt', en: 'What do you think of this shirt?', ar: 'رأيك إيه في القميص دا؟', kind: 'sentence',
          ex_ar: 'سؤال مؤدب عن رأي حد في حاجة.', example: { en: 'What do you think of this shirt for the wedding?', ar: 'رأيك إيه في القميص دا للفرح؟' } }
      ]
    }
  ]
},
{
  id: 'u9',
  index: 9,
  title_ar: 'المضارع والماضي المستمر',
  title_en: 'Continuous tenses',
  level: 'A2',
  lessons: [
    {
      id: 'u9l1',
      index: 1,
      title_ar: 'المضارع المستمر',
      title_en: 'Present continuous',
      goal_ar: 'تحكي عن حاجة بتحصل دلوقتي',
      tip_ar: 'بنستخدم المضارع المستمر لحاجة بتحصل في اللحظة دي.\nالتكوين: am/is/are + الفعل + ing.\nمثال: I am working now / She is cooking.\nمش بنستخدمه مع الأفعال اللي مش حركة زي like و know.',
      items: [
        { id: 'i-am-working', en: 'I am working', ar: 'بشتغل دلوقتي', kind: 'phrase',
          ex_ar: 'بتقول إنك مشغول في الشغل في اللحظة دي.', example: { en: 'I am working at home today.', ar: 'بشتغل في البيت النهاردة.' } },
        { id: 'you-are-studying', en: 'you are studying', ar: 'بتذاكر دلوقتي', kind: 'phrase',
          ex_ar: 'بتوصف حد قدامك إنه بيذاكر دلوقتي.', example: { en: 'You are studying very hard.', ar: 'بتذاكر بجد جدًا.' } },
        { id: 'he-is-playing', en: 'he is playing', ar: 'بيلعب دلوقتي', kind: 'phrase',
          ex_ar: 'بتقول إن ولد أو راجل بيلعب في اللحظة دي.', example: { en: 'He is playing with his friends.', ar: 'بيلعب مع أصحابه.' } },
        { id: 'she-is-cooking', en: 'she is cooking', ar: 'بتطبخ دلوقتي', kind: 'phrase',
          ex_ar: 'بتقول إن حد بيعمل أكل دلوقتي في المطبخ.', example: { en: 'She is cooking rice.', ar: 'بتطبخ رز.' } },
        { id: 'we-are-waiting', en: 'we are waiting', ar: 'مستنيين', kind: 'phrase',
          ex_ar: 'بتقول إن مجموعة مستنية حد أو حاجة.', example: { en: 'We are waiting for you.', ar: 'مستنيينك.' } },
        { id: 'they-are-talking', en: 'they are talking', ar: 'بيتكلموا', kind: 'phrase',
          ex_ar: 'بتوصف ناس بتتكلم مع بعض دلوقتي.', example: { en: 'They are talking about work.', ar: 'بيتكلموا عن الشغل.' } },
        { id: 'right-now', en: 'right now', ar: 'دلوقتي حالًا', kind: 'phrase',
          ex_ar: 'بتأكد إن الحاجة بتحصل في اللحظة دي بالظبط.', example: { en: 'I need it right now.', ar: 'محتاجه دلوقتي حالًا.' } },
        { id: 'listening', en: 'listening', ar: 'بيسمع', kind: 'word',
          ex_ar: 'فعل سماع في المضارع المستمر، وبييجي مع to.', example: { en: 'He is listening to music.', ar: 'بيسمع مزيكا.' } },
        { id: 'working-right-now', en: 'I am working right now.', ar: 'بشتغل دلوقتي حالًا', kind: 'sentence',
          ex_ar: 'جملة كاملة بتقول إنك مشغول في اللحظة دي.', example: { en: 'I am working right now, can I call you later?', ar: 'بشتغل دلوقتي حالًا، أكلمك بعد شوية؟' } },
        { id: 'cooking-dinner', en: 'She is cooking dinner.', ar: 'بتطبخ عشا', kind: 'sentence',
          ex_ar: 'بتقول إيه اللي بيتعمل في المطبخ دلوقتي.', example: { en: 'She is cooking dinner for the family.', ar: 'بتطبخ عشا للعيلة.' } },
        { id: 'playing-football-now', en: 'They are playing football.', ar: 'بيلعبوا كورة', kind: 'sentence',
          ex_ar: 'بتوصف نشاط مجموعة في اللحظة دي.', example: { en: 'They are playing football in the street.', ar: 'بيلعبوا كورة في الشارع.' } },
        { id: 'waiting-for-bus', en: 'We are waiting for the bus.', ar: 'مستنيين الأتوبيس', kind: 'sentence',
          ex_ar: 'جملة بتقول إنت مستني إيه دلوقتي.', example: { en: 'We are waiting for the bus at the station.', ar: 'مستنيين الأتوبيس في المحطة.' } }
      ]
    },
    {
      id: 'u9l2',
      index: 2,
      title_ar: 'النفي والسؤال المستمر',
      title_en: 'Continuous negative and questions',
      goal_ar: 'تنفي وتسأل عن اللي بيحصل دلوقتي',
      tip_ar: 'النفي: بنحط not بعد am/is/are: I am not working.\nالسؤال: بنقدّم am/is/are على الفاعل: Are you listening?\nسؤال بأداة استفهام: What are you doing?\nالرد القصير: Yes, I am. / No, I am not.',
      items: [
        { id: 'i-am-not-working', en: 'I am not working', ar: 'مش بشتغل دلوقتي', kind: 'phrase',
          ex_ar: 'نفي المضارع المستمر، وبنحط not بعد am.', example: { en: 'I am not working this week.', ar: 'مش بشتغل الأسبوع دا.' } },
        { id: 'are-you-listening', en: 'Are you listening?', ar: 'بتسمعني؟', kind: 'sentence',
          ex_ar: 'سؤال مستمر، وبيبدأ بـ are قبل الفاعل.', example: { en: 'Are you listening to the teacher?', ar: 'بتسمع المدرس؟' } },
        { id: 'is-he-coming', en: 'Is he coming?', ar: 'جاي؟', kind: 'sentence',
          ex_ar: 'سؤال عن حد جاي في الطريق دلوقتي.', example: { en: 'Is he coming with us?', ar: 'جاي معانا؟' } },
        { id: 'what-are-you-doing', en: 'What are you doing?', ar: 'بتعمل إيه؟', kind: 'sentence',
          ex_ar: 'أشهر سؤال في التليفون، وبيسأل عن نشاط دلوقتي.', example: { en: 'What are you doing at home?', ar: 'بتعمل إيه في البيت؟' } },
        { id: 'still', en: 'still', ar: 'لسه', kind: 'word',
          ex_ar: 'بتقول إن الحاجة مستمرة لحد دلوقتي.', example: { en: 'He is still sleeping.', ar: 'لسه نايم.' } },
        { id: 'why', en: 'Why?', ar: 'ليه؟', kind: 'word',
          ex_ar: 'سؤال عن السبب، وردّه بيبدأ بـ because.', example: { en: 'Why are you late?', ar: 'ليه متأخر؟' } },
        { id: 'laughing', en: 'laughing', ar: 'بيضحك', kind: 'word',
          ex_ar: 'فعل الضحك في المضارع المستمر، وبيوصف اللحظة.', example: { en: 'The children are laughing.', ar: 'العيال بيضحكوا.' } },
        { id: 'tv', en: 'TV', ar: 'تليفزيون', kind: 'word',
          ex_ar: 'اختصار television، وبنستخدمها مع watching.', example: { en: 'They are not watching TV.', ar: 'مش بيتفرجوا على التليفزيون.' } },
        { id: 'not-working-today', en: 'I am not working today.', ar: 'مش بشتغل النهاردة', kind: 'sentence',
          ex_ar: 'نفي كامل ليوم شغل، وبتنفع تعتذر بيها.', example: { en: 'I am not working today because I am ill.', ar: 'مش بشتغل النهاردة عشان أنا عيان.' } },
        { id: 'listening-to-me', en: 'Are you listening to me?', ar: 'بتسمع كلامي؟', kind: 'sentence',
          ex_ar: 'سؤال بيتقال لما تحس إن حد مش مركز معاك.', example: { en: 'Are you listening to me or to the music?', ar: 'بتسمعني ولا بتسمع المزيكا؟' } },
        { id: 'coming-to-party', en: 'Is she coming to the party?', ar: 'جاية الحفلة؟', kind: 'sentence',
          ex_ar: 'سؤال عن حضور حد لحفلة قريبة.', example: { en: 'Is she coming to the party tonight?', ar: 'جاية الحفلة النهاردة بالليل؟' } },
        { id: 'doing-now', en: 'What are you doing now?', ar: 'بتعمل إيه دلوقتي؟', kind: 'sentence',
          ex_ar: 'سؤال مباشر عن اللحظة الحالية.', example: { en: 'What are you doing now, can we talk?', ar: 'بتعمل إيه دلوقتي، نقدر نتكلم؟' } }
      ]
    },
    {
      id: 'u9l3',
      index: 3,
      title_ar: 'الماضي المستمر',
      title_en: 'Past continuous',
      goal_ar: 'تحكي عن حاجة كانت بتحصل في وقت فات',
      tip_ar: 'الماضي المستمر بيقول إن حاجة كانت شغالة في وقت معين فات.\nالتكوين: was/were + الفعل + ing.\nwas مع I وhe وshe وit، وwere مع we وyou وthey.\nبنستخدمه كتير مع when عشان نقطع حكاية بحكاية.',
      items: [
        { id: 'i-was-working', en: 'I was working', ar: 'كنت بشتغل', kind: 'phrase',
          ex_ar: 'بتقول إنك كنت مشغول في وقت فات، وممكن حاجة قطعته.', example: { en: 'I was working when he called.', ar: 'كنت بشتغل لما كلمني.' } },
        { id: 'she-was-cooking', en: 'she was cooking', ar: 'كانت بتطبخ', kind: 'phrase',
          ex_ar: 'بتوصف نشاط ست في المطبخ في وقت فات.', example: { en: 'She was cooking dinner at seven.', ar: 'كانت بتطبخ عشا الساعة سبعة.' } },
        { id: 'they-were-playing', en: 'they were playing', ar: 'كانوا بيلعبوا', kind: 'phrase',
          ex_ar: 'بتوصف مجموعة كانت بتلعب في وقت فات.', example: { en: 'They were playing outside.', ar: 'كانوا بيلعبوا بره.' } },
        { id: 'it-was-raining', en: 'it was raining', ar: 'كانت بتمطر', kind: 'phrase',
          ex_ar: 'بتتكلم عن الجو في وقت فات، وبنستخدم it.', example: { en: 'It was raining this morning.', ar: 'كانت بتمطر الصبح.' } },
        { id: 'waiting', en: 'waiting', ar: 'مستني', kind: 'word',
          ex_ar: 'فعل الاستنّا في المستمر، وبييجي مع for.', example: { en: 'We were waiting for an hour.', ar: 'كنا مستنيين ساعة.' } },
        { id: 'sleeping', en: 'sleeping', ar: 'نايم', kind: 'word',
          ex_ar: 'فعل النوم في المستمر، وبيوصف حالة حد.', example: { en: 'He was sleeping on the sofa.', ar: 'كان نايم على الكنبة.' } },
        { id: 'talking', en: 'talking', ar: 'بيتكلم', kind: 'word',
          ex_ar: 'فعل الكلام في المستمر، وبييجي مع to أو about.', example: { en: 'They were talking loudly.', ar: 'كانوا بيتكلموا بصوت عالي.' } },
        { id: 'all-night', en: 'all night', ar: 'طول الليل', kind: 'phrase',
          ex_ar: 'المدة كلها من أول الليل لآخره.', example: { en: 'I could not sleep all night.', ar: 'مكنتش أقدر أنام طول الليل.' } },
        { id: 'working-at-eight', en: 'I was working at eight.', ar: 'كنت بشتغل الساعة تمانية', kind: 'sentence',
          ex_ar: 'بتحدد وقت كنت فيه مشغول، وبنستخدم at مع الساعة.', example: { en: 'I was working at eight this morning.', ar: 'كنت بشتغل الساعة تمانية الصبح.' } },
        { id: 'cooking-when-arrived', en: 'She was cooking when I arrived.', ar: 'كانت بتطبخ لما وصلت', kind: 'sentence',
          ex_ar: 'حكايتين: واحدة مستمرة وواحدة قطعتها.', example: { en: 'She was cooking when I arrived at the house.', ar: 'كانت بتطبخ لما وصلت البيت.' } },
        { id: 'playing-in-park', en: 'They were playing in the park.', ar: 'كانوا بيلعبوا في الجنينة', kind: 'sentence',
          ex_ar: 'بتوصف مكان ونشاط في وقت فات.', example: { en: 'They were playing in the park after school.', ar: 'كانوا بيلعبوا في الجنينة بعد المدرسة.' } },
        { id: 'raining-all-night', en: 'It was raining all night.', ar: 'كانت بتمطر طول الليل', kind: 'sentence',
          ex_ar: 'جملة عن الجو استمرت مدة كاملة.', example: { en: 'It was raining all night and the street was wet.', ar: 'كانت بتمطر طول الليل والشارع كان مبلول.' } }
      ]
    },
    {
      id: 'u9l4',
      index: 4,
      title_ar: 'while و when',
      title_en: 'While and when',
      goal_ar: 'تربط حكايتين حصلوا في نفس الوقت',
      tip_ar: 'while بتيجي مع الحاجة اللي كانت مستمرة: while I was cooking.\nwhen بتيجي مع الحاجة اللي حصلت وقطعت التانية: when the phone rang.\nالماضي المستمر بيرسم الخلفية، والماضي البسيط بيقول اللي حصل.\nبنستخدم suddenly للحاجة اللي جت من غير ميعاد.',
      items: [
        { id: 'while', en: 'while', ar: 'بينما', kind: 'word',
          ex_ar: 'بتربط حكاية مستمرة بحكاية تانية، وبتيجي قبل الماضي المستمر.', example: { en: 'While I was studying, he called me.', ar: 'وأنا بذاكر، كلمني.' } },
        { id: 'when', en: 'when', ar: 'لما', kind: 'word',
          ex_ar: 'بتحط حاجة حصلت في وقت معين، وبتيجي قبل الماضي البسيط.', example: { en: 'When I arrived, they were eating.', ar: 'لما وصلت، كانوا بياكلوا.' } },
        { id: 'suddenly', en: 'suddenly', ar: 'فجأة', kind: 'word',
          ex_ar: 'بتقول إن الحاجة حصلت من غير مقدمات، وبتيجي في أول الجملة.', example: { en: 'Suddenly, the light went out.', ar: 'فجأة النور قطع.' } },
        { id: 'rang', en: 'rang', ar: 'رن', kind: 'word',
          ex_ar: 'ماضي ring، وبنستخدمها مع التليفون والجرس.', example: { en: 'The phone rang twice.', ar: 'التليفون رن مرتين.' } },
        { id: 'lived', en: 'lived', ar: 'عشت', kind: 'word',
          ex_ar: 'ماضي live، يعني سكنت في مكان فترة.', example: { en: 'I lived in Cairo for two years.', ar: 'عشت في القاهرة سنتين.' } },
        { id: 'started', en: 'started', ar: 'بدأت', kind: 'word',
          ex_ar: 'ماضي start، وبتنفع مع أي حاجة بدأت.', example: { en: 'It started to rain.', ar: 'بدأت تمطر.' } },
        { id: 'ended', en: 'ended', ar: 'خلصت', kind: 'word',
          ex_ar: 'خلصت في الماضي، وعكسها started يعني بدأت.', example: { en: 'The film ended at ten.', ar: 'الفيلم خلص الساعة عشرة.' } },
        { id: 'happened', en: 'happened', ar: 'حصلت', kind: 'word',
          ex_ar: 'ماضي happen، وبنستخدمها في السؤال عن حاجة حصلت.', example: { en: 'What happened last night?', ar: 'حصل إيه امبارح بالليل؟' } },
        { id: 'cooking-phone-rang', en: 'While I was cooking, the phone rang.', ar: 'وأنا بطبخ، التليفون رن', kind: 'sentence',
          ex_ar: 'حكاية مستمرة قطعتها حكاية سريعة.', example: { en: 'While I was cooking, the phone rang twice.', ar: 'وأنا بطبخ، التليفون رن مرتين.' } },
        { id: 'arrived-eating', en: 'When she arrived, we were eating.', ar: 'لما وصلت، كنا بناكل', kind: 'sentence',
          ex_ar: 'الحكاية المستمرة كانت شغالة لما حاجة حصلت.', example: { en: 'When she arrived, we were eating lunch.', ar: 'لما وصلت، كنا بناكل غدا.' } },
        { id: 'walking-when-saw', en: 'I was walking when I saw him.', ar: 'كنت بمشي لما شفته', kind: 'sentence',
          ex_ar: 'مقابلة حصلت وإنت في نص نشاط تاني.', example: { en: 'I was walking when I saw him at the corner.', ar: 'كنت بمشي لما شفته على الناصية.' } },
        { id: 'talking-i-left', en: 'While they were talking, I left.', ar: 'وهم بيتكلموا، أنا مشيت', kind: 'sentence',
          ex_ar: 'حاجة حصلت في نفس وقت حكاية مستمرة.', example: { en: 'While they were talking, I left the room.', ar: 'وهم بيتكلموا، أنا خرجت من الأوضة.' } }
      ]
    },
    {
      id: 'u9l5',
      index: 5,
      title_ar: 'حياة يومية مستمرة',
      title_en: 'Everyday continuous',
      goal_ar: 'توصف اللي الناس لابساه وبعملوه دلوقتي',
      tip_ar: 'بنستخدم المستمر لوصف اللبس والحمل والبحث عن حاجة.\nwear بتبقى wearing، وhold بتبقى holding.\nlook for معناها بيدور على، و think about معناها بيفكر في.\nلو النشاط مستمر مش لحظة واحدة، برضه بنستخدم المستمر.',
      items: [
        { id: 'wearing', en: 'wearing', ar: 'لابس', kind: 'word',
          ex_ar: 'بتوصف الهدوم اللي حد لابسها دلوقتي.', example: { en: 'He is wearing a blue shirt.', ar: 'لابس قميص أزرق.' } },
        { id: 'holding', en: 'holding', ar: 'ماسك', kind: 'word',
          ex_ar: 'بتقول إن حد شايل حاجة في إيده.', example: { en: 'She is holding a cup of coffee.', ar: 'ماسكة كوباية قهوة.' } },
        { id: 'looking-for', en: 'looking for', ar: 'بدور على', kind: 'phrase',
          ex_ar: 'بتدور على حاجة ضايعة أو حد، وبعدها الحاجة على طول.', example: { en: 'He is looking for his phone.', ar: 'بيدور على تليفونه.' } },
        { id: 'trying', en: 'trying', ar: 'بحاول', kind: 'word',
          ex_ar: 'بتقول إنك بتحاول تعمل حاجة، وممكن متكونش خلصتها.', example: { en: 'I am trying to study.', ar: 'بحاول أذاكر.' } },
        { id: 'thinking-about', en: 'thinking about', ar: 'بفكر في', kind: 'phrase',
          ex_ar: 'بتقول إن حاجة في دماغك، وبعدها الموضوع.', example: { en: 'I am thinking about the trip.', ar: 'بفكر في الرحلة.' } },
        { id: 'children', en: 'children', ar: 'عيال', kind: 'word',
          ex_ar: 'جمع child، وبنستخدمها للأولاد الصغيرين.', example: { en: 'The children are playing.', ar: 'العيال بيلعبوا.' } },
        { id: 'outside', en: 'outside', ar: 'بره', kind: 'word',
          ex_ar: 'مكان خارج البيت أو الأوضة، عكس inside.', example: { en: 'They are waiting outside.', ar: 'مستنيين بره.' } },
        { id: 'lunch', en: 'lunch', ar: 'غدا', kind: 'word',
          ex_ar: 'وجبة نص النهار، بين الفطار والعشا.', example: { en: 'We are having lunch at two.', ar: 'بناكل غدا الساعة اتنين.' } },
        { id: 'wearing-black-dress', en: 'She is wearing a black dress.', ar: 'لابسة فستان أسود', kind: 'sentence',
          ex_ar: 'وصف لبس في اللحظة دي، وبنستخدم is مع she.', example: { en: 'She is wearing a black dress at the party.', ar: 'لابسة فستان أسود في الحفلة.' } },
        { id: 'looking-for-keys', en: 'I am looking for my keys.', ar: 'بدور على مفاتيحي', kind: 'sentence',
          ex_ar: 'جملة بتقول إنت بتدور على إيه دلوقتي.', example: { en: 'I am looking for my keys in the kitchen.', ar: 'بدور على مفاتيحي في المطبخ.' } },
        { id: 'trying-learn-english', en: 'They are trying to learn English.', ar: 'بيحاولوا يتعلموا إنجليزي', kind: 'sentence',
          ex_ar: 'بتوصف محاولة مستمرة، وبعد trying بنحط to.', example: { en: 'They are trying to learn English every day.', ar: 'بيحاولوا يتعلموا إنجليزي كل يوم.' } },
        { id: 'having-lunch-now', en: 'We are having lunch now.', ar: 'بناكل غدا دلوقتي', kind: 'sentence',
          ex_ar: 'جملة قصيرة في التليفون بتقول إنت بتعمل إيه.', example: { en: 'We are having lunch now, can I call you back?', ar: 'بناكل غدا دلوقتي، أكلمك تاني؟' } }
      ]
    }
  ]
},
{
  id: 'u10',
  index: 10,
  title_ar: 'الشرط والطلب المؤدب',
  title_en: 'Polite requests and conditions',
  level: 'A2',
  lessons: [
    {
      id: 'u10l1',
      index: 1,
      title_ar: 'الطلب المؤدب',
      title_en: 'Polite requests',
      goal_ar: 'تطلب حاجة بأدب من غير ما تفرض على حد',
      tip_ar: 'عشان تطلب بأدب بنستخدم Could you أو Would you بدل Can you.\nبنحط please في آخر الطلب أو أوله.\nبنقول excuse me قبل ما نسأل غريب في الشارع.\nالرد المؤدب: Certainly / Of course / I am sorry, I cannot.',
      items: [
        { id: 'could-you', en: 'Could you...?', ar: 'ممكن تعمل...؟', kind: 'sentence',
          ex_ar: 'بداية طلب مؤدب، وبعدها الفعل في المصدر.', example: { en: 'Could you close the door, please?', ar: 'ممكن تقفل الباب، لو سمحت؟' } },
        { id: 'would-you', en: 'Would you...?', ar: 'تحب...؟', kind: 'sentence',
          ex_ar: 'طلب أو عرض مؤدب، وبتيجي قبل الفعل على طول.', example: { en: 'Would you like some tea?', ar: 'تحب تشرب شاي؟' } },
        { id: 'excuse-me', en: 'excuse me', ar: 'عن إذنك', kind: 'phrase',
          ex_ar: 'بتقولها قبل ما تسأل حد غريب أو تدخل في كلامه.', example: { en: 'Excuse me, where is the station?', ar: 'عن إذنك، المحطة فين؟' } },
        { id: 'help-me', en: 'help me', ar: 'ساعدني', kind: 'phrase',
          ex_ar: 'طلب مساعدة مباشر، وبنخففه بـ please أو could.', example: { en: 'Please help me with this box.', ar: 'ساعدني في الكرتونة دي، لو سمحت.' } },
        { id: 'a-favour', en: 'a favour', ar: 'معروف', kind: 'phrase',
          ex_ar: 'خدمة صغيرة بتطلبها من صاحبك، وبتيجي مع do me.', example: { en: 'I need a favour.', ar: 'محتاج معروف.' } },
        { id: 'slowly', en: 'slowly', ar: 'ببطء', kind: 'word',
          ex_ar: 'بتطلب من حد يتكلم أو يمشي أهدى.', example: { en: 'Please speak slowly.', ar: 'اتكلم ببطء، لو سمحت.' } },
        { id: 'possible', en: 'possible', ar: 'ممكن', kind: 'word',
          ex_ar: 'بتسأل لو الحاجة ممكنة، وبتيجي مع it is.', example: { en: 'It is possible to change the room.', ar: 'ممكن نغير الأوضة.' } },
        { id: 'kind', en: 'kind', ar: 'لطيف', kind: 'word',
          ex_ar: 'بتوصف حد طيب، وبنشكره بـ that is very kind.', example: { en: 'That is very kind of you.', ar: 'دا لطف كبير منك.' } },
        { id: 'open-window-please', en: 'Could you open the window, please?', ar: 'ممكن تفتح الشباك، لو سمحت؟', kind: 'sentence',
          ex_ar: 'طلب مؤدب كامل، وبنستخدم could مع please.', example: { en: 'Could you open the window, please? It is hot.', ar: 'ممكن تفتح الشباك، لو سمحت؟ الدنيا حر.' } },
        { id: 'help-with-bag', en: 'Would you help me with this bag?', ar: 'ممكن تساعدني في الشنطة دي؟', kind: 'sentence',
          ex_ar: 'طلب مساعدة من حد قريب منك.', example: { en: 'Would you help me with this bag, please?', ar: 'ممكن تساعدني في الشنطة دي، لو سمحت؟' } },
        { id: 'excuse-time', en: 'Excuse me, could you tell me the time?', ar: 'عن إذنك، ممكن تقولي الساعة؟', kind: 'sentence',
          ex_ar: 'سؤال غريب في الشارع، وبنبدأه بـ excuse me.', example: { en: 'Excuse me, could you tell me the time, please?', ar: 'عن إذنك، ممكن تقولي الساعة، لو سمحت؟' } },
        { id: 'do-me-favour', en: 'Can you do me a favour?', ar: 'ممكن تعملي معروف؟', kind: 'sentence',
          ex_ar: 'مقدمة قبل ما تطلب حاجة من صاحبك.', example: { en: 'Can you do me a favour and call the office?', ar: 'ممكن تعملي معروف وتكلم المكتب؟' } }
      ]
    },
    {
      id: 'u10l2',
      index: 2,
      title_ar: 'الطلب الراقي',
      title_en: 'Would like',
      goal_ar: 'تطلب وتدعو بأسلوب راقي',
      tip_ar: 'would like أرقى من want، وبعدها اسم أو to + فعل.\nI would like اختصارها I\'d like، و I\'d love to معناها نفسي جدًا.\nMay I أسلوب رسمي جدًا للأذن: May I come in?\nالرد: Certainly / Of course.',
      items: [
        { id: 'would-like-to', en: 'would like to', ar: 'عايز أعمل', kind: 'phrase',
          ex_ar: 'طلب راقي جدا، وبعدها الفعل في المصدر.', example: { en: 'I would like to try this shirt.', ar: 'عايز أجرب القميص دا.' } },
        { id: 'id-like', en: "I'd like", ar: 'نفسي في', kind: 'phrase',
          ex_ar: 'اختصار I would like، وبتيجي قبل الاسم على طول.', example: { en: "I'd like a cup of coffee.", ar: 'عايز كوباية قهوة.' } },
        { id: 'id-love-to', en: "I'd love to", ar: 'نفسي جدًا', kind: 'phrase',
          ex_ar: 'حماس أكتر من I would like، وبعدها فعل بـ to.', example: { en: "I'd love to come with you.", ar: 'نفسي أجي معاك.' } },
        { id: 'may-i', en: 'May I...?', ar: 'ممكن أ...؟', kind: 'sentence',
          ex_ar: 'أسلوب رسمي تطلب بيه إذن، وبعده الفعل في المصدر.', example: { en: 'May I ask a question?', ar: 'ممكن أسأل سؤال؟' } },
        { id: 'certainly', en: 'certainly', ar: 'أكيد', kind: 'word',
          ex_ar: 'رد بالموافقة بشكل مؤدب ورسمي.', example: { en: 'Certainly, I can help you.', ar: 'أكيد، أقدر أساعدك.' } },
        { id: 'try', en: 'try', ar: 'أجرب', kind: 'word',
          ex_ar: 'بتجرب حاجة قبل ما تقرر، زي هدوم أو أكل.', example: { en: 'I want to try this dress.', ar: 'عايز أجرب الفستان دا.' } },
        { id: 'view', en: 'view', ar: 'منظر', kind: 'word',
          ex_ar: 'اللي بتشوفه من الشباك أو من مكان عالي.', example: { en: 'The room has a nice view.', ar: 'الأوضة ليها منظر حلو.' } },
        { id: 'join', en: 'join', ar: 'أنضم', kind: 'word',
          ex_ar: 'بتنضم لمجموعة أو نشاط مع ناس.', example: { en: 'Do you want to join us?', ar: 'تحب تنضم لينا؟' } },
        { id: 'book-table-two', en: "I'd like to book a table for two.", ar: 'عايز أحجز ترابيزة لاتنين', kind: 'sentence',
          ex_ar: 'حجز في مطعم، وبنستخدم for مع العدد.', example: { en: "I'd like to book a table for two at eight.", ar: 'عايز أحجز ترابيزة لاتنين الساعة تمانية.' } },
        { id: 'join-us-question', en: 'Would you like to join us?', ar: 'تحب تنضم لينا؟', kind: 'sentence',
          ex_ar: 'دعوة مؤدبة، وردّها بيبدأ بـ I would love to.', example: { en: 'Would you like to join us for lunch?', ar: 'تحب تنضم لينا على الغدا؟' } },
        { id: 'may-i-come-in', en: 'May I come in?', ar: 'ممكن أدخل؟', kind: 'sentence',
          ex_ar: 'طلب إذن رسمي قبل ما تدخل مكان.', example: { en: 'May I come in? I have an appointment.', ar: 'ممكن أدخل؟ عندي ميعاد.' } },
        { id: 'love-visit-japan', en: "I'd love to visit Japan.", ar: 'نفسي أزور اليابان', kind: 'sentence',
          ex_ar: 'بتقول أمنية بتحبها، وبنستخدم I would love to.', example: { en: "I'd love to visit Japan next year.", ar: 'نفسي أزور اليابان السنة الجاية.' } }
      ]
    },
    {
      id: 'u10l3',
      index: 3,
      title_ar: 'الشرط بـ if',
      title_en: 'First conditional',
      goal_ar: 'تربط شرط بنتيجة في المستقبل',
      tip_ar: 'الشرط الأول: if + مضارع بسيط، وبعدها will + فعل.\nمثال: If it rains, I will stay at home.\nمش بنستخدم will بعد if في نفس الجملة.\nunless معناها إلا لو، وبتعوض if not.',
      items: [
        { id: 'if', en: 'if', ar: 'لو', kind: 'word',
          ex_ar: 'بداية الشرط، وبعدها مضارع بسيط مش will.', example: { en: 'If you are tired, go to bed.', ar: 'لو تعبان، روح نام.' } },
        { id: 'unless', en: 'unless', ar: 'إلا لو', kind: 'word',
          ex_ar: 'شرط بالنفي، يعني إلا لو الحاجة حصلت.', example: { en: 'I will not go unless you come.', ar: 'مش هروح إلا لو جيت.' } },
        { id: 'if-you-want', en: 'if you want', ar: 'لو تحب', kind: 'phrase',
          ex_ar: 'بتسيب الخيار لللي قدامك، وبتخفف الطلب.', example: { en: 'If you want, we can meet later.', ar: 'لو تحب، نقدر نتقابل بعد شوية.' } },
        { id: 'pass', en: 'pass', ar: 'أنجح', kind: 'word',
          ex_ar: 'بتنجح في امتحان، وعكسها fail.', example: { en: 'She will pass the test.', ar: 'هتنجح في الامتحان.' } },
        { id: 'exam', en: 'exam', ar: 'امتحان', kind: 'word',
          ex_ar: 'امتحان رسمي كبير، زي امتحان آخر السنة.', example: { en: 'The exam is on Sunday.', ar: 'الامتحان يوم الحد.' } },
        { id: 'weather', en: 'weather', ar: 'جو', kind: 'word',
          ex_ar: 'حالة الجو من حر وبرد ومطر، وبنستخدمها مع is.', example: { en: 'The weather is cold today.', ar: 'الجو برد النهاردة.' } },
        { id: 'hurry', en: 'hurry', ar: 'أستعجل', kind: 'word',
          ex_ar: 'بتتحرك بسرعة عشان متتأخرش.', example: { en: 'Hurry, the bus is coming.', ar: 'استعجل، الأتوبيس جاي.' } },
        { id: 'ready', en: 'ready', ar: 'جاهز', kind: 'word',
          ex_ar: 'خلصت التحضير وبقيت مستعد.', example: { en: 'Are you ready for the trip?', ar: 'جاهز للرحلة؟' } },
        { id: 'if-rains-stay', en: 'If it rains, I will stay at home.', ar: 'لو مطرت، هقعد في البيت', kind: 'sentence',
          ex_ar: 'شرط ونتيجته، والنتيجة بـ will.', example: { en: 'If it rains, I will stay at home and read.', ar: 'لو مطرت، هقعد في البيت وأقرا.' } },
        { id: 'if-study-pass', en: 'If you study, you will pass the exam.', ar: 'لو ذاكرت، هتنجح في الامتحان', kind: 'sentence',
          ex_ar: 'نصيحة على شكل شرط، وبنستخدم will في النتيجة.', example: { en: 'If you study, you will pass the exam this year.', ar: 'لو ذاكرت، هتنجح في الامتحان السنة دي.' } },
        { id: 'if-time-call', en: 'If I have time, I will call you.', ar: 'لو عندي وقت، هكلمك', kind: 'sentence',
          ex_ar: 'وعد مشروط، وبنستخدم مضارع بعد if.', example: { en: 'If I have time, I will call you after work.', ar: 'لو عندي وقت، هكلمك بعد الشغل.' } },
        { id: 'weather-go-out', en: 'We will go out if the weather is good.', ar: 'هنخرج لو الجو حلو', kind: 'sentence',
          ex_ar: 'الشرط بييجي في الآخر كمان، والمعنى نفسه.', example: { en: 'We will go out if the weather is good tomorrow.', ar: 'هنخرج لو الجو حلو بكرة.' } }
      ]
    },
    {
      id: 'u10l4',
      index: 4,
      title_ar: 'الشرط مع could و would',
      title_en: 'Could and would in conditions',
      goal_ar: 'تتكلم عن حاجة كانت ممكنة أو كنت هتعملها',
      tip_ar: 'could معناها كان يقدر، و would معناها كان هيعمل.\nفي الشرط التخيلي بنقول: If I had money, I would buy a car.\nبعد if بنستخدم الماضي، وفي النتيجة بنستخدم would.\nبنستخدم could عشان نخفف الطلب: Could you help me?',
      items: [
        { id: 'could', en: 'could', ar: 'كان يقدر', kind: 'word',
          ex_ar: 'ماضي can، وبتنفع تخفف بيها الطلب كمان.', example: { en: 'I could not sleep last night.', ar: 'مكنتش أقدر أنام امبارح بالليل.' } },
        { id: 'would', en: 'would', ar: 'كان هيعمل', kind: 'word',
          ex_ar: 'بتتكلم عن حاجة كنت هتعملها في موقف تخيلي.', example: { en: 'I would buy it if I had money.', ar: 'كنت اشتريته لو معايا فلوس.' } },
        { id: 'if-i-could', en: 'if I could', ar: 'لو أقدر', kind: 'phrase',
          ex_ar: 'بداية شرط تخيلي، وبعدها كنت هعمل حاجة.', example: { en: 'If I could, I would travel every year.', ar: 'لو أقدر، كنت سافرت كل سنة.' } },
        { id: 'invited', en: 'invited', ar: 'عزمت', kind: 'word',
          ex_ar: 'ماضي invite، يعني طلبت من حد يجي.', example: { en: 'She invited all her friends.', ar: 'عزمت كل أصحابها.' } },
        { id: 'choose', en: 'choose', ar: 'أختار', kind: 'word',
          ex_ar: 'بتختار من بين حاجات، وبتيجي مع from أو بين اختيارين.', example: { en: 'You can choose any colour.', ar: 'تقدر تختار أي لون.' } },
        { id: 'pick', en: 'pick', ar: 'أختار من بين', kind: 'word',
          ex_ar: 'زي choose بالظبط، بس أكتر استخدامًا في الكلام.', example: { en: 'Pick one from the menu.', ar: 'اختار واحد من المنيو.' } },
        { id: 'wait', en: 'wait', ar: 'أستنى', kind: 'word',
          ex_ar: 'بتقعد تستنى حد أو حاجة، وبتيجي مع for.', example: { en: 'Please wait here.', ar: 'استنى هنا، لو سمحت.' } },
        { id: 'change', en: 'change', ar: 'أغيّر', kind: 'word',
          ex_ar: 'بتغير حاجة لحاجة تانية، زي أوضة أو خطة.', example: { en: 'I want to change my room.', ar: 'عايز أغير أوضتي.' } },
        { id: 'if-could-help', en: 'If I could, I would help you.', ar: 'لو أقدر، كنت ساعدتك', kind: 'sentence',
          ex_ar: 'شرط تخيلي ونتيجته بـ would.', example: { en: 'If I could, I would help you with the work.', ar: 'لو أقدر، كنت ساعدتك في الشغل.' } },
        { id: 'if-money-buy-car', en: 'If I had more money, I would buy a car.', ar: 'لو معايا فلوس أكتر، كنت اشتريت عربية', kind: 'sentence',
          ex_ar: 'شرط غير حقيقي دلوقتي، وبنستخدم had مع would.', example: { en: 'If I had more money, I would buy a car this year.', ar: 'لو معايا فلوس أكتر، كنت اشتريت عربية السنة دي.' } },
        { id: 'invited-you-come', en: 'Would you come if I invited you?', ar: 'هتيجي لو عزمتك؟', kind: 'sentence',
          ex_ar: 'سؤال تخيلي، وبيدأ بـ would.', example: { en: 'Would you come if I invited you to dinner?', ar: 'هتيجي لو عزمتك على العشا؟' } },
        { id: 'if-i-were-you', en: 'If I were you, I would wait.', ar: 'لو كنت مكانك، كنت استنيت', kind: 'sentence',
          ex_ar: 'أشهر جملة نصيحة، وبنستخدم were مع I في الشرط.', example: { en: 'If I were you, I would wait until tomorrow.', ar: 'لو كنت مكانك، كنت استنيت لبكرة.' } }
      ]
    },
    {
      id: 'u10l5',
      index: 5,
      title_ar: 'مواقف حقيقية',
      title_en: 'Real situations',
      goal_ar: 'تتصرف بالكلام المؤدب في المطعم والفندق والشغل',
      tip_ar: 'في المطعم بنقول Could I have the bill, please.\nفي الفندق بنقول Is it possible to change my room.\nفي الشغل بنقول Could you send it by email.\nلو مش هتقدر تساعد، بنقول I am afraid I cannot بشكل مؤدب.',
      items: [
        { id: 'could-have-bill', en: 'Could I have the bill, please?', ar: 'ممكن الحساب، لو سمحت؟', kind: 'sentence',
          ex_ar: 'طلب الحساب في المطعم بأدب.', example: { en: 'Could I have the bill, please? We are leaving.', ar: 'ممكن الحساب، لو سمحت؟ إحنا ماشيين.' } },
        { id: 'would-you-mind-waiting', en: 'Would you mind waiting?', ar: 'ممكن تستنى؟', kind: 'sentence',
          ex_ar: 'طلب مؤدب جدًا للاستنّا، وردّه بيبقى Not at all.', example: { en: 'Would you mind waiting for five minutes?', ar: 'ممكن تستنى خمس دقايق؟' } },
        { id: 'afraid-cannot', en: "I'm afraid I can't.", ar: 'للأسف مش هقدر', kind: 'sentence',
          ex_ar: 'رفض مؤدب من غير ما تزعل حد.', example: { en: "I'm afraid I can't come tonight.", ar: 'للأسف مش هقدر أجي النهاردة بالليل.' } },
        { id: 'that-would-be-great', en: 'That would be great.', ar: 'دا هيبقى عظيم', kind: 'sentence',
          ex_ar: 'رد حماسي على عرض أو اقتراح.', example: { en: 'That would be great, thank you.', ar: 'دا هيبقى عظيم، شكرًا.' } },
        { id: 'if-need-anything-ask', en: 'If you need anything, just ask.', ar: 'لو محتاج أي حاجة، اطلب', kind: 'sentence',
          ex_ar: 'جملة خدمة بتقولها لضيف أو زميل.', example: { en: 'If you need anything, just ask the reception.', ar: 'لو محتاج أي حاجة، اطلب من الاستقبال.' } },
        { id: 'would-you-like-help', en: 'Would you like me to help?', ar: 'تحب أساعدك؟', kind: 'sentence',
          ex_ar: 'عرض مساعدة مؤدب، وبيرد عليه بـ Yes, please.', example: { en: 'Would you like me to help with the bags?', ar: 'تحب أساعدك في الشنط؟' } },
        { id: 'would-rather-stay', en: 'I would rather stay at home.', ar: 'أفضل أقعد في البيت', kind: 'sentence',
          ex_ar: 'بتقول تفضيلك بين اختيارين، وبعدها الفعل مصدر.', example: { en: 'I would rather stay at home tonight.', ar: 'أفضل أقعد في البيت النهاردة بالليل.' } },
        { id: 'instead', en: 'instead', ar: 'بدل كده', kind: 'word',
          ex_ar: 'بتقترح بديل، وبتيجي في آخر الجملة.', example: { en: 'We can meet at six instead.', ar: 'نقدر نتقابل الساعة ستة بدل كده.' } },
        { id: 'mind', en: 'mind', ar: 'تمانع', kind: 'word',
          ex_ar: 'في الطلب المؤدب would you mind معناها تمانع، وبعدها فعل بـ ing.', example: { en: 'Do you mind if I open the window?', ar: 'تمانع لو فتحت الشباك؟' } },
        { id: 'meet-six-instead', en: 'Could we meet at six instead?', ar: 'نقدر نتقابل الساعة ستة بدل كده؟', kind: 'sentence',
          ex_ar: 'اقتراح بديل مؤدب بدل الميعاد الأصلي.', example: { en: 'Could we meet at six instead of five?', ar: 'نقدر نتقابل الساعة ستة بدل خمسة؟' } },
        { id: 'possible-change-room', en: 'Is it possible to change my room?', ar: 'ممكن أغير أوضتي؟', kind: 'sentence',
          ex_ar: 'طلب في الفندق بأسلوب مؤدب.', example: { en: 'Is it possible to change my room to a quiet one?', ar: 'ممكن أغير أوضتي لوضي هادية؟' } },
        { id: 'send-by-email', en: 'Could you send it by email?', ar: 'ممكن تبعته بالإيميل؟', kind: 'sentence',
          ex_ar: 'طلب شغل شائع، وبنستخدم by مع الوسيلة.', example: { en: 'Could you send it by email before Friday?', ar: 'ممكن تبعته بالإيميل قبل الجمعة؟' } }
      ]
    }
  ]
}
];

CURRICULUM.units.push(...UNITS_6_10);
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

     const plan = buildLessonPlan(lesson);          // ١٦–١٨ تمرين لكل درس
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
function pickDistractors(lesson, unit, item, count, lang, seedText, bannedTexts, allowedKinds) {
  const banned = {};
  (bannedTexts || []).forEach(function (t) { banned[normalizeAnswer(t, lang)] = true; });
  const correctKeyAr = normalizeArabic(item.ar);
  const correctText = lang === 'ar' ? item.ar : item.en;
  const seen = {};
  const picked = [];
  const itemKind = itemKindOf(item);

  function build(source, sameKindOnly) {
    return source.filter(function (x) {
      if (x.id === item.id && x.en === item.en) return false;
      const kind = itemKindOf(x);
      if (allowedKinds && allowedKinds.indexOf(kind) < 0) return false;
      if (sameKindOnly && kind !== itemKind) return false;
      const arKey = normalizeArabic(x.ar);
      if (arKey === correctKeyAr) return false;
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

  const sources = [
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
      seen[arKey] = true;
      picked.push(cand);
    }
  }
  return picked;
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
  const items = lesson.items;
  const maxExercises = opts.maxExercises || 18;

  /* ترتيب الأنواع بيتولّد لكل درس ببذرة من lesson.id — الشكل يتغير بين الدروس ويثبت في نفس الدرس */
  const orderSeed = seedText.split('').reduce(function (a, c) { return (a * 31 + c.charCodeAt(0)) % 100000; }, 7);
  const rec = items.map(function (it, i) {
    const k = (i + orderSeed) % 3;
    return k === 2
      ? makeListenChoice(lesson, unit, it, 0, seedText)
      : makeMeaningChoice(lesson, unit, it, 0, seedText);
  });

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

  const wordItems = items.filter(function (it) { return itemKindOf(it) !== 'sentence'; });
  const sentenceItems = items.filter(function (it) { return itemKindOf(it) === 'sentence'; });
  let fillCount = 0;
  for (let s = 0; s < sentenceItems.length && fillCount < 2; s++) {
    for (let w = 0; w < wordItems.length; w++) {
      const tokens = wordTokens(sentenceItems[s].en);
      if (findContiguous(tokens, wordTokens(wordItems[w].en)) >= 0) {
        specials.push({ kind: 'fill', sentence: sentenceItems[s], word: wordItems[w] });
        fillCount++;
        break;
      }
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
    } else {
      const ex = makeFillBlank(lesson, unit, next.sentence, next.word, 0, seedText);
      if (ex) plan.push(ex);
    }
  };

  rec.forEach(function (ex, i) {
    plan.push(ex);
    if (i === 2) pushProd();
    if (i === 3) pushSpecial();
    if (i === 4) pushProd();
    if (i === 5) pushSpecial();
    if (i === 6) pushProd();
    if (i === 8) pushSpecial();
    if (i === 9) pushProd();
  });
  while (prod.length) pushProd();
  while (specials.length) pushSpecial();

  /* القص: بنشيل الزيادة من التمارين الإضافية الأول، عشان كل عنصر في الدرس يفضل ظاهر في تمرين تعرّف. */
  const finalList = plan.slice();
  while (finalList.length > maxExercises) {
    let dropAt = -1;
    for (let i = finalList.length - 1; i >= 0; i--) {
      const t = finalList[i].type;
      if (t !== 'meaning_choice' && t !== 'listen_choice') { dropAt = i; break; }
    }
    if (dropAt < 0) dropAt = finalList.length - 1;
    finalList.splice(dropAt, 1);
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
    res.correct = !!typed && (exercise.accept || []).indexOf(typed) >= 0;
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
  speakEnglish
};


/* ==== content/placement.js ==== */
/* ڤيولينجو — اختبار تحديد المستوى (content/placement.js)
   ======================================================
   ٢٥ سؤال اختيار من متعدد، ٥ مستويات × ٥ أسئلة، من السهل للصعب.
   كل مستوى مربوط بوحدة من المنهج. النتيجة مش رقم وبس: بتحدد الوحدة اللي المستخدم يبدأ منها.
   السؤال إجابته الصح واحدة، والتصحيح بالمعرّف (answer_id) مش بالنص.
*/
const PLACEMENT_LEVELS = 5;
const PLACEMENT_PASS_PER_LEVEL = 4; // من ٥
const PLACEMENT = {
  version: 1,
  intro_ar: 'جاوب ٢٥ سؤال وهنعرف نبدأ معاك من فين. متقلقش، الغلط مش بيخصم حاجة.',
  time_hint_ar: 'خد وقتك، كل سؤال له إجابة واحدة صح.',
  questions: [
    /* ---------- المستوى ١ → الوحدة ١ ---------- */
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
        { id: 'c', text: 'two' }, { id: 'd', text: 'three' }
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

    /* ---------- المستوى ٢ → الوحدة ٢ ---------- */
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

    /* ---------- المستوى ٣ → الوحدة ٣ ---------- */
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
      prompt_en: '___ is it? It is ten o clock.',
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

    /* ---------- المستوى ٤ → الوحدة ٤ ---------- */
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

    /* ---------- المستوى ٥ → الوحدة ٥ ---------- */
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

function arNum(n) {
  const digits = ['\u0660','\u0661','\u0662','\u0663','\u0664','\u0665','\u0666','\u0667','\u0668','\u0669'];
  return String(n).replace(/[0-9]/g, function (d) { return digits[Number(d)]; });
}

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

  const labels = {
    1: 'مبتدئ — نبدأ من الأول',
    2: 'أساسيات كويسة — بنبدأ من الوحدة ٢',
    3: 'مستوى متوسط — بنبدأ من الوحدة ٣',
    4: 'مستوى كويس — بنبدأ من الوحدة ٤',
    5: 'مستوى متقدم — بنبدأ من الوحدة ٥'
  };

  const message_ar = passedInRow === 0
    ? 'خلّينا نبدأ من الأول: الوحدة ١، درس «' + startLesson.title_ar + '».'
    : (passedInRow >= PLACEMENT_LEVELS
      ? 'جاوبت كل المستويات صح. ابدأ من الوحدة ٥ وراجع الوحدات اللي قبلها بسرعة.'
      : 'عدّيت ' + arNum(passedInRow) + ' مستوى، فهنبدأ من الوحدة ' + arNum(startUnit.index) + ': «' + startUnit.title_ar + '».');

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
    label_ar: labels[startIndex] || labels[1],
    message_ar: message_ar
  };
}
{ PLACEMENT, PLACEMENT_LEVELS, PLACEMENT_PASS_PER_LEVEL, scorePlacement };


window.CT = {
  buildLessonPlan: (typeof buildLessonPlan !== 'undefined') ? buildLessonPlan : null,
  checkAnswer: (typeof checkAnswer !== 'undefined') ? checkAnswer : null,
  speakEnglish: (typeof speakEnglish !== 'undefined') ? speakEnglish : null,
  primeSpeech: (typeof primeSpeech !== 'undefined') ? primeSpeech : null,
  scorePlacement: (typeof scorePlacement !== 'undefined') ? scorePlacement : null,
  allLessons: (typeof allLessons !== 'undefined') ? allLessons : null,
  getLesson: (typeof getLesson !== 'undefined') ? getLesson : null,
  correctOptionText: (typeof correctOptionText !== 'undefined') ? correctOptionText : null,
  curriculum: (typeof CURRICULUM !== 'undefined') ? CURRICULUM : null,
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
const save = () => { if (window.__PEEK__) return; try { localStorage.setItem(KEY, JSON.stringify(Object.assign(profileRaw(), state))); } catch(e) {} if (typeof sbSchedulePush === 'function') sbSchedulePush(); };


/* ===== الصوت: مؤثرات مولّدة في الكود + نطق الكلمة + موسيقى هادية ===== */
const AUDIO = { ctx:null, music:null, armed:false, streak:0, log:[] };
function noteIt(type, extra){ AUDIO.log.push(Object.assign({type:type, t:Math.round(performance.now())}, extra||{})); }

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
  noteIt('correct');
  tone(659.25, 0.00, 0.16, 'sine', 0.14);
  tone(880.00, 0.09, 0.20, 'sine', 0.13);
  tone(1318.51, 0.18, 0.30, 'sine', 0.10);
}

function sfxWrong(){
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
    const host = document.querySelector('#lesson .listenrow') || document.querySelector('#lesson .lessonq');
    if (!host) return;
    const d = document.createElement('div');
    d.id = 'ttsNote'; d.className = 'sentar';
    d.innerHTML = '<span dir="ltr" style="font-weight:800;font-size:22px">' + text + '</span>' +
      '<div style="font-size:12px;color:#A9A3B6;margin-top:4px">الصوت مش شغال على الجهاز ده</div>';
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
  if (playAudioFor(text)) return;
  try{
    if (!('speechSynthesis' in window)) { AUDIO.ttsDead = true; ttsRescue(text); return; }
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
    u.onerror = function(){ AUDIO.ttsDead = true; ttsRescue(text); };
    speechSynthesis.speak(u);
    setTimeout(function(){ if (!AUDIO.ttsStarted) { AUDIO.ttsDead = true; ttsRescue(text); } }, 600);
  }catch(e){ AUDIO.ttsDead = true; ttsRescue(text); }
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

const LEVELS = ['أنا حديث العهد بالإنجليزية','أعرف بعض الكلمات الشائعة','يمكنني إجراء محادثات بسيطة','يمكنني الحديث عن مواضيع متعددة','يمكنني الحديث بتفصيل عن معظم المواضيع'];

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
    <img class="vio-lg" src="img-vio-book.png" alt="فيو">
    <div class="bubble">${text}</div>
  </div>`;

const footer = (enabled, label) => `
  <div class="actions">
    <button class="primary${enabled ? '' : ' disabled'}" ${enabled ? 'data-next' : 'data-need'} >${label || 'المتابعة'}</button>
  </div>`;

const SCREENS = {
  splash: () => `
    <div class="hero">
      <div class="owl-wrap"><img src="img-vio-wave.png" alt="فيو"><div class="shadow"></div></div>
      <h1 class="wordmark" dir="ltr">violingo</h1>
      <p class="tagline">تعلّم مجانًا. إلى الأبد.</p>
    </div>
    <div class="actions">
      <button class="primary" data-next>ابدأ الآن</button>
      <button class="secondary" data-tab="login">لدي حساب بالفعل</button>
    </div>`,

  welcome: () => `
    <div class="topline"><span class="spacer"></span><button class="skip" data-next>${ICONS.arrow}</button></div>
    <div class="talk">
      <div class="bubble nowrap">مرحبا! أنا فيو!</div>
      <img class="vio" src="img-vio-wave.png" alt="فيو">
    </div>
    <div class="actions"><button class="primary" data-next>المتابعة</button></div>`,

  intro: () => `
    <div class="topline"><span class="spacer"></span><button class="skip" data-next>${ICONS.arrow}</button></div>
    <div class="talk">
      <div class="bubble" style="max-width:250px">كمّل خطوات بسيطة عشان نجهّز لك أول درس!</div>
      <img class="vio" src="img-vio-wave.png" alt="فيو">
    </div>
    <div class="actions"><button class="primary" data-next>المتابعة</button></div>`,

  groups: () => `
    ${coachHead(4, 'ما الذي تود تعلمه؟')}
    <div class="list">
      ${GROUPS.map((g, i) => (i === 0
        ? `<button class="group-row" data-group="${i}">
        <span class="chev">${ICONS.chev}</span><span class="gname">${g}</span></button>`
        : `<button class="group-row soon" disabled aria-disabled="true">
        <span class="chev">${ICONS.chev}</span><span class="gname">${g}</span><span class="csoon">قريبًا</span></button>`)).join('')}
    </div>
    ${footer(false)}`,

  courses: () => `
    ${coachHead(6, 'ما الذي تود تعلمه؟')}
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
      <div class="readwrap"><img src="img-vio-book.png" alt="فيو"><div class="disc"></div></div>
      <p class="loadtext" id="loadtext">جاري بناء منهجك...</p>
      <div class="loadsteps" id="loadsteps">
        <span class="lstep" data-s="0">نختار كلماتك الأولى</span>
        <span class="lstep" data-s="1">نجهّز تمارين النطق والاستماع</span>
        <span class="lstep" data-s="2">نضبط هدفك اليومي</span>
      </div>
      <div class="loadbar"><i id="loadfill"></i><span id="loadpct">0%</span></div>
    </div>`,

  level: () => `
    ${coachHead(22, 'ما مدى معرفتك باللغة الإنجليزية؟')}
    <div class="list">
      ${LEVELS.map((l, i) => `<button class="level-row${state.level === i ? ' sel' : ''}" data-level="${i}">
        <span class="bars">${[0,1,2,3,4].map(b => `<i class="${b <= i ? 'on' : ''}" style="height:${8 + b * 2.6}px"></i>`).join('')}</span>
        <span class="lname">${l}</span></button>`).join('')}
    </div>
    ${footer(state.level !== null)}`,

  ack: () => `
    ${coachHead(30, 'حسناً سنرفع مستوى مفرداتك!')}
    <div class="list"></div>
    ${footer(true)}`,

  reasons: () => `
    ${coachHead(44, state.reasons.length ? 'كل هذه أسباب رائعة للتعلّم!' : 'لم تود تعلم الإنجليزية؟')}
    <div class="list">
      ${REASONS.map(r => `<button class="reason-row${state.reasons.includes(r.id) ? ' sel' : ''}" data-reason="${r.id}">
        <span class="checkbox">${state.reasons.includes(r.id) ? ICONS.check : ''}</span>
        <span class="ricon">${REASON_ICONS[r.icon]}</span><span class="rname">${r.name}</span></button>`).join('')}
    </div>
    ${footer(state.reasons.length > 0)}`,

  start: () => `
    ${coachHead(46, 'لنبدأ رحلتك نحو بدء عادة تعلم يومية!')}
    <div class="list"></div>
    ${footer(true)}`,

  goal: () => `
    ${coachHead(55, 'ما هو هدفك اليومي في التعلم؟')}
    <div class="list">
      ${GOALS.map(g => `<button class="goal-row${state.goal === g.id ? ' sel' : ''}" data-goal="${g.id}">
        <span class="gtag">${g.tag}</span>
        <span class="gdur">${g.dur} <span class="gunit">${g.unit}</span></span></button>`).join('')}
    </div>
    ${footer(state.goal !== null, 'سألتزم بذلك')}`,

  words: () => `
    ${coachHead(62, 'يعني هذا <b>50 كلمة</b> في أسبوعك الأول!')}
    <div class="list"></div>
    ${footer(true)}`,

  widget: () => `
    ${coachHead(70, 'سأذكرك بالتدريب من شاشتك الرئيسية!')}
    <div class="phonewrap">
      <div class="phone">
        <div class="grid">
          <div class="app"></div><div class="app"></div><div class="app"></div>
          <div class="app"></div><div class="app"></div><div class="app"></div>
          <div class="app"></div><div class="app"></div><div class="app"></div>
        </div>
        <div class="widget">
          <div class="flame">${FLAME}<span>2</span></div>
          <img src="img-vio-book.png" alt="">
        </div>
      </div>
    </div>
    <div class="actions">
      <button class="primary" data-sheet>امنح ڤيولينجو مكانًا على شاشة هاتفك</button>
      <button class="secondary" data-onboard-done>كمّل من غير التثبيت</button>
    </div>
    <div class="backdrop" id="backdrop"></div>
    <div class="sheet" id="sheet">
      <h2>هل تريد الإضافة إلى الشاشة الرئيسية؟</h2>
      <p>المس مع الاستمرار على التطبيق المصغر أو انقر فوق "إضافة" لإضافته إلى الشاشة الرئيسية.</p>
      <div class="preview"><b>هيا نبدأ!</b><img src="img-vio-book.png" alt=""></div>
      <div class="appname">violingo</div>
      <div class="size">1 × 2</div>
      <div class="note">ستتصبح حماستك آمنة مع ڤيولينجو على شاشتك الرئيسية!</div>
      <div class="row">
        <button data-add>إضافة</button>
        <span class="divider"></span>
        <button data-cancel>إلغاء</button>
      </div>
    </div>`
};

const FLAME = '<svg viewBox="0 0 24 24"><path d="M12 2c1 4-2 5-2 8a2 2 0 004 0c0-1 0-2-1-3 3 1 5 4 5 7a6 6 0 11-12 0c0-5 4-7 6-12z" fill="#F7A81B"/></svg>';

const ORDER = ['splash','welcome','intro','groups','courses','loading','level','ack','reasons','start','goal','words','widget'];

const app = document.getElementById('app');

function render(id) {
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
  if (id === 'lesson' && window.current !== 'lesson' && !(REVIEW_MODE && L.plan && L.plan.length)) {
    if (!lessonState.no) { lessonState.no = 1; }
    else if (!TYPE_PIN) { lessonState.no = Math.min(lessonTotal(), lessonState.no + 1); }
    try { localStorage.setItem('violingo_lesson', String(lessonState.no)); } catch(e) {}
    startLesson();
  }
  el.innerHTML = SCREENS[id]();
  if (id === 'complete') { try { tipMark('done'); } catch(e){} }
  if (id === 'path') {
    try {
      const tip = el.querySelector('.maptip');
      if (tip) setTimeout(function(){ try { const n = el.querySelector('.pnode.cur'); if (n && n.scrollIntoView) n.scrollIntoView({block: 'center'}); } catch(e){} }, 350);
    } catch(e){}
  }
  if (id === 'lesson') {
    try {
      const st = el.querySelector('[data-lstrip]');
      if (st) { setTimeout(function(){ try { tipMark('lesson'); if (st.parentNode) st.remove(); } catch(e){} }, 3200); }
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

function go(id) { render(id); }

function next() {
  const i = ORDER.indexOf(window.current || 'splash');
  go(ORDER[Math.min(i + 1, ORDER.length - 1)]);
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
  if (window.current === 'loading' || window.current === 'milestones') go('path');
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
  if (t.closest('[data-next]')) { next(); return; }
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
    state.lang = next; save(); render('goal'); return;
  }
  const lvl = t.closest('[data-level]');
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
    go('loading'); return;
  }
  const st = t.closest('[data-start]');
  if (st) {
    state.start = st.dataset.start;
    state.onboarded = true;
    if (st.dataset.start === 'some') { state.quiz = {i: 0, score: 0, order: null}; state.place = {i: 0, answers: []}; save(); go(placementBank() ? 'placementquiz' : 'quiz'); return; }
    state.level = 0; state.quiz = null; save(); go('path'); return;
  }
  if (t.closest('.capsule')) { speak('coffee', 'en-US'); return; }
  if (t.closest('[data-opt]')) { const o = t.closest('[data-opt]'); sfxTap(); L.pick = o.dataset.opt; L.checked = null; render('lesson'); return; }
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
  if (t.closest('[data-heard]')) { sfxTap(); L.said = null; L.micOff = true; L.skipSpeak = true; nextExercise(); return; }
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
  if (t.closest('[data-exit]')) { L.plan = []; L.done = true; go('path'); return; }
  if (t.closest('[data-finish]')) {
    if (L.reviewSession) { L.reviewSession = false; L.plan = []; L.done = true; go('path'); return; }
    finishLesson(); L.plan = []; L.done = true; go('path'); return;
  }
  const tile = t.closest('[data-tile]');
  if (tile) { sfxTap(); lessonState.pick = tile.dataset.tile; lessonState.checked = null; render('lesson'); return; }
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
  if (t.closest('[data-add]')) { openSheet(false); state.onboarded = true; save(); go('milestones'); return; }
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

window.addEventListener('hashchange', function(){
  var h = location.hash.replace('#', '');
  if (h && ORDER.indexOf(h) >= 0 && h !== window.current) render(h);
});

const FEATURES = [
  {icon:'chat', title:'تحدث بثقة', sub:'تدريبات تحدث واستماع يسيرة وسلسة'},
  {icon:'abc', title:'قم ببناء قاعدة مفرداتك', sub:'كلمات شائعة وعبارات عملية'},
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

const LESSON_OPTS = [
  {id:'milk', ar:'حليب'},
  {id:'tea', ar:'شاي'},
  {id:'sugar', ar:'سكر'},
  {id:'coffee', ar:'قهوة'}
];

const lessonState = {step:0, pick:null, checked:null,
  no: (function(){ try { return Number(localStorage.getItem('violingo_lesson') || 0) || 0; } catch(e) { return 0; } })()};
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
    ${coachHead(76, 'هذا ما يمكنك تحقيقه في 3 أشهر')}
    <div class="list">
      ${FEATURES.map(f => `<div class="feature">
        <span class="ficon">${FEATURE_ICONS[f.icon]}</span>
        <div class="ftxt"><b>${f.title}</b><span>${f.sub}</span></div>
      </div>`).join('')}
    </div>
    ${footer(true)}`,

  placement: () => `
    ${coachHead(80, 'هيا نعثر الآن على مكان البداية المناسب لك!')}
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
    const NAMES = ['أنت حديث العهد بالإنجليزية', 'أعرف بعض الكلمات الشائعة', 'يمكنني إجراء محادثات بسيطة', 'يمكنني الحديث عن مواضيع متعددة'];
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
    <h1 class="lessonq">اختر الصورة الصحيحة</h1>
    <div class="wordrow has-tutor">
      <img class="tutor" src="${vioNow().src}" alt="">
      <div class="hint">هذه كلمة جديدة. انقر عليها لتعرف معناها.</div>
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
           <div class="fbmsg">${lessonState.checked ? 'أحسنت!' : 'الإجابة الصحيحة: قهوة'}</div>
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
  return String(v || '')
    .replace(/[\u2018\u2019\u02BC\u2032]/g, "'")     /* الفاصلة الذكية → عادية */
    .replace(/[٠-٩۰-۹]/g, function(d){ return AR_DIGITS[d] || d; })
    .toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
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
  L.rewarded = false; L.reviewSession = false; L.xp = 0; L.wrong = []; L.done = false; L.mSel = null; L.mSolved = []; L.mBad = null; L.said = null; L.heard = null; L.micOff = false; L.micMsg = null; L.completed = 0;
  if (XP_PIN) L.xp = XP_PIN;
  if (MISS_PIN && L.plan.length) L.wrong = L.plan.slice(0, 2);
  loadExercise();
}

function loadExercise() {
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
  L.pick = null; L.checked = null; L.bank = []; L.mSel = null; L.mSolved = []; L.mBad = null; L.said = null; L.typed = '';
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
  if (ex.ex && window.CT && CT.checkAnswer) {
    try {
      let resp = null;
      if (ex.t === 'bank') resp = {tokenIds: L.bank.map(function(k){ return (L.pool[k] || {}).id; }).filter(Boolean)};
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
    const _ex = currentEx(); if (_ex && _ex.t === 'speak') questBump('speak'); }
  else {
    L.hearts = Math.max(0, L.hearts - 1); heartsSet(L.hearts); AUDIO.streak = 0; sfxWrong();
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
    try { finishLesson(); } catch(e){}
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

function lessonHead() {
  const total = Math.max(1, L.plan.length);
  const pct = Math.round((L.i / total) * 100);
  let hearts = '';
  for (let k = 0; k < 5; k++) hearts += '<span class="heart' + (k < L.hearts ? '' : ' off') + '">' + HEART + '</span>';
  return '<div class="lessonhead">' +
      '<div class="progress"><i style="width:' + pct + '%"></i></div>' +
      '<div class="hearts">' + hearts + '</div>' +
      (REVIEW_MODE ? '<span class="revbadge">مراجعة</span>' : '') +
      '<button class="skip close" data-back>' + ICONS.close + '</button>' +
    '</div>';
}

function lessonFoot() {
  if (L.checked === null) {
    const ok = canCheck();
    return '<div class="actions"><button class="primary' + (ok ? '' : ' disabled') + '" ' + (ok ? 'data-lcheck' : 'disabled') + '>تحقق</button></div>';
  }
  return '<div class="feedback ' + (L.checked ? 'good' : 'bad') + '">' +
      '<div class="fbmsg">' + (L.checked ? 'أحسنت!' : 'الإجابة الصحيحة: ' + answerLabel()) + '</div>' +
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
    '<div class="csub">القلوب بترجع كل ٢٠ دقيقة — أو ارجع للمسار وجرب درس تاني</div>' +
    '<button class="primary" data-refill>جرّب تاني</button>' +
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
        '<p class="tiptext">' + tipHTML(tip) + '</p>' +
        '<div class="tiphint">القاعدة دي مرة واحدة في الدرس — تقدر تكمل على طول.</div>' +
        (tipSeen('lesson') ? '' : '<div class="tipstrip">٨ كلمات في الدرس ده · عندك ٥ قلوب · الغلط مش بيوقفك، بنرجّع الكلمة لك.</div>') +
        '<button class="primary" data-tipgo>فهمت، يلا نبدأ</button>' +
      '</div>' +
    '</div>';
}

function lessonBody() {
  if (L.hearts === 0 && L.checked !== true) return outOfHearts();
  const ex = currentEx();
  if (!ex) return '<div class="lessonq">خلص الدرس</div>';
  const tipCard = lessonTipCard();
  const firstStrip = tipSeen('lesson') ? '' : '<div class="lstrip" data-lstrip>٨ كلمات في الدرس ده · عندك ٥ قلوب · الغلط مش بيوقفك، بنرجّع الكلمة لك.</div>';
  if (tipCard) { try { tipMark('lesson'); } catch(e){} return lessonHead() + tipCard; }
  const strip = tipSeen('lesson') ? '' : '<div class="lstrip" data-lstrip>٨ كلمات في الدرس ده · عندك ٥ قلوب · الغلط مش بيوقفك، بنرجّع الكلمة لك.</div>';
  const head = lessonHead() + strip + reviewChip(ex);
  const animal = '<img class="tutor" src="' + tutorNow().src + '" alt="">';

  if (ex.t === 'img') {
    return head +
    '<div class="lessonnew"><span class="star">' + STAR + '</span>كلمة جديدة</div>' +
    '<h1 class="lessonq">اختر الصورة الصحيحة</h1>' +
    '<div class="wordrow has-tutor">' + animal +
      '<div class="hint">هذه كلمة جديدة. انقر عليها لتعرف معناها.</div>' +
      '<div class="capsule" data-say="' + ex.word.en + '"><span class="spk">' + SPK + '</span><span class="word" dir="ltr">' + ex.word.en + '</span></div>' +
    '</div>' +
    '<div class="tiles">' + renderOptions(ex, 'pic') + '</div>' + lessonFoot();
  }

  if (ex.t === 'word') {
    const wEn = (ex.ex && ex.ex.prompt_en) ? ex.ex.prompt_en : ex.word.en;
    const wAr = (ex.ex && ex.ex.type === 'meaning_choice') ? '' : (ex.word.ar || '');
    return head +
    '<h1 class="lessonq">اختر الترجمة الصحيحة</h1>' +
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
    '<h1 class="lessonq">اسمع واختر الكلمة</h1>' +
    '<div class="listenrow">' + animal +
      '<button class="bigspk" data-say="' + ex.word.en + '" aria-label="اسمع الكلمة">' + SPK + '</button>' +
    '</div>' +
    '<div class="listenreplay"><button class="mini" data-say="' + ex.word.en + '">' + SPK + ' اسمع تاني</button></div>' +
    (noAudio ? '<div class="sentar"><span dir="ltr" style="font-weight:800;font-size:22px">' + ex.word.en + '</span><div style="font-size:12px;color:#A9A3B6;margin-top:4px">الصوت مش شغال على الجهاز ده</div></div>' : '') +
    '<div class="opts">' + renderOptions(ex, 'text') + '</div>' + lessonFoot();
  }

  if (ex.t === 'fill') {
    const parts = ex.sent.en.split(' ');
    const idx = parts.indexOf(ex.word.en);
    let shown = parts.map(function(w, k){ return k === idx ? '<span class="blank">____</span>' : w; }).join(' ');
    if (ex.ex && ex.ex.prompt_en && /_{2,}|\[\s*\]/.test(ex.ex.prompt_en)) {
      shown = String(ex.ex.prompt_en).replace(/_{2,}|\[\s*\]/g, '<span class="blank">____</span>');
    }
    return head +
    '<h1 class="lessonq">أكمل الجملة</h1>' +
    '<div class="sentwrap"><div class="sent" dir="ltr">' + shown + '</div><div class="sentar">' + ex.sent.ar + '</div>' +
      '<button class="sentspk" data-say="' + ex.sent.en + '" aria-label="اسمع الجملة">' + SPK + '</button></div>' +
    '<div class="opts">' + renderOptions(ex, 'text') + '</div>' + lessonFoot();
  }

  if (ex.t === 'bank') {
    const chips = L.pool.map(function(w, k){
      const used = L.bank.indexOf(k) >= 0;
      return '<button class="chip' + (used ? ' used' : '') + '" data-chip="' + k + '">' + (w && w.text ? w.text : w) + '</button>';
    }).join('');
    const slots = L.bank.map(function(k){
      return '<button class="chip in" data-slot="' + k + '">' + (L.pool[k] && L.pool[k].text ? L.pool[k].text : L.pool[k]) + '</button>';
    }).join('');
    return head +
    '<h1 class="lessonq">ترجم هذه الجملة</h1>' +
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
        : '<div class="feedback ' + (L.checked ? 'good' : 'bad') + '"><div class="fbmsg">' + (L.checked ? 'أحسنت!' : 'الإجابة الصحيحة: ' + ex.sent.en) + '</div>' +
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
      '<div class="mprog">' + L.mSolved.length + ' من ' + ex.words.length + '</div></div>' + lessonFoot();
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
        '<div class="stgt" dir="ltr">' + target + '</div>' +
        '<div class="sar">' + arHint + '</div>' +
        '<button class="micbtn' + (listening ? ' live' : '') + '" data-mic>' + MIC + '</button>' +
        '<div class="mtxt' + (L.said === true ? ' good' : (L.said === false ? ' bad' : '')) + '">' + msg + '</div>' +
        (L.heard ? '<div class="heard" dir="ltr">' + L.heard + '</div>' : '') +
        (L.micOff ? '<div class="micnote">' + (L.micMsg || 'مش قادر أفتح المايك — اسمع النطق وجرّب تقلده، أو دوس «قلتها صح».') + '</div>' : '') +
        '<div class="srow">' +
          '<button class="mini" data-say="' + target + '"><span class="spk">' + SPK + '</span>اسمع النطق</button>' +
          '<button class="mini" data-heard>مش قادر أتكلم دلوقتي</button>' +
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
    const merged = Object.assign(profileRaw(), st || {});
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
    if (p.goalDay !== t) { p.goalDay = t; L.goalHit = true; }
  }
  profileWrite(p);
  const seenN = Object.keys(L.firstSeen || {}).length;
  L.acc = Math.max(0, Math.min(100, Math.round(((L.firstTry || 0) / Math.max(1, seenN)) * 100)));
  if ((lessonState.no || 1) >= progDone() + 1) progBump();
  questBump('lessons');
  if (!L.wrong.length) questBump('perfect');
  weekAdd(L.xp);
  L.wrong.forEach(function(w){ try { wrongAdd(w); } catch(e){} });
}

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
function startMic(target){
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { L.micOff = true; render('lesson'); return; }
  try {
    REC = new SR(); REC.lang = 'en-US'; REC.interimResults = false; REC.maxAlternatives = 1;
    listening = true; L.micOff = false; render('lesson');
    REC.onresult = function(ev){
      listening = false;
      const heard = (ev.results && ev.results[0] && ev.results[0][0] && ev.results[0][0].transcript) || '';
      L.heard = heard; L.said = scoreSpeech(heard, target);
      render('lesson');
    };
    REC.onerror = function(ev){
      listening = false; L.micOff = true;
      const code = (ev && ev.error) || '';
      L.micMsg = (code === 'not-allowed' || code === 'service-not-allowed')
        ? 'الميكروفون مقفول — افتح صلاحية المايك للموقع من إعدادات المتصفح'
        : (code === 'no-speech' ? 'مس معايا الكلام — دوس واتكلم تاني'
        : 'مش لاقي ميكروفون شغال — تقدر تدوس «قلتها صح» وتكمّل');
      render('lesson');
    };
    REC.onend = function(){ if (listening) { listening = false; render('lesson'); } };
    REC.start();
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
  if (L.reviewSession) {
    return '<div class="complete">' +
      '<div class="cstar">' + STAR + '</div>' +
      '<h1 class="ctitle">خلصت مراجعة ' + L.plan.length + ' كلمة</h1>' +
      '<div class="csub">بتراجع كلمات غلطت فيها قبل كده — واللي خلص صح اتشال من قائمة أخطائك</div>' +
      '<button class="primary" data-finish>ارجع للمسار</button>' +
    '</div>';
  }
  const p0 = profileState();
  const boostNow = Number(p0.boostUntil || 0) > Date.now();
  const xp = boostNow ? L.xp * 2 : L.xp;
  const p = p0, st = liveStreak(), tx = (p.todayXp || 0) + xp, goal = p.goal || 20;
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
    '<h1 class="ctitle">' + (REVIEW_MODE ? 'خلصت مراجعة ' + L.plan.length + ' كلمة' : 'أحسنت!') + '</h1>' +
    '<div class="csub">خلصت الدرس</div>' +
    ((tipSeen('done') || (profileState().lessons || 0) > 1) ? '' : '<div class="firstdone"><b>كسبت أول XP 🎉</b><span>XP بيتراكم وبيحسب هدف النهاردة. الستريك 🔥 بيزيد كل يوم تتعلم فيه.</span></div>') +
    '<div class="cstreak small">' + T6.flame + ' ستريك <b>' + st + '</b> يوم · ' + T6.clock + ' <b>' + lessonMinutes() + '</b> دقيقة · ' + T6.gem + ' <b>+5</b></div>' +
    '<div class="xpdiff">' + (tx >= goal
      ? 'خلصت هدف النهاردة ✅ — <span dir="ltr">+' + Math.max(0, tx - goal) + ' XP زيادة</span>'
      : 'كنت <b dir="ltr">' + Math.max(0, tx - xp) + '</b> → بقيت <b dir="ltr">' + tx + ' XP</b>') + '</div>' +
    '<div class="cstats">' +
      '<div class="cstat"><span class="cnum" dir="ltr">+' + xp + '</span><span class="clab">XP</span></div>' +
      '<div class="cstat"><span class="cnum">' + L.hearts + '</span><span class="clab">قلوب باقية</span></div>' +
      '<div class="cstat"><span class="cnum">' + Math.max(0, Math.min(100, Math.round(((L.firstTry || 0) / Math.max(1, Object.keys(L.firstSeen || {}).length)) * 100))) + '%</span><span class="clab">دقة</span></div>' +
    '</div>' +
    '<div class="cgoal"><span class="cglab">هدف اليوم</span><span class="cgnum" dir="ltr">' + Math.min(tx, goal) + '/' + goal + ' XP</span>' +
      '<span class="cgbar"><i style="width:' + Math.min(100, Math.round(tx / goal * 100)) + '%"></i></span></div>' +
    (wrong.length ? '<div class="reviewbox"><div class="rvhead">الأخطاء في الدرس</div>' + rows + '</div>' +
      '<button class="secondary" data-review>راجع الأخطاء</button>' : '') +
    '<button class="primary" data-finish>تم</button>' +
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
  trophy: '<svg viewBox="0 0 24 24"><path d="M7.4 4h9.2v4.8a4.6 4.6 0 01-9.2 0z" fill="#F2C31D"/><path d="M7.4 5.6H4.9a2.5 2.5 0 002.5 2.5M16.6 5.6h2.5a2.5 2.5 0 01-2.5 2.5" stroke="#E0AF12" stroke-width="1.5" fill="none" stroke-linecap="round"/><path d="M12 13.4v3.2" stroke="#F2C31D" stroke-width="2"/><rect x="8.3" y="17.4" width="7.4" height="3" rx="1.4" fill="#E0AF12"/></svg>',
  medal: '<svg viewBox="0 0 24 24"><rect x="3.4" y="13" width="4.6" height="7.4" rx="1.4" fill="#7A2FC9"/><rect x="9.7" y="9" width="4.6" height="11.4" rx="1.4" fill="#A855F7"/><rect x="16" y="5" width="4.6" height="15.4" rx="1.4" fill="#C9A2FF"/></svg>',
  news: '<svg viewBox="0 0 24 24"><rect x="3.2" y="5" width="17.6" height="14" rx="2.6" fill="#1CB0F6"/><rect x="6" y="8.2" width="7.6" height="2" rx="1" fill="#fff"/><rect x="6" y="11.8" width="12" height="1.8" rx=".9" fill="#fff" opacity=".9"/><rect x="6" y="15" width="9" height="1.8" rx=".9" fill="#fff" opacity=".72"/></svg>',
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
  return '<nav class="tabbar">' + items.map(function(it){
    const id = it[0], ic = it[1], lab = it[2];
    return '<button class="tab' + (on === id ? ' on' : '') + '" data-tab="' + id + '" aria-label="' + lab + '">' + T6[ic] + '<span class="tablbl">' + lab + '</span></button>';
  }).join('') + '</nav>';
};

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

SCREENS.path = () => {
  const done = progDone();
  const NODE = (i, off) => {
    const cls = i < done ? 'done' : (i === done ? 'cur' : 'lock');
    const inner = i < done ? T6.check : (i === done ? T6.star : T6.lock);
    const tip = i === done ? '<span class="tip">ابدأ</span>' : (i === done + 1 && state.lockTip === i ? '<span class="tip locktip">اتعلم الدرس اللي قبله الأول</span>' : '');
    const act = i === done ? 'data-begin' : (i < done ? 'data-replay="' + i + '"' : 'data-locked="' + i + '"');
    const arrow = (i === done && !tipSeen('map')) ? '<span class="patip">هنا 👆</span>' : '';
    return '<div class="prow' + (i === done ? ' has-tip' : '') + '">' + arrow + '<button type="button" class="pnode ' + cls + '" style="margin-right:' + off + '%" ' + act + ' aria-label="درس ' + (i + 1) + '">' + tip + inner + '</button></div>';
  };
  const node = (cls, off, inner, attr) => '<div class="prow"><button type="button" class="pnode ' + cls + '" style="margin-right:' + off + '%" ' + (attr || '') + ' aria-label="صندوق مكافأة">' + inner + '</button></div>';
  const locked = (off) => node('lock', off, T6.lock);
  return '<div class="hubscroll">' +
    '<div class="sbar">' +
      '<div class="sgrp"><button class="ava" data-tab="settings" aria-label="الإعدادات">' + T6.user + '</button><span class="flag" dir="ltr">' + FLAGS.us + '</span><span>1</span></div>' +
      '<button class="sgrp sgrpbtn" data-tab="streak" aria-label="الستريك">' + liveStreak() + ' ' + T6.flame + '</button>' +
      '<div class="sgrp">' + gemsGet() + ' ' + T6.gem + '</div>' +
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
      else txt = 'هدف النهاردة: <span dir="ltr">' + t + ' من ' + g + ' XP</span>';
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
    ((tipSeen('map') || (profileState().lessons || 0) > 0) ? '' : '<div class="maptip"><b>دي خريطة طريقك 🗺️</b><span>كل دايرة درس ٥ دقايق. الدرس الأول مفتوح، دوس عليه.</span><button class="maptipx" data-tipmap>تمام</button></div>') +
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
      '<img class="ghost" src="img-vio1.webp" style="width:96px;right:-8px;top:210px">' +
      '<img class="ghost" src="img-vio3.webp" style="width:104px;left:-14px;top:390px">' +
      (function(){
        const units = contentUnits();
        if (!units.length) {
          return NODE(0, 0) + NODE(1, 6) + node('chest', 9, T6.chestBig, 'data-chest="1"') + NODE(2, 6) + NODE(3, 0);
        }
        const offs = [0, 6, 9, 6];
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
  { title: 'سارة في الكافيه', lines: [
      {who:'vio',  en:'Hello! Welcome to the café.',            ar:'أهلًا! مرحبًا بيك في الكافيه.'},
      {who:'nour', en:'Thank you. Can I have a coffee, please?', ar:'شكرًا. ممكن قهوة من فضلك؟'},
      {who:'vio',  en:'Sure. Small or large?',                   ar:'أكيد. صغيرة ولا كبيرة؟'},
      {who:'nour', en:'Large, please. And some water.',          ar:'كبيرة من فضلك. وميّة كمان.'}
    ], q:'إيه اللي طلبه نور؟', opts:[{t:'قهوة وميّة',ok:true},{t:'شاي وسكر',ok:false},{t:'عصير ولبن',ok:false}],
    gap:{ en:'Can I have a ___, please?', answer:'coffee', opts:['coffee','bread','ticket'], ar:'ممكن قهوة من فضلك؟' } },
  { title: 'أول يوم في الشغل', lines: [
      {who:'vio',  en:'Good morning! Are you new here?',         ar:'صباح الخير! إنت جديد هنا؟'},
      {who:'nour', en:'Yes. My name is Nour. I am an engineer.',  ar:'أيوه. اسمي نور. أنا مهندسة.'},
      {who:'vio',  en:'Welcome. Your desk is near the window.',   ar:'أهلًا بيك. مكتبك جنب الشباك.'},
      {who:'nour', en:'Thank you. What time is the break?',       ar:'شكرًا. الاستراحة الساعة كام؟'}
    ], q:'نور بتشتغل إيه؟', opts:[{t:'مهندسة',ok:true},{t:'مدرّسة',ok:false},{t:'دكتورة',ok:false}],
    gap:{ en:'I am an ___.', answer:'engineer', opts:['engineer','apple','evening'], ar:'أنا مهندسة.' } },
  { title: 'في السوق', lines: [
      {who:'vio',  en:'How much is this bag?',                   ar:'الشنطة دي بكام؟'},
      {who:'nour', en:'It is two hundred pounds.',               ar:'ميتين جنيه.'},
      {who:'vio',  en:'It is too expensive. Is there a discount?', ar:'غالية أوي. فيه تخفيض؟'},
      {who:'nour', en:'Yes, ten percent. Do you want it?',       ar:'أيوه، عشرة في المية. عايزها؟'}
    ], q:'الشنطة بكام؟', opts:[{t:'ميتين جنيه',ok:true},{t:'مية جنيه',ok:false},{t:'خمسين جنيه',ok:false}],
    gap:{ en:'It is too ___.', answer:'expensive', opts:['expensive','early','clean'], ar:'غالية أوي.' } },
  { title: 'رحلة لبورسعيد', lines: [
      {who:'vio',  en:'I want a ticket to Port Said, please.',   ar:'عايز تذكرة لبورسعيد من فضلك.'},
      {who:'nour', en:'One way or return?',                      ar:'ذهاب فقط ولا ذهاب وعودة؟'},
      {who:'vio',  en:'Return. The train leaves at eight.',      ar:'ذهاب وعودة. القطر بيقوم الساعة تمانية.'},
      {who:'nour', en:'Here is your ticket. Have a good trip!',  ar:'اتفضل تذكرتك. رحلة سعيدة!'}
    ], q:'القطر بيقوم الساعة كام؟', opts:[{t:'تمانشة',ok:true},{t:'سبعة',ok:false},{t:'عشرة',ok:false}],
    gap:{ en:'I want a ___ to Port Said.', answer:'ticket', opts:['ticket','pillow','salad'], ar:'عايز تذكرة لبورسعيد.' } },
  { title: 'في الفندق', lines: [
      {who:'vio',  en:'Good evening. I have a reservation.',     ar:'مساء الخير. عندي حجز.'},
      {who:'nour', en:'What is your name, please?',              ar:'اسمك إيه لو سمحت؟'},
      {who:'vio',  en:'Ali. A single room for two nights.',      ar:'علي. أوضة فردية لليلتين.'},
      {who:'nour', en:'Your key is 204. Breakfast is at seven.', ar:'مفتاحك ٢٠٤. الفطار الساعة سبعة.'}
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
        '<button class="sten" dir="ltr" data-say="' + l.en.replace(/"/g,'&quot;') + '">' + l.en + '</button>' +
        '<div class="starn">' + l.ar + '</div>' +
      '</div>';
    return '<div class="stline' + (isVio ? ' stvio' : '') + '">' + (isVio ? bub + av : av + bub) + '</div>';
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
  if (e.target.closest('[data-begin]')) { sfxTap(); go('lesson'); return; }
  const rp = e.target.closest('[data-replay]');
  if (rp) { sfxTap(); lessonState.no = Number(rp.dataset.replay || 0); startLesson(); toast('هتعيد الدرس ده من الأول'); go('lesson'); return; }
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
    row('data-tog="music"', T6.crown, 'الموسيقى', 'موسيقى هادية في الخلفية', TGL(st.music)) +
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
      '<img class="lgbird" src="data:image/png;base64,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" alt="فيو">' +
      '<h1>أهلًا بيك تاني</h1>' +
      '<p>سجّل دخولك عشان تكمّل من حيث ما وقفت</p>' +
      '<label class="lglab">البريد الإلكتروني</label>' +
      '<input id="lgemail" class="lgin" type="email" dir="ltr" placeholder="name@mail.com" autocomplete="off">' +
      '<label class="lglab">كلمة السر</label>' +
      '<input id="lgpass" class="lgin" type="password" dir="ltr" placeholder="••••••" autocomplete="off">' +
      '<button class="vbtn" data-login-go>تسجيل الدخول</button>' +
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
    '<div class="qhead"><div class="qt"><h1>المهام</h1><p>مهام يومية بتتجدد كل يوم</p></div><img src="data:image/webp;base64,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" alt="فيو"></div>' +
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
      return '<div class="sitem' + (can ? '' : ' off') + '">' +
        '<span class="sic">' + it.ic + '</span>' +
        '<div class="stx"><b>' + it.t + '</b><small>' + (blockMsg ? blockMsg : (can ? it.s : 'محتاج ' + it.c + ' جوهرة')) + '</small></div>' +
        '<button class="sbtn' + (can ? '' : ' locked') + '" data-buy="' + it.id + '">' + (can ? '' : T6.lock) + '<span dir="ltr">' + it.c + '</span>' + T6.gem + '</button>' +
      '</div>';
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
const SB = {sess:null, board:null, boardErr:null, friends:null, friendsErr:null, mode:'in', err:'', note:'', busy:false};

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
  const st = settingsGet();
  const btn = SB.busy ? '...' : (up ? 'اعمل حساب' : 'تسجيل الدخول');
  return '<div class="hubscroll"><div class="lgbox">' +
    '<img class="lgbird" src="img-vio2.webp" alt="فيو">' +
    '<h1>' + (up ? 'حساب جديد' : 'أهلًا بيك تاني') + '</h1>' +
    '<p>' + (up ? 'اعمل حسابك عشان تقدمك يتحفظ ويفتح على أي جهاز' : 'سجّل دخولك عشان تكمّل من حيث ما وقفت') + '</p>' +
    (up ? '<label class="lglab">اسمك</label><input id="sbname" class="lgin" placeholder="اسمك" value="' + (st.name || '') + '">' : '') +
    '<label class="lglab">البريد الإلكتروني</label>' +
    '<input id="sbemail" class="lgin" type="email" dir="ltr" placeholder="name@mail.com" autocomplete="email">' +
    '<label class="lglab">كلمة السر</label>' +
    '<input id="sbpass" class="lgin" type="password" dir="ltr" placeholder="6 حروف على الأقل" autocomplete="current-password">' +
    (SB.err ? '<div class="sberr">' + SB.err + '</div>' : '') +
    (SB.note ? '<div class="sbnote">' + SB.note + '</div>' : '') +
    '<button class="vbtn" data-sb-go>' + btn + '</button>' +
    '<button class="secondary lgb" data-sb-mode="' + (up ? 'in' : 'up') + '">' + (up ? 'عندي حساب بالفعل' : 'معنديش حساب — اعمل واحد') + '</button>' +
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
    go('milestones'); return;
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
    const el = document.getElementById('curriculum');
    if (!el) return;
    const data = JSON.parse(el.textContent || '{}');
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
    '<div class="notifrow"><span>الوقت</span><span class="qclock" dir="ltr">' + to24(cfg.time) + '</span><input type="time" id="notiftime" class="notiftime" lang="en-GB" value="' + to24(cfg.time) + '" step="300"></div>' +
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
  if (e.target && e.target.id === 'notiftime') { notifSet({time: e.target.value || '20:00'}); toast('اتحفظ وقت التنبيه: ' + (e.target.value || '20:00')); }
}, true);
(function shellCache(){
  try {
    if (!('caches' in window)) return;
    window.addEventListener('load', function(){
      setTimeout(function(){
        caches.open('violingo-shell').then(function(c){
          return fetch('/index.html', {cache:'no-store'}).then(function(r){ if (r && r.ok) return c.put('/index.html', r); }).catch(function(){});
        }).catch(function(){});
      }, 1500);
    });
  } catch(e){}
})();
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
  if (out.length > target) out.length = target;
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
  const r = state.placementResult || (saved ? {label: 'مستواك', message: 'محفوظ من آخر مرة', percent: saved.percent || 0, unitIndex: saved.unitIndex || 1} : {label: 'مبتدئ', message: 'هنبدأ من الأول', percent: 0, unitIndex: 1});
  return '<div class="hubscroll"><div class="soonwrap">' +
    '<img class="soonbird" src="img-vio2.webp" alt="فيو">' +
    '<h1>مستواك: ' + r.label + '</h1>' +
    '<p>' + r.message + '</p>' +
    '<div class="sooncard"><b>جاوبت صح ' + (r.percent || 0) + '%</b><small>هتبدأ من الوحدة ' + (r.unitIndex || 1) + '</small></div>' +
    '<button class="vbtn" data-placement-go style="margin:0 18px">يلا نبدأ</button>' +
  '</div></div>';
};
document.addEventListener('click', function(e){
  const b = e.target.closest('[data-place-opt]');
  if (b) { placementAnswer(b.dataset.placeOpt); return; }
  if (e.target.closest('[data-placement-go]')) { sfxTap(); render('path'); return; }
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
  const c = ['#F2C31D', '#CFD8E3', '#D08A4A'][i] || '#4A4458';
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
    '<div class="sbar"><b style="font-size:16px">دوري هذا الأسبوع</b><span class="lgnote">بيتجدد كل أسبوع</span></div>' +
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
        tag.style.cssText = 'position:fixed;top:6px;left:50%;transform:translateX(-50%);background:#7C3AED;color:#fff;font:600 11px Baloo,sans-serif;padding:3px 10px;border-radius:99px;z-index:9999;opacity:.9';
        document.body.appendChild(tag);
      }catch(e){}
    }, 60);
  }catch(e){}
})();
