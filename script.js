(function () {
  "use strict";

  const translations = {
  "en": {
    "title": "ClueGuard — Privacy Policy",
    "kicker": "Privacy Policy",
    "sub": "ClueGuard is an offline password manager. No accounts, no ads, no analytics, and your vault is never sent to us.",
    "updated": "Last updated: December 25, 2026",
    "skip": "Skip to content",
    "intro.t": "Who we are",
    "intro.p0": "ClueGuard (application ID com.codenytra.amme.clueguard) is developed by ahmedmmesmail (CodeNytra). This policy covers the Android and iOS versions.",
    "intro.p1": "In short: we do not collect, receive, sell or share your personal data. We run no server for the app.",
    "data.t": "What stays on your device",
    "data.p0": "The app stores the following locally, only so that it can work:",
    "data.i0": "The entries you add: platform name, username and password.",
    "data.i1": "Your settings: theme, colors and language.",
    "data.i2": "App lock data: a salted hash of your PIN (never the PIN itself), the biometric switch and the failed-attempt counter.",
    "security.t": "How your vault is protected",
    "security.p0": "Passwords are encrypted with a key kept by the operating system: Android Keystore (AES-256-GCM) on Android, and a Keychain key (Secure Enclave when the device has one) on iOS.",
    "security.p1": "Platform names and usernames are stored in the app's private storage but are not encrypted. No security measure is perfect, and someone with full control of an unlocked or compromised device may be able to reach your data.",
    "security.p2": "The app excludes its vault from automatic system backups: Android auto backup is turned off, and the iOS database folder is excluded from iCloud and computer backups.",
    "internet.t": "Internet and third parties",
    "internet.p0": "ClueGuard does not request the internet permission on Android, contains no ads or analytics SDKs, and sends nothing on its own.",
    "internet.p1": "Links you tap (developer website, GitHub, LinkedIn, app store pages, this policy) open in another app, which follows its own privacy policy.",
    "perms.t": "Permissions",
    "perms.p0": "The app asks only for what biometric unlock needs:",
    "perms.i0": "USE_BIOMETRIC (and USE_FINGERPRINT on old versions).",
    "perms.i1": "Face ID, only if you turn on biometric unlock.",
    "perms.i2": "Your fingerprint or face data is handled by the operating system. The app only learns whether the check succeeded.",
    "clipboard.t": "Clipboard",
    "clipboard.p0": "When you copy a password it goes to the system clipboard. The app marks it as sensitive on Android, keeps it off Universal Clipboard on iOS, and tries to clear it after 60 seconds. The system may prevent clearing in some cases, and other apps or keyboards may be able to read the clipboard while the value is there.",
    "backup.t": "Backup files",
    "backup.p0": "You can export an encrypted backup protected by a password you choose. You decide where the file is saved; if you pick a cloud folder, that provider's policy applies.",
    "backup.p1": "We never receive the file or its password and cannot recover a forgotten password. Use a long, unique one.",
    "feedback.t": "Feedback",
    "feedback.p0": "If you send feedback or contact us, your own email app sends the message. We receive your email address and what you write, and use them only to reply and improve the app. Never send us passwords.",
    "feedback.p1": "You can ask us to delete our copy of your messages at any time.",
    "delete.t": "Keeping and deleting data",
    "delete.p0": "Data stays until you delete an entry, reset the vault in Settings, or uninstall the app. On iOS the encryption key may remain in the Keychain after uninstalling, although the database is removed. Backup files you exported stay where you saved them until you delete them.",
    "children.t": "Children",
    "children.p0": "The app is a general-purpose tool that is not directed at children, and it collects no personal data from anyone.",
    "changes.t": "Changes to this policy",
    "changes.p0": "If the app's behavior changes, we will update this page and the date above.",
    "changes.p1": "This web page is hosted separately from the app; its host and Google Fonts may receive technical data such as your IP address when you visit it.",
    "contact.t": "Contact",
    "contact.p0": "Questions about privacy:",
    "desc": "How the ClueGuard password manager handles your data.",
    "lang": "العربية",
    "nav.data": "Data",
    "nav.security": "Security",
    "nav.perms": "Permissions",
    "nav.backup": "Backup",
    "nav.delete": "Deletion",
    "nav.contact": "Contact",
    "hero.eyebrow": "Legal & Trust",
    "hero.badge": "Offline · no cloud",
    "hero.view": "View permissions",
    "intro.e": "Introduction",
    "data.e": "On your device",
    "card.1": "No account or sign-in",
    "card.2": "No ads or analytics",
    "card.3": "No server for the app",
    "card.4": "Never sold or shared",
    "security.e": "Protection",
    "internet.e": "Third parties",
    "perms.e": "Transparency",
    "perm.android": "Android",
    "perm.ios": "iOS",
    "perm.bio": "Biometric data",
    "clipboard.e": "Copying",
    "backup.e": "Your files",
    "feedback.e": "Messages",
    "delete.e": "Retention",
    "children.e": "Who it is for",
    "changes.e": "Updates",
    "contact.e": "Get in touch",
    "contact.dev": "Developer",
    "contact.company": "Company",
    "contact.email": "Email",
    "contact.github": "GitHub",
    "copy": "Copy",
    "copied": "Copied",
    "copyTitle": "Copy email",
    "rights": "All rights reserved."
  },
  "ar": {
    "title": "ClueGuard — سياسة الخصوصية",
    "kicker": "سياسة الخصوصية",
    "sub": "ClueGuard مدير كلمات مرور يعمل بدون إنترنت. لا حسابات ولا إعلانات ولا أدوات تحليل، ولا تُرسل خزنتك إلينا أبدًا.",
    "updated": "آخر تحديث: ٢٥ ديسمبر ٢٠٢٦",
    "skip": "انتقل إلى المحتوى",
    "intro.t": "من نحن",
    "intro.p0": "تطبيق ClueGuard (المعرّف com.codenytra.amme.clueguard) من تطوير ahmedmmesmail (CodeNytra). تغطي هذه السياسة نسختي Android وiOS.",
    "intro.p1": "باختصار: نحن لا نجمع بياناتك الشخصية ولا نستقبلها ولا نبيعها ولا نشاركها، ولا يوجد لدينا أي خادم للتطبيق.",
    "data.t": "ما يبقى على جهازك",
    "data.p0": "يحفظ التطبيق ما يلي على جهازك فقط حتى يعمل:",
    "data.i0": "العناصر التي تضيفها: اسم المنصة واسم المستخدم وكلمة المرور.",
    "data.i1": "إعداداتك: المظهر والألوان واللغة.",
    "data.i2": "بيانات قفل التطبيق: بصمة تشفيرية (hash) مع salt لرمز PIN وليس الرمز نفسه، وخيار البصمة، وعدّاد المحاولات الخاطئة.",
    "security.t": "كيف نحمي خزنتك",
    "security.p0": "تُشفَّر كلمات المرور بمفتاح يحفظه نظام التشغيل: Android Keystore بخوارزمية AES-256-GCM على أندرويد، ومفتاح في Keychain (داخل Secure Enclave إن توفرت) على iOS.",
    "security.p1": "أسماء المنصات وأسماء المستخدمين محفوظة في مساحة التطبيق الخاصة لكنها غير مشفَّرة. لا توجد حماية كاملة، فمن يسيطر على جهاز مفتوح أو مخترق قد يتمكن من الوصول إلى بياناتك.",
    "security.p2": "يستبعد التطبيق خزنتك من النسخ الاحتياطي التلقائي للنظام: النسخ التلقائي في أندرويد معطّل، ومجلد قاعدة البيانات في iOS مستبعد من نسخ iCloud والكمبيوتر.",
    "internet.t": "الإنترنت والأطراف الخارجية",
    "internet.p0": "لا يطلب ClueGuard إذن الإنترنت على أندرويد، ولا يحتوي على إعلانات أو أدوات تحليل، ولا يرسل شيئًا من تلقاء نفسه.",
    "internet.p1": "الروابط التي تضغطها (موقع المطوّر وGitHub وLinkedIn وصفحات المتجر وهذه السياسة) تُفتح في تطبيق آخر له سياسة خصوصيته.",
    "perms.t": "الأذونات",
    "perms.p0": "لا يطلب التطبيق إلا ما يحتاجه الفتح بالبصمة أو الوجه:",
    "perms.i0": "USE_BIOMETRIC (و‎USE_FINGERPRINT على الإصدارات القديمة).",
    "perms.i1": "Face ID، فقط إذا فعّلت الفتح بالبصمة أو الوجه.",
    "perms.i2": "بيانات بصمتك أو وجهك يتعامل معها نظام التشغيل، والتطبيق لا يعرف إلا إن كان التحقق نجح أم لا.",
    "clipboard.t": "الحافظة",
    "clipboard.p0": "عند نسخ كلمة مرور تُوضع في حافظة النظام. يعلّمها التطبيق كبيانات حساسة على أندرويد، ويمنع انتقالها عبر Universal Clipboard على iOS، ويحاول مسحها بعد ٦٠ ثانية. قد يمنع النظام المسح في بعض الحالات، وقد تستطيع تطبيقات أو لوحات مفاتيح أخرى قراءة الحافظة أثناء وجودها.",
    "backup.t": "ملفات النسخ الاحتياطي",
    "backup.p0": "يمكنك تصدير نسخة احتياطية مشفَّرة بكلمة مرور تختارها. أنت من يحدد مكان حفظ الملف، وإذا اخترت مجلدًا سحابيًا تنطبق سياسة مقدّم الخدمة.",
    "backup.p1": "لا يصلنا الملف ولا كلمة مروره، ولا نستطيع استرجاع كلمة مرور منسية. اختر كلمة طويلة وغير مكررة.",
    "feedback.t": "الملاحظات",
    "feedback.p0": "إذا أرسلت ملاحظة أو راسلتنا فإن تطبيق البريد لديك هو من يرسلها. يصلنا بريدك وما تكتبه، ونستخدمهما للرد وتحسين التطبيق فقط. لا ترسل لنا أي كلمات مرور.",
    "feedback.p1": "يمكنك طلب حذف نسختنا من رسائلك في أي وقت.",
    "delete.t": "الاحتفاظ بالبيانات وحذفها",
    "delete.p0": "تبقى البيانات حتى تحذف عنصرًا، أو تعيد تعيين الخزنة من الإعدادات، أو تحذف التطبيق. على iOS قد يبقى مفتاح التشفير في Keychain بعد الحذف رغم إزالة قاعدة البيانات. ملفات النسخ التي صدّرتها تبقى حيث حفظتها حتى تحذفها.",
    "children.t": "الأطفال",
    "children.p0": "التطبيق أداة عامة غير موجَّهة للأطفال، ولا يجمع بيانات شخصية من أي شخص.",
    "changes.t": "تغييرات السياسة",
    "changes.p0": "إذا تغيّر سلوك التطبيق سنحدّث هذه الصفحة والتاريخ أعلاه.",
    "changes.p1": "هذه الصفحة مستضافة بشكل منفصل عن التطبيق، وقد يستقبل مستضيفها وخدمة Google Fonts بيانات تقنية مثل عنوان IP عند زيارتها.",
    "contact.t": "تواصل معنا",
    "contact.p0": "للأسئلة عن الخصوصية:",
    "desc": "كيف يتعامل مدير كلمات المرور ClueGuard مع بياناتك.",
    "lang": "English",
    "nav.data": "البيانات",
    "nav.security": "الأمان",
    "nav.perms": "الأذونات",
    "nav.backup": "النسخ الاحتياطي",
    "nav.delete": "الحذف",
    "nav.contact": "تواصل",
    "hero.eyebrow": "الخصوصية والثقة",
    "hero.badge": "بدون إنترنت · بدون سحابة",
    "hero.view": "عرض الأذونات",
    "intro.e": "مقدمة",
    "data.e": "على جهازك",
    "card.1": "بلا حساب أو تسجيل دخول",
    "card.2": "بلا إعلانات أو أدوات تحليل",
    "card.3": "لا يوجد خادم للتطبيق",
    "card.4": "لا بيع ولا مشاركة",
    "security.e": "الحماية",
    "internet.e": "الأطراف الخارجية",
    "perms.e": "الشفافية",
    "perm.android": "أندرويد",
    "perm.ios": "iOS",
    "perm.bio": "بيانات البصمة والوجه",
    "clipboard.e": "النسخ",
    "backup.e": "ملفاتك",
    "feedback.e": "الرسائل",
    "delete.e": "الاحتفاظ",
    "children.e": "لمن التطبيق",
    "changes.e": "التحديثات",
    "contact.e": "راسلنا",
    "contact.dev": "المطوّر",
    "contact.company": "الشركة",
    "contact.email": "البريد الإلكتروني",
    "contact.github": "GitHub",
    "copy": "نسخ",
    "copied": "تم النسخ",
    "copyTitle": "نسخ البريد",
    "rights": "جميع الحقوق محفوظة."
  }
};

  const html = document.documentElement;
  const read = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const currentLang = () => (html.lang === "ar" ? "ar" : "en");

  function applyLanguage(lang) {
    const dict = translations[lang];
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = dict[el.dataset.i18nTitle]; });
    document.title = dict.title;
    document.querySelector('meta[name="description"]').content = dict.desc;
  }

  // ?lang=ar or ?lang=en in the link wins, then the saved choice, then the browser.
  const asked = new URLSearchParams(location.search).get("lang") || read("cg-lang") || navigator.language || "en";
  applyLanguage(asked.startsWith("ar") ? "ar" : "en");
  html.dataset.theme = read("cg-theme") ||
    (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");

  document.getElementById("langSwitch").addEventListener("click", () => {
    const next = currentLang() === "ar" ? "en" : "ar";
    applyLanguage(next);
    save("cg-lang", next);
  });
  document.getElementById("themeToggle").addEventListener("click", () => {
    const next = html.dataset.theme === "dark" ? "light" : "dark";
    html.dataset.theme = next;
    save("cg-theme", next);
  });

  /* ===================== Scroll progress ===================== */
  const progressBar = document.getElementById("scrollProgress");
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + "%";
  }

  /* ===================== Back to top ===================== */
  const backToTop = document.getElementById("backToTop");
  function updateBackToTop() {
    if (window.scrollY > 500) backToTop.classList.add("visible");
    else backToTop.classList.remove("visible");
  }
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    updateProgress();
    updateBackToTop();
  }, { passive: true });

  /* ===================== Reveal on scroll ===================== */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: "0px 0px -60px 0px" });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ===================== Active nav link (scroll-spy) ===================== */
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const navSectionIds = navLinks
    .map((a) => a.getAttribute("href"))
    .filter((href) => href && href.startsWith("#"))
    .map((href) => href.slice(1));
  const navSections = navSectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveNavLink(id) {
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && navSections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveNavLink(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

    navSections.forEach((section) => navObserver.observe(section));
  }

  /* ===================== Copy email ===================== */
  const copyBtn = document.getElementById("copyEmailBtn");
  copyBtn.addEventListener("click", async () => {
    const email = document.getElementById("emailText").textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
    } catch (e) {
      return; // the address stays visible and can be copied by hand
    }
    const label = copyBtn.querySelector(".copy-label");
    copyBtn.classList.add("copied");
    label.textContent = translations[currentLang()].copied;
    setTimeout(() => {
      copyBtn.classList.remove("copied");
      label.textContent = translations[currentLang()].copy;
    }, 2000);
  });

  updateProgress();
  updateBackToTop();
})();
