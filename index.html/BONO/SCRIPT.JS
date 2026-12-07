/* ====== Settings ====== */
const WHATSAPP_NUMBER = '201006642191'; // 01006642191 in international format (Egypt +20)

/* ====== Translations ====== */
const T = {
  ar: {
    brand: 'مدرسة إيمان الباهي للغة الإنجليزية',
    lang_btn: 'English',
    login_side: 'تعلّم الإنجليزي بثقة، خطوة بخطوة، مع مدرّسين بيحبّوا شغلهم.',
    login_title: 'تسجيل الدخول',
    login_sub: 'اكتب اسمك ورقم تليفونك عشان تدخل.',
    name_label: 'الاسم',
    name_ph: 'اكتب اسمك',
    phone_label: 'رقم التليفون',
    phone_ph: '01xxxxxxxxx',
    login_btn: 'دخول',
    err_name: 'من فضلك اكتب اسمك (حرفين على الأقل).',
    err_phone: 'اكتب رقم موبايل مصري صحيح من 11 رقم يبدأ بـ 01.',
    nav_home: 'الرئيسية',
    nav_prices: 'الأسعار',
    nav_logout: 'تسجيل خروج',
    welcome: 'أهلاً بيك،',
    hero_title: 'إنجليزي سهل... وبتتكلم بيه من أول شهر',
    hero_text: 'في مدرسة إيمان الباهي بنشرح بطريقة بسيطة، ونتدرّب على المحادثة في كل حصة، ونتابع كل طالب لحد ما يتقدّم.',
    hero_cta: 'شوف الأسعار',
    why_title: 'ليه مدرسة إيمان الباهي؟',
    f1_t: 'شرح مبسّط',
    f1_d: 'كل قاعدة بنشرحها بأمثلة من الحياة اليومية، علشان تفضل في دماغك.',
    f2_t: 'محادثة في كل حصة',
    f2_d: 'الطالب بيتكلم إنجليزي فعلاً، مش بس بيسمع ويكتب.',
    f3_t: 'متابعة مستمرة',
    f3_d: 'بنراجع مستوى كل طالب ونحدّد له نقط القوة والضعف.',
    stages_title: 'المراحل الدراسية',
    stage_primary: 'المرحلة الابتدائية',
    stage_primary_d: 'أساسيات القراءة والكتابة والمفردات.',
    stage_prep: 'المرحلة الإعدادية',
    stage_prep_d: 'قواعد، تعبير، وتدريب على الامتحانات.',
    stage_sec: 'المرحلة الثانوية',
    stage_sec_d: 'مراجعات شاملة ونماذج امتحانات.',
    see_prices: 'شوف الأسعار',
    prices_title: 'الأسعار',
    prices_sub: 'اختار مرحلتك وهنكمّل معاك على واتساب.',
    currency: 'جنيه',
    choose_btn: 'اختار المرحلة',
    wa_note: 'لما تضغط على "اختار المرحلة" هيفتح واتساب برسالة جاهزة فيها اسمك ومرحلتك.',
    wa_msg: (name, phone, stage, price) =>
      `أهلاً مدرسة إيمان الباهي، أنا ${name}، رقمي ${phone}. عايز أشترك في ${stage} (${price} جنيه).`
  },
  en: {
    brand: 'Eman El-Bahy English School',
    lang_btn: 'عربي',
    login_side: 'Learn English with confidence, one step at a time, with teachers who love what they do.',
    login_title: 'Log in',
    login_sub: 'Enter your name and phone number to continue.',
    name_label: 'Name',
    name_ph: 'Your name',
    phone_label: 'Phone number',
    phone_ph: '01xxxxxxxxx',
    login_btn: 'Log in',
    err_name: 'Please enter your name (at least 2 characters).',
    err_phone: 'Enter a valid 11-digit Egyptian mobile number starting with 01.',
    nav_home: 'Home',
    nav_prices: 'Prices',
    nav_logout: 'Log out',
    welcome: 'Welcome,',
    hero_title: 'English made easy, and you will be speaking within a month',
    hero_text: 'At Eman El-Bahy School we explain simply, practise speaking in every class, and follow each student until they improve.',
    hero_cta: 'See prices',
    why_title: 'Why Eman El-Bahy School?',
    f1_t: 'Simple explanations',
    f1_d: 'Every rule comes with everyday examples, so it sticks.',
    f2_t: 'Speaking in every class',
    f2_d: 'Students actually speak English, not just listen and write.',
    f3_t: 'Ongoing follow-up',
    f3_d: 'We review each student’s level and point out strengths and weak spots.',
    stages_title: 'School stages',
    stage_primary: 'Primary stage',
    stage_primary_d: 'Reading, writing and vocabulary basics.',
    stage_prep: 'Preparatory stage',
    stage_prep_d: 'Grammar, writing and exam practice.',
    stage_sec: 'Secondary stage',
    stage_sec_d: 'Full revision and exam models.',
    see_prices: 'See prices',
    prices_title: 'Prices',
    prices_sub: 'Choose your stage and we will continue on WhatsApp.',
    currency: 'EGP',
    choose_btn: 'Choose this stage',
    wa_note: 'When you press "Choose this stage", WhatsApp opens with a ready message containing your name and stage.',
    wa_msg: (name, phone, stage, price) =>
      `Hello Eman El-Bahy School, I am ${name}, my number is ${phone}. I would like to join the ${stage} (${price} EGP).`
  }
};

/* ====== Storage helpers (safe) ====== */
const store = {
  get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};

let lang = store.get('lang') === 'en' ? 'en' : 'ar';

/* ====== Language ====== */
function applyLang() {
  const dict = T[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const v = dict[el.dataset.i18n];
    if (typeof v === 'string') el.textContent = v;
  });
  document.querySelectorAll('[data-i18n-ph]').forEach(el => {
    el.placeholder = dict[el.dataset.i18nPh];
  });
  document.querySelectorAll('[data-lang-toggle]').forEach(b => { b.textContent = dict.lang_btn; });
  document.title = dict.brand;

  // refresh any visible validation messages
  if (document.body.dataset.page === 'login') validate(false);
}

document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
  btn.addEventListener('click', () => {
    lang = lang === 'ar' ? 'en' : 'ar';
    store.set('lang', lang);
    applyLang();
  });
});

/* ====== Login guard ====== */
const user = (() => {
  try { return JSON.parse(store.get('user')); } catch (e) { return null; }
})();

if (document.body.hasAttribute('data-protected') && !user) {
  location.replace('index.html');
}
if (document.body.dataset.page === 'login' && user) {
  location.replace('home.html');
}

/* ====== Login form ====== */
const form = document.getElementById('loginForm');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');

function toEnglishDigits(s) {
  return s.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
}

function validate(show = true) {
  if (!form) return true;
  const name = nameInput.value.trim();
  const phone = toEnglishDigits(phoneInput.value.trim());
  const nameOk = name.length >= 2;
  const phoneOk = /^01[0125]\d{8}$/.test(phone);

  if (show || nameInput.classList.contains('invalid')) {
    document.getElementById('nameErr').textContent = nameOk ? '' : T[lang].err_name;
    nameInput.classList.toggle('invalid', !nameOk);
  }
  if (show || phoneInput.classList.contains('invalid')) {
    document.getElementById('phoneErr').textContent = phoneOk ? '' : T[lang].err_phone;
    phoneInput.classList.toggle('invalid', !phoneOk);
  }
  return nameOk && phoneOk;
}

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!validate(true)) return;
    store.set('user', JSON.stringify({
      name: nameInput.value.trim(),
      phone: toEnglishDigits(phoneInput.value.trim())
    }));
    location.href = 'home.html';
  });
}

/* ====== Logged-in pages ====== */
const userNameEl = document.getElementById('userName');
if (userNameEl && user) userNameEl.textContent = user.name;

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    store.del('user');
    location.href = 'index.html';
  });
}

/* ====== Prices: choose a stage -> WhatsApp ====== */
document.querySelectorAll('[data-stage]').forEach(btn => {
  btn.addEventListener('click', () => {
    const stage = T[lang][btn.dataset.stage];
    const msg = T[lang].wa_msg(user.name, user.phone, stage, btn.dataset.price);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  });
});

applyLang();