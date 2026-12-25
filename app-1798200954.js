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
const CURRICULUM = {
  version: 1,
  language: 'en',
  native: 'ar-EG',
  units: [
    /* ===================== الوحدة 1 ===================== */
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
              ex_ar: 'أول حاجة بتقولها لما تعرّف بنفسك، وبعدها اسمك على طول.', example: { en: 'My name is Ali, and you?', ar: 'اسمي علي، وإنت؟' } },
            { id: 'i-am', en: 'I am', ar: 'أنا / أكون', kind: 'phrase', accept: ["I'm"],
              ex_ar: 'بنقولها قبل الاسم أو قبل الحال: أنا علي، أنا كويس. يعني «أكون» وبتتلزق بالصفة أو الاسم.', example: { en: 'I am Ali.', ar: 'أنا علي.' } },
            { id: 'you', en: 'you', ar: 'إنت', kind: 'word',
              ex_ar: 'لما تتكلم مع حد قدامك، مفرد أو جمع، بتبقى you.', example: { en: 'And you, Ali?', ar: 'وإنت يا علي؟' } },
            { id: 'nice-to-meet-you', en: 'nice to meet you', ar: 'تشرّفنا', kind: 'phrase',
              ex_ar: 'بتقولها أول مرة تقابل حد، وبتنفع في المقابلات والشغل.', example: { en: 'Nice to meet you, Ali.', ar: 'تشرّفنا يا علي.' } },
            { id: 'how-are-you', en: 'How are you?', ar: 'إزيك؟', kind: 'phrase',
              ex_ar: 'سؤال عن الحال، مش عن الصحة، وردّه قصير.', example: { en: 'How are you, Ali?', ar: 'إزيك يا علي؟' } },
            { id: 'i-am-fine', en: 'I am fine', ar: 'أنا كويس', kind: 'phrase', accept: ["I'm fine"],
              ex_ar: 'رد قصير ومطمّن على سؤال «إزيك؟».', example: { en: 'I am fine, and you?', ar: 'أنا كويس، وإنت؟' } },
            { id: 'and-you', en: 'and you?', ar: 'وإنت؟', kind: 'phrase',
              ex_ar: 'بترجّع السؤال للي قدامك بعد ما تجاوب انت الأول.', example: { en: 'And you, how are you?', ar: 'وإنت، إزيك؟' } },
            { id: 'name-ali', en: 'My name is Ali.', ar: 'اسمي علي', kind: 'sentence',
              ex_ar: 'جملة كاملة للتعريف بالاسم، وبتنفع في التليفون كمان.', example: { en: 'My name is Ali, nice to meet you.', ar: 'اسمي علي، تشرّفنا.' } },
            { id: 'from-egypt', en: 'I am from Egypt.', ar: 'أنا من مصر', kind: 'sentence',
              ex_ar: 'بتقول بلدك، وبتنفع مع المدينة كمان: أنا من القاهرة.', example: { en: 'I am from Egypt, and you?', ar: 'أنا من مصر، وإنت؟' } },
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

    /* ===================== الوحدة 2 ===================== */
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

    /* ===================== الوحدة 3 ===================== */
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
            { id: 'sunday', en: 'Sunday', ar: 'الأحد', kind: 'word',
              ex_ar: 'الأحد، تاني يوم بعد السبت، وفيه إجازة ناس كتير.', example: { en: 'Sunday is a good day.', ar: 'الأحد يوم كويس.' } },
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
              ex_ar: 'جملة بتربط اليوم بالتاريخ، وبتتقال كل يوم.', example: { en: 'Today is Saturday, and tomorrow is Sunday.', ar: 'النهاردة السبت، وبكرة الأحد.' } },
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
              ex_ar: 'ساعة، 60 دقيقة، وبنستخدمها في المواعيد.', example: { en: 'I study one hour every day.', ar: 'بذاكر ساعة كل يوم.' } },
            { id: 'minute', en: 'minute', ar: 'دقيقة', kind: 'word',
              ex_ar: 'دقيقة، و60 دقيقة بتعمل ساعة.', example: { en: 'One minute, please.', ar: 'دقيقة واحدة، لو سمحت.' } },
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

    /* ===================== الوحدة 4 ===================== */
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

    /* ===================== الوحدة 5 ===================== */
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
            { id: 'leave', en: 'leave', ar: 'أسافر / يمشي', kind: 'word',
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
   الدروس الإضافية (الدرس 5 لكل وحدة) + شرح قاعدة لكل درس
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
  'u5l3': 'passport الجواز، luggage الشنط، hotel الفندق.\narrive توصل، leave أسافر / أمشي، visit تزور.\nمثال من الدرس: I arrive tomorrow. / I leave on Friday.\nبنقول arrive in Cairo مش arrive to Cairo.',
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
            { id: 'napkin', en: 'napkin', ar: 'منديل', kind: 'word',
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
            { id: 'save', en: 'save', ar: 'أوفّر', kind: 'word',
              ex_ar: 'تحوش فلوس بدل ما تصرفها.', example: { en: 'I save money every month.', ar: 'بوفر فلوس كل شهر.' } },
            { id: 'borrow', en: 'borrow', ar: 'أستلف', kind: 'word',
              ex_ar: 'تاخد فلوس من حد وترجعها.', example: { en: 'Can I borrow ten pounds?', ar: 'ممكن أستلف عشرة جنيه؟' } },
            { id: 'lend', en: 'lend', ar: 'أُسلّف', kind: 'word',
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

/* ================= الوحدات 6–10 ================= */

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
          ex_ar: 'اختصار did not، وبننفي بيه الماضي، وبعدها الفعل في المصدر.', example: { en: "I didn't eat lunch.", ar: 'ماكلتش غداء.' } },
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
          ex_ar: 'بتقول مدة النشاط ونهايته في الماضي.', example: { en: 'We walked for an hour and came back before lunch.', ar: 'مشينا ساعة ورجعنا قبل الغداء.' } },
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
        { id: 'will', en: 'will', ar: 'هـ + الفعل', kind: 'word',
          ex_ar: 'بتقول حاجة هتحصل في المستقبل، وبعدها الفعل مصدر.', example: { en: 'I will call you tonight.', ar: 'هكلمك النهاردة بالليل.' } },
        { id: 'wont', en: "won't", ar: 'مش هـ + الفعل', kind: 'word',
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
          ex_ar: 'ترجع البلد أو المكان اللي جيت منه.', example: { en: 'I will return on Sunday.', ar: 'هرجع يوم الأحد.' } },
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
        { id: 'interesting', en: 'interesting', ar: 'ممتع', kind: 'word',
          ex_ar: 'بتوصف حاجة بتشدّك، وبتاخد more في المقارنة.', example: { en: 'The story is very interesting.', ar: 'القصة ممتعة جدًا.' } },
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
        { id: 'town', en: 'town', ar: 'مدينة صغيرة / البلد', kind: 'word',
          ex_ar: 'بلدة أو مدينة صغيرة، أصغر من city. و«in town» معناها «في البلد».', example: { en: 'I live in a small town.', ar: 'أنا عايش في مدينة صغيرة.' } },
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
        { id: 'bags-different', en: 'The two bags are different.', ar: 'الشنطتين مختلفتين', kind: 'sentence',
          ex_ar: 'بتقارن حاجتين وتقول إنهم مش زي بعض.', example: { en: 'The two bags are different in colour and size.', ar: 'الشنطتين مختلفتين في اللون والمقاس.' } }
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
        { id: 'earlier', en: 'earlier', ar: 'بدري', kind: 'word',
          ex_ar: 'مقارنة في الوقت، يعني قبل الوقت المعتاد.', example: { en: 'I will take the earlier train.', ar: 'هاخد القطار البدري.' } },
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
        { id: 'are-you-listening', en: 'Are you listening?', ar: 'بتسمع؟', kind: 'sentence',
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
        { id: 'listening-to-me', en: 'Are you listening to me?', ar: 'سامعني؟', kind: 'sentence',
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
          ex_ar: 'الحكاية المستمرة كانت شغالة لما حاجة حصلت.', example: { en: 'When she arrived, we were eating lunch.', ar: 'لما وصلت، كنا بناكل غداء.' } },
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
        { id: 'lunch', en: 'lunch', ar: 'غداء', kind: 'word',
          ex_ar: 'وجبة نص النهار، بين الفطار والعشا.', example: { en: 'We are having lunch at two.', ar: 'بناكل غداء الساعة اتنين.' } },
        { id: 'wearing-black-dress', en: 'She is wearing a black dress.', ar: 'لابسة فستان أسود', kind: 'sentence',
          ex_ar: 'وصف لبس في اللحظة دي، وبنستخدم is مع she.', example: { en: 'She is wearing a black dress at the party.', ar: 'لابسة فستان أسود في الحفلة.' } },
        { id: 'looking-for-keys', en: 'I am looking for my keys.', ar: 'بدور على مفاتيحي', kind: 'sentence',
          ex_ar: 'جملة بتقول إنت بتدور على إيه دلوقتي.', example: { en: 'I am looking for my keys in the kitchen.', ar: 'بدور على مفاتيحي في المطبخ.' } },
        { id: 'trying-learn-english', en: 'They are trying to learn English.', ar: 'بيحاولوا يتعلموا إنجليزي', kind: 'sentence',
          ex_ar: 'بتوصف محاولة مستمرة، وبعد trying بنحط to.', example: { en: 'They are trying to learn English every day.', ar: 'بيحاولوا يتعلموا إنجليزي كل يوم.' } },
        { id: 'having-lunch-now', en: 'We are having lunch now.', ar: 'بناكل غداء دلوقتي', kind: 'sentence',
          ex_ar: 'جملة قصيرة في التليفون بتقول إنت بتعمل إيه.', example: { en: 'We are having lunch now, can I call you back?', ar: 'بناكل غداء دلوقتي، أكلمك تاني؟' } }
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
        { id: 'id-love-to', en: "I'd love to", ar: 'نفسي + فعل', kind: 'phrase',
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
          ex_ar: 'دعوة مؤدبة، وردّها بيبدأ بـ I would love to.', example: { en: 'Would you like to join us for lunch?', ar: 'تحب تنضم لينا على الغداء؟' } },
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
          ex_ar: 'امتحان رسمي كبير، زي امتحان آخر السنة.', example: { en: 'The exam is on Sunday.', ar: 'الامتحان يوم الأحد.' } },
        { id: 'weather', en: 'weather', ar: 'جو', kind: 'word',
          ex_ar: 'حالة الجو من حر وبرد ومطر، وبنستخدمها مع is.', example: { en: 'The weather is cold today.', ar: 'الجو برد النهاردة.' } },
        { id: 'hurry', en: 'hurry', ar: 'أستعجل', kind: 'word',
          ex_ar: 'بتتحرك بسرعة عشان متتأخرش.', example: { en: 'Hurry, the bus is coming.', ar: 'استعجل، الأتوبيس جاي.' } },
        { id: 'ready', en: 'ready', ar: 'جاهز', kind: 'word',
          ex_ar: 'خلصت التحضير وبقيت مستعد.', example: { en: 'Are you ready for the trip?', ar: 'جاهز للرحلة؟' } },
        { id: 'if-rains-stay', en: 'If it rains, I will stay at home.', ar: 'لو الدنيا مطرت، هقعد في البيت', kind: 'sentence',
          ex_ar: 'شرط ونتيجته، والنتيجة بـ will.', example: { en: 'If it rains, I will stay at home and read.', ar: 'لو الدنيا مطرت، هقعد في البيت وأقرا.' } },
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
      tip_ar: 'could معناها كان يقدر، و would معناها كان هيعمل.\nوفي الطلب المؤدب: Could you…? معناها «ممكن تعمل…؟»، و Would you…? معناها «تحب…؟».\nفي الشرط التخيلي بنقول: If I had money, I would buy a car.\nبعد if بنستخدم الماضي، وفي النتيجة بنستخدم would.\nبنستخدم could عشان نخفف الطلب: Could you help me?',
      items: [
        { id: 'could', en: 'could', ar: 'كان يقدر', kind: 'word',
          ex_ar: 'ماضي can (كنت أقدر). وفي الطلب المؤدب Could you…؟ معناها «ممكن تعمل…؟» — مش «كان يقدر».', example: { en: 'I could not sleep last night.', ar: 'مكنتش أقدر أنام امبارح بالليل.' } },
        { id: 'would', en: 'would', ar: 'كان هيعمل', kind: 'word',
          ex_ar: 'بتتكلم عن حاجة كنت هتعملها في موقف تخيلي. وفي الطلب المؤدب Would you…? معناها «تحب…؟».', example: { en: 'I would buy it if I had money.', ar: 'كنت اشتريته لو معايا فلوس.' } },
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
        { id: 'would-rather-stay', en: 'I would rather stay at home.', ar: 'أفضّل أقعد في البيت', kind: 'sentence',
          ex_ar: 'بتقول تفضيلك بين اختيارين، وبعدها الفعل مصدر.', example: { en: 'I would rather stay at home tonight.', ar: 'أفضّل أقعد في البيت النهاردة بالليل.' } },
        { id: 'instead', en: 'instead', ar: 'بدل كده', kind: 'word',
          ex_ar: 'بتقترح بديل، وبتيجي في آخر الجملة.', example: { en: 'We can meet at six instead.', ar: 'نقدر نتقابل الساعة ستة بدل كده.' } },
        { id: 'mind', en: 'mind', ar: 'تمانع', kind: 'word',
          ex_ar: 'في الطلب المؤدب would you mind معناها تمانع، وبعدها فعل بـ ing.', example: { en: 'Do you mind if I open the window?', ar: 'تمانع لو فتحت الشباك؟' } },
        { id: 'meet-six-instead', en: 'Could we meet at six instead?', ar: 'نقدر نتقابل الساعة ستة بدل كده؟', kind: 'sentence',
          ex_ar: 'اقتراح بديل مؤدب بدل الميعاد الأصلي.', example: { en: 'Could we meet at six instead of five?', ar: 'نقدر نتقابل الساعة ستة بدل خمسة؟' } },
        { id: 'possible-change-room', en: 'Is it possible to change my room?', ar: 'ممكن أغير أوضتي؟', kind: 'sentence',
          ex_ar: 'طلب في الفندق بأسلوب مؤدب.', example: { en: 'Is it possible to change my room to a quiet one?', ar: 'ممكن أغير أوضتي لواحدة هادية؟' } },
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

  function build(source, sameKindOnly) {
    return source.filter(function (x) {
      if (x.id === item.id && x.en === item.en) return false;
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
      /* مفيش اختيارين قريبين من بعض في نفس السؤال */
      if (lang === 'ar' && picked.some(function (p) { return tooClose(p.ar, cand.ar); })) continue;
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
  const rec = items.map(function (it, i) {
    const k = (i + orderSeed) % 3;
    return k === 2
      ? makeListenChoice(lesson, unit, it, 0, seedText)
      : makeMeaningChoice(lesson, unit, it, 0, seedText);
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
  speakEnglish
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
      <div class="owl-wrap"><img src="img-vio-wave.webp" alt="فيو"><div class="shadow"></div></div>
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
      <img class="vio" src="img-vio-wave.webp" alt="فيو">
    </div>
    <div class="actions"><button class="primary" data-next>المتابعة</button></div>`,

  intro: () => `
    <div class="topline"><span class="spacer"></span><button class="skip" data-next>${ICONS.arrow}</button></div>
    <div class="talk">
      <div class="bubble" style="max-width:250px">كمّل خطوات بسيطة عشان نجهّز لك أول درس!</div>
      <img class="vio" src="img-vio-wave.webp" alt="فيو">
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
      <div class="readwrap"><img src="img-vio-book.webp" alt="فيو"><div class="disc"></div></div>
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
          <img src="img-vio-book.webp" alt="">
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
      <div class="preview"><b>هيا نبدأ!</b><img src="img-vio-book.webp" alt=""></div>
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
  if (id === 'lesson' && !L.checkpoint && window.current !== 'lesson' && !(REVIEW_MODE && L.plan && L.plan.length)) {
    if (!lessonState.no) { lessonState.no = 1; }
    else if (!TYPE_PIN) { lessonState.no = Math.min(lessonTotal(), lessonState.no + 1); }
    try { localStorage.setItem('violingo_lesson', String(lessonState.no)); } catch(e) {}
    startLesson();
  }
  el.innerHTML = SCREENS[id]();
  if (id === 'complete') { try { tipMark('done'); } catch(e){} }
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
      if (exL && exL.t === 'listen') {
        AUDIO.ttsStarted = false;
        setTimeout(function(){
          try {
            if (AUDIO.ttsStarted) return;
            const fb = document.querySelector('#lesson .listenfb');
            if (fb && fb.hasAttribute('hidden')) { fb.removeAttribute('hidden'); fb.classList.add('show'); }
          } catch(e){}
        }, 3000);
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
    finishLesson(); L.plan = []; L.done = true; go('path'); return;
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
  const s = String(v || '')
    .replace(/[\u2018\u2019\u02BC\u2032]/g, "'")
    .replace(/[٠-٩۰-۹]/g, function(d){ return AR_DIGITS[d] || d; });
  return canonicalEnglish(s);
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
  const acts = document.querySelector('.actions');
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
    '<div class="csub">القلوب بترجع كل 20 دقيقة — أو ارجع للمسار وجرب درس تاني</div>' +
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
        '<p class="tiptext">' + tipHTML(tip) + '</p>' +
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
    '<div class="listenfb" data-listenfb hidden><span class="lbl">النص</span><span class="val" dir="ltr">' + ex.word.en + '</span></div>' +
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
function stopMic(){
  try{
    if (REC) { REC.onresult = null; REC.onerror = null; REC.onend = null; REC.stop(); }
  }catch(e){}
  REC = null; listening = false;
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
    ((tipSeen('done') || (profileState().lessons || 0) > 1) ? '' : '<div class="firstdone"><b>كسبت أول <span dir="ltr">XP!</span></b><span>XP بيتراكم وبيحسب هدف النهاردة. والستريك بيزيد كل يوم تتعلم فيه.</span></div>') +
    '<div class="cstreak small">' + T6.flame + ' ستريك <b>' + st + '</b> يوم · ' + T6.clock + ' <b>' + lessonMinutes() + '</b> دقيقة · ' + T6.gem + ' <b>+5</b></div>' +
    '<div class="xpdiff">' + (tx >= goal
      ? '<span class="xpline">خلصت هدف النهاردة</span><span class="xpline">إجمالي النهاردة <b dir="ltr">' + tx + ' XP</b></span>'
      : 'هدف النهاردة: <b dir="ltr">' + tx + ' من ' + goal + ' XP</b>') + '</div>' +
    '<div class="cstats">' +
      '<div class="cstat"><span class="cnum" dir="ltr">+' + xp + '</span><span class="clab">XP الدرس</span></div>' +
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
  return '<nav class="tabbar" role="tablist" aria-label="التنقل الرئيسي">' + items.map(function(it){
    const id = it[0], ic = it[1], lab = it[2];
    return '<button class="tab' + (on === id ? ' on' : '') + '" role="tab" aria-selected="' + (on === id ? 'true' : 'false') + '" data-tab="' + id + '" aria-label="' + lab + '">' + T6[ic] + '<span class="tablbl">' + lab + '</span></button>';
  }).join('') + '</nav>';
};

function ensureCurriculum(){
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
      '<img class="ghost" src="img-vio1.webp" style="width:96px;right:-8px;top:210px">' +
      '<img class="ghost" src="img-vio3.webp" style="width:104px;left:-14px;top:390px">' +
      (function(){
        const units = contentUnits();
        if (!units.length) {
          try { ensureCurriculum(); } catch(e){}
          return '<div class="pathload"><span class="spin"></span><b>بنجهّز الدروس…</b></div>';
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
      '<img class="lgbird" src="img-vio-wave.webp" alt="فيو">' +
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
  const r = state.placementResult || (saved ? {percent: saved.percent || 0, unitIndex: saved.unitIndex || 1} : {percent: 0, unitIndex: 1});
  /* رقم واحد بس للوحدة، والعنوان والرسالة والكارت كلهم بيتحسبوا منه */
  const ui = Math.max(1, Number(r.unitIndex) || 1);
  const pct = Math.max(0, Math.min(100, Number(r.percent) || 0));
  const LV = { 1: 'مبتدئ', 2: 'أساسي', 3: 'متوسط', 4: 'متقدم' };
  const label = (pct >= 100 || ui >= 4) ? 'متقدم' : (LV[ui] || 'مبتدئ');
  const msg = (pct >= 100)
    ? 'جاوبت كل الأسئلة صح، فهنبدأ من الوحدة ' + String(ui) + '.'
    : (ui <= 1 ? 'هنبدأ من الأول خالص، من الوحدة ' + String(1) + '.' : 'مستواك كويس، فهنبدأ من الوحدة ' + String(ui) + '.');
  return '<div class="hubscroll"><div class="soonwrap">' +
    '<img class="soonbird" src="img-vio2.webp" alt="فيو">' +
    '<h1>مستواك: ' + label + '</h1>' +
    '<p>' + msg + '</p>' +
    '<div class="sooncard"><b>جاوبت صح ' + String(pct) + '٪</b><small>هتبدأ من الوحدة ' + String(ui) + '</small></div>' +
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
        tag.style.cssText = 'position:fixed;top:6px;left:50%;transform:translateX(-50%);background:#7C3AED;color:#fff;font:600 11px Baloo,sans-serif;padding:3px 10px;border-radius:99px;z-index:9999;opacity:.9';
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
