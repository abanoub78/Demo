// Simple i18n dictionary
const translations = {
  en: {
    brand: "Your Brand",
    heroTitle:
      "Empowering <span>professionals</span> with <span>coding</span> skills to thrive in the digital age",
    heroSub: "Choose <span> Your Track</span>",
    heroFoot: "All starting at <br><span class='price'>$130/month</span>",
    ctaPrimary: "Book A Free Session",
    langName: "English",
  },
  ar: {
    brand: "اسم شركتك",
    heroTitle:
      "نمكن <span>المهنيين</span> اكتساب مهارات <span>البرمجة</span> للتميز والنجاح في العصر الرقمي",
    heroSub: "اختر<span> مسارك المناسب لك</span>",
    heroFoot: "جميعها تبدأ من 130$ /شهريا",
    ctaPrimary: "احجز حصة مجانية",
    langName: "العربية",
  },
};

const toggleBtn = document.getElementById("toggle-lang");
const langNote = document.getElementById("lang-note");
let lang = "en";

// Apply translations
function applyTranslations() {
  const dict = translations[lang];
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key]; // 👈 استخدم innerHTML عشان <span> يشتغل
  });

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  langNote.textContent = dict.langName;
  toggleBtn.textContent = lang === "ar" ? "EN" : "عربي";
}

// Toggle language
toggleBtn.addEventListener("click", () => {
  lang = lang === "en" ? "ar" : "en";
  applyTranslations();
  localStorage.setItem("preferredLang", lang);
});

// Init
(function init() {
  const pref = localStorage.getItem("preferredLang");
  if (pref) lang = pref;
  applyTranslations();
  document.getElementById("year").textContent = new Date().getFullYear();
})();
