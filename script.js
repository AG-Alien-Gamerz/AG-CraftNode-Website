const LANGUAGE_STORAGE_KEY = "craftnode-language-v2";
const THEME_STORAGE_KEY = "craftnode-theme-v2";

const translations = {
  ur: {
    pageTitle: "AG CraftNode — آپ کا PC، آپ کا Minecraft سرور",
    pageDescription: "AG CraftNode کے ساتھ اپنے Windows PC پر Minecraft سرور بنائیں اور چلائیں۔",
    navLabel: "مرکزی نیویگیشن",
    brandHome: "AG CraftNode — صفحہ اول",
    releaseFacts: "ریلیز کی تفصیلات",
    navOverview: "جائزہ",
    navFeatures: "خصوصیات",
    navHow: "طریقۂ کار",
    navDownloads: "ڈاؤن لوڈ",
    navFaq: "سوالات",
    navDownloadCta: "ڈاؤن لوڈ",
    languageLabel: "زبان",
    themeLabel: "تھیم",
    menuOpen: "مینو کھولیں",
    menuClose: "مینو بند کریں",
    announcement: "AG CraftNode v0.0.2 اب دستیاب ہے",
    sloganFirst: "آپ کا PC۔ آپ کا سرور۔",
    sloganSecond: "آپ کی Minecraft دنیا۔",
    heroDescription: "اپنے Windows PC پر ایک طاقتور ڈیسک ٹاپ ایپ سے Minecraft سرور بنائیں، ترتیب دیں اور منظم کریں۔",
    downloadWindows: "Windows کے لیے ڈاؤن لوڈ",
    exploreFeatures: "خصوصیات دیکھیں",
    latestRelease: "تازہ ترین ریلیز",
    supportedPlatform: "معاون پلیٹ فارم",
    installerType: "Windows انسٹالر",
    landscapeAlt: "غروبِ آفتاب میں بلاکس سے بنی Minecraft طرز کی وادی",
    artCaption: "آپ کی دنیا، آپ کے کمپیوٹر پر",
    artTag: "آپ کا اپنا مقامی سرور",
    featuresEyebrow: "طاقتور، مگر آسان",
    featuresTitle: "آپ کے سرور کے لیے سب کچھ",
    featuresIntro: "اپنے مقامی Minecraft سرور کا سیٹ اپ اور روزمرہ انتظام ایک جگہ سے کریں۔",
    featureCategoryServer: "سرور مینجمنٹ",
    featureCategoryRuntime: "رن ٹائم",
    featureCategoryControl: "کنٹرول",
    featureCategoryConsole: "نگرانی",
    featureCategoryTools: "ٹولز",
    featureCategoryInterface: "انٹرفیس",
    featureServersTitle: "متعدد سرورز، ایک جگہ",
    featureServersText: "کئی مقامی Minecraft سرور بنائیں اور انہیں ایک ہی ایپ سے منظم کریں۔",
    featureJavaTitle: "Java خودکار طور پر",
    featureJavaText: "ایپ پہلی بار چلنے پر درکار Java رن ٹائم ڈاؤن لوڈ کرتی ہے۔",
    featureControlsTitle: "سادہ سرور کنٹرول",
    featureControlsText: "سرور شروع کریں، روکیں اور اس کی موجودہ حالت دیکھیں۔",
    featureConsoleTitle: "کنسول اور اسٹیٹس",
    featureConsoleText: "سرور کے چلنے کی حالت مانیٹر کریں اور کنسول آؤٹ پٹ دیکھیں۔",
    featurePluginsTitle: "Plugins اور tunnels",
    featurePluginsText: "Plugins، server settings اور supported tunnel سیٹ اپ سنبھالیں۔",
    featureUiTitle: "آپ کے انداز کا انٹرفیس",
    featureUiText: "واضح، تھیم والے ڈیسک ٹاپ انٹرفیس سے اپنے سرورز چلائیں۔",
    howEyebrow: "چند آسان مراحل",
    howTitle: "اپنا سرور چلانا شروع کریں",
    stepOneTitle: "AG CraftNode ڈاؤن لوڈ کریں",
    stepOneText: "Windows انسٹالر اپنے کمپیوٹر پر حاصل کریں۔",
    stepTwoTitle: "Windows پر انسٹال کریں",
    stepTwoText: "انسٹالر چلائیں اور ایپ کھولیں۔",
    stepThreeTitle: "سرور ترتیب دیں",
    stepThreeText: "ایپ میں سرور بنائیں اور دستیاب settings منتخب کریں۔",
    stepFourTitle: "چلائیں اور کھیلیں",
    stepFourText: "سرور شروع کریں؛ کھیلتے وقت آپ کا PC آن رہنا چاہیے۔",
    downloadEyebrow: "AG CraftNode v0.0.2",
    downloadsTitle: "ڈاؤن لوڈ سینٹر",
    downloadsIntro: "اپنے Windows PC کے لیے تازہ ترین ریلیز حاصل کریں۔",
    productName: "AG CraftNode",
    releaseSummary: "اپنے کمپیوٹر پر مقامی Minecraft سرور بنائیں، ترتیب دیں اور چلائیں۔",
    platformLabel: "پلیٹ فارم",
    packageLabel: "پیکیج",
    filenameLabel: "فائل",
    previousReleases: "پچھلی ریلیز",
    downloadRelease: "ریلیز ڈاؤن لوڈ کریں",
    requirementsEyebrow: "ضروری معلومات",
    requirementsTitle: "سسٹم کی ضروریات",
    osLabel: "آپریٹنگ سسٹم",
    javaLabel: "Java",
    javaRequirement: "ایپ خودکار طور پر سنبھالتی ہے",
    networkLabel: "نیٹ ورک",
    networkRequirement: "ابتدائی ڈاؤن لوڈ اور سرور کنکشن کے لیے",
    requirementsNote: "CPU، میموری اور اسٹوریج کی کم از کم تفصیلات شائع نہیں کی گئیں۔",
    faqEyebrow: "مدد",
    faqTitle: "اکثر پوچھے جانے والے سوالات",
    finalEyebrow: "اگلی دنیا آپ کی منتظر ہے",
    finalTitle: "آپ کا Minecraft سرور، آپ کے اپنے PC پر۔",
    finalText: "AG CraftNode v0.0.2 کے ساتھ اپنا مقامی سرور شروع کریں۔",
    downloadLatest: "AG CraftNode v0.0.2 ڈاؤن لوڈ کریں",
    footerNote: "AG CraftNode، مقامی Minecraft سرور مینیجر۔ Mojang یا Microsoft سے وابستہ نہیں۔",
    githubLink: "GitHub پر مزید",
    themeDark: "تاریک",
    themeLight: "روشن",
    themeDarkLegacy: "تاریک کلاسک",
    themeLightLegacy: "روشن کلاسک"
  },
  en: {
    pageTitle: "AG CraftNode — Your PC, Your Minecraft Server",
    pageDescription: "Create and run a Minecraft server on your Windows PC with AG CraftNode.",
    navLabel: "Main navigation",
    brandHome: "AG CraftNode — Home",
    releaseFacts: "Release details",
    navOverview: "Overview",
    navFeatures: "Features",
    navHow: "How it works",
    navDownloads: "Downloads",
    navFaq: "FAQ",
    navDownloadCta: "Download",
    languageLabel: "Language",
    themeLabel: "Theme",
    menuOpen: "Open menu",
    menuClose: "Close menu",
    announcement: "AG CraftNode v0.0.2 is now available",
    sloganFirst: "Your PC. Your Server.",
    sloganSecond: "Your Minecraft World.",
    heroDescription: "Create, configure, and manage your own Minecraft servers directly from your Windows PC through one powerful desktop application.",
    downloadWindows: "Download for Windows",
    exploreFeatures: "Explore Features",
    latestRelease: "Latest release",
    supportedPlatform: "Supported platform",
    installerType: "Windows installer",
    landscapeAlt: "Decorative block-built Minecraft-style valley at sunset",
    artCaption: "Your world, on your PC",
    artTag: "Your own local server",
    featuresEyebrow: "Capable, without the complexity",
    featuresTitle: "Everything your server needs",
    featuresIntro: "Set up and manage your local Minecraft servers from one desktop application.",
    featureCategoryServer: "SERVER MANAGEMENT",
    featureCategoryRuntime: "RUNTIME",
    featureCategoryControl: "CONTROL",
    featureCategoryConsole: "MONITORING",
    featureCategoryTools: "TOOLS",
    featureCategoryInterface: "INTERFACE",
    featureServersTitle: "Multiple servers, one place",
    featureServersText: "Create and manage multiple local Minecraft servers from a single application.",
    featureJavaTitle: "Java handled for you",
    featureJavaText: "The app downloads the required Java runtime when it is first run.",
    featureControlsTitle: "Straightforward controls",
    featureControlsText: "Start, stop, and check the current state of your server.",
    featureConsoleTitle: "Console and status",
    featureConsoleText: "Monitor server state and view its console output.",
    featurePluginsTitle: "Plugins and tunnels",
    featurePluginsText: "Manage plugins, server settings, and supported tunnel setup.",
    featureUiTitle: "A considered interface",
    featureUiText: "Work with your servers through a clear, themed desktop interface.",
    howEyebrow: "A straightforward setup",
    howTitle: "Get your server running",
    stepOneTitle: "Download AG CraftNode",
    stepOneText: "Get the Windows installer for your PC.",
    stepTwoTitle: "Install on Windows",
    stepTwoText: "Run the installer and open the application.",
    stepThreeTitle: "Configure your server",
    stepThreeText: "Create a server in the app and choose from its available settings.",
    stepFourTitle: "Launch and play",
    stepFourText: "Start the server. Your PC needs to stay on while you play.",
    downloadEyebrow: "AG CraftNode v0.0.2",
    downloadsTitle: "Download center",
    downloadsIntro: "Get the latest release for your Windows PC.",
    productName: "AG CraftNode",
    releaseSummary: "Create, configure, and run a local Minecraft server on your PC.",
    platformLabel: "Platform",
    packageLabel: "Package",
    filenameLabel: "File",
    previousReleases: "Previous releases",
    downloadRelease: "Download release",
    requirementsEyebrow: "Before you install",
    requirementsTitle: "System requirements",
    osLabel: "Operating system",
    javaLabel: "Java",
    javaRequirement: "Managed by the application",
    networkLabel: "Network",
    networkRequirement: "For initial downloads and server connections",
    requirementsNote: "Minimum CPU, memory, and storage requirements have not been published.",
    faqEyebrow: "Support",
    faqTitle: "Frequently asked questions",
    finalEyebrow: "Your next world is waiting",
    finalTitle: "Your Minecraft server, on your PC.",
    finalText: "Start a local server with AG CraftNode v0.0.2.",
    downloadLatest: "Download AG CraftNode v0.0.2",
    footerNote: "AG CraftNode is a local Minecraft server manager. Not affiliated with Mojang or Microsoft.",
    githubLink: "Find us on GitHub",
    themeDark: "Dark",
    themeLight: "Light",
    themeDarkLegacy: "Dark Legacy",
    themeLightLegacy: "Light Legacy"
  }
};

const faqContent = {
  ur: [
    ["AG CraftNode کیا ہے؟", "Windows ڈیسک ٹاپ ایپ جس سے آپ اپنے کمپیوٹر پر مقامی Minecraft سرور بناتے اور منظم کرتے ہیں۔"],
    ["کیا Java پہلے سے انسٹال ہونا ضروری ہے؟", "نہیں۔ ایپ پہلی بار چلنے پر درکار Java رن ٹائم خود ڈاؤن لوڈ کرتی ہے۔"],
    ["کیا میرا کمپیوٹر آن رہنا چاہیے؟", "جی ہاں۔ سرور آپ کے PC پر چلتا ہے، اس لیے کھیل کے دوران اسے آن رکھیں۔"],
    ["کیا دوست میرے سرور سے جڑ سکتے ہیں؟", "نیٹ ورک کے مطابق router کی ترتیب یا supported tunnel درکار ہو سکتا ہے۔"],
    ["کون سا Windows ورژن درکار ہے؟", "یہ installer Windows 10 اور Windows 11 کے لیے درج ہے۔"],
    ["کون سے Minecraft سرور ورژن دستیاب ہیں؟", "دستیاب اختیارات ایپ کے اندر دیکھیں؛ ویب سائٹ کوئی مخصوص فہرست شائع نہیں کرتی۔"]
  ],
  en: [
    ["What is AG CraftNode?", "A Windows desktop app for creating and managing local Minecraft servers on your own PC."],
    ["Do I need to install Java first?", "No. The app downloads the required Java runtime when it is first run."],
    ["Does my PC need to stay on?", "Yes. The server runs on your PC, so keep it on while you play."],
    ["Can friends connect to my server?", "Depending on your network, remote access may need router configuration or a supported tunnel."],
    ["Which Windows versions are supported?", "This installer is listed for Windows 10 and Windows 11."],
    ["Which Minecraft server versions are available?", "Check the options in the app; the website does not publish a specific compatibility list."]
  ]
};

const storedLanguage = localStorage.getItem("craftnode-language-v2");
const storedTheme = localStorage.getItem("craftnode-theme-v2");
let currentLanguage = storedLanguage === "en" ? "en" : "ur";
let currentTheme = ["dark", "light", "dark-legacy", "light-legacy"].includes(storedTheme) ? storedTheme : "dark";

function applyLanguage(language, persist = false) {
  currentLanguage = language;
  const copy = translations[language];
  const root = document.documentElement;
  root.lang = language;
  root.dir = language === "ur" ? "rtl" : "ltr";
  document.title = copy.pageTitle;
  document.getElementById("page-description").content = copy.pageDescription;
  document.querySelector(".nav").setAttribute("aria-label", copy.navLabel);
  document.getElementById("language-select").value = language;
  document.getElementById("theme-select").setAttribute("aria-label", copy.themeLabel);
  document.getElementById("language-select").setAttribute("aria-label", copy.languageLabel);
  const menuToggle = document.querySelector("#menu-toggle");
  menuToggle.setAttribute("aria-label", menuToggle.getAttribute("aria-expanded") === "true" ? copy.menuClose : copy.menuOpen);

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(copy, key)) element.textContent = copy[key];
  });
  document.querySelectorAll("[data-i18n-alt]").forEach(element => {
    const key = element.dataset.i18nAlt;
    if (Object.prototype.hasOwnProperty.call(copy, key)) element.alt = copy[key];
  });
  document.querySelectorAll("[data-i18n-aria]").forEach(element => {
    const key = element.dataset.i18nAria;
    if (Object.prototype.hasOwnProperty.call(copy, key)) element.setAttribute("aria-label", copy[key]);
  });
  document.querySelectorAll("#theme-select option").forEach(option => {
    const key = {
      dark: "themeDark",
      light: "themeLight",
      "dark-legacy": "themeDarkLegacy",
      "light-legacy": "themeLightLegacy"
    }[option.value];
    option.textContent = copy[key];
  });
  renderFaq();
  if (persist) localStorage.setItem("craftnode-language-v2", language);
}

function applyTheme(theme, persist = false) {
  currentTheme = theme;
  document.documentElement.dataset.theme = theme;
  document.getElementById("theme-select").value = theme;
  document.querySelector('meta[name="theme-color"]').content = theme.startsWith("light") ? "#f4f6f2" : "#101210";
  if (persist) localStorage.setItem("craftnode-theme-v2", theme);
}

function renderFaq() {
  const list = document.getElementById("faq-list");
  const fragment = document.createDocumentFragment();

  faqContent[currentLanguage].forEach(([question, answer]) => {
    const item = document.createElement("details");
    item.className = "faq-item";
    const summary = document.createElement("summary");
    summary.textContent = question;
    const response = document.createElement("p");
    response.className = "faq-answer";
    response.textContent = answer;
    item.append(summary, response);
    fragment.append(item);
  });

  list.replaceChildren(fragment);
}

document.getElementById("language-select").addEventListener("change", event => {
  applyLanguage(event.target.value, true);
});
document.getElementById("theme-select").addEventListener("change", event => {
  applyTheme(event.target.value, true);
});

const menuToggle = document.getElementById("menu-toggle");
const navigationLinks = document.getElementById("nav-links");
function closeNavigation() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", translations[currentLanguage].menuOpen);
  navigationLinks.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") !== "true";
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? translations[currentLanguage].menuClose : translations[currentLanguage].menuOpen);
  navigationLinks.classList.toggle("is-open", isOpen);
});
navigationLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeNavigation));
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeNavigation();
});

applyTheme(currentTheme);
applyLanguage(currentLanguage);
