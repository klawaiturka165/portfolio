const translations = {
  pl: {
    navServices:"Usługi",navWork:"Portfolio",navProcess:"Proces",navContact:"Kontakt",navCta:"Porozmawiajmy",
    heroEyebrow:"SPECJALIZACJA / MINECRAFT SERVER CONFIG",heroTitle:'Twój serwer.<br><span class="muted">Dopracowany</span><br>od podstaw.',
    heroDescription:"Konfiguracja serwerów Minecraft z naciskiem na przejrzystość, spójność i dopracowane detale. Bez zbędnego chaosu w plikach.",
    heroPrimary:"Zobacz portfolio",heroSecondary:"Poznaj usługi",heroMeta1:"Konfiguracja pluginów",heroMeta2:"Rangi i permisje",heroMeta3:"Wygląd serwera",scrollLabel:"PRZEWIŃ, ABY ODKRYĆ",
    introIndex:"PODEJŚCIE",introTitle:'Dobry serwer zaczyna się<br>od <span class="muted">dobrze ustawionych</span><br>podstaw.',introText:"Pomagam uporządkować konfigurację serwera Minecraft — od ustawień pluginów, przez uprawnienia, aż po elementy widoczne dla graczy. Każdy projekt pokazuję jasno, bez obiecywania rzeczy, których nie da się zweryfikować.",
    servicesIndex:"ZAKRES",servicesTitle:"W czym mogę pomóc?",servicesLead:"Konkretny zakres, czytelna konfiguracja i uporządkowane pliki.",
    service1Title:"Pluginy i ich konfiguracja",service1Text:"Ustawienia pluginów, komunikaty, funkcje i dopasowanie konfiguracji do założeń serwera.",service2Title:"Rangi i permisje",service2Text:"Hierarchia rang, grupy, uprawnienia i porządek w systemie dostępu.",service3Title:"TAB i scoreboard",service3Text:"Czytelne informacje dla graczy, formatowanie i spójny wygląd interfejsu.",service4Title:"MOTD i wiadomości",service4Text:"Lista serwerów, wiadomości powitalne, komunikaty i teksty systemowe.",servicesNote:"Zakres każdej konfiguracji ustalany jest osobno. Nie przyjmuję konfiguracji serwerów Aternos.",
    workIndex:"WYBRANE PRACE",workTitle:"Portfolio",workLead:"Przykłady demonstracyjne — nie są przedstawiane jako zlecenia komercyjne.",work1Title:"Uporządkowana konfiguracja",work1Text:"Przykład struktury i ustawień pluginów.",work2Title:"TAB i informacje",work2Text:"Demonstracyjny układ informacji dla graczy.",work3Title:"System rang",work3Text:"Przykładowa hierarchia grup i uprawnień.",
    processIndex:"WSPÓŁPRACA",processTitle:"Prosto. Krok po kroku.",process1Title:"Ustalenia",process1Text:"Określenie silnika, wersji, oczekiwań i zakresu konfiguracji.",process2Title:"Konfiguracja",process2Text:"Przygotowanie ustawień i sprawdzenie ich działania w środowisku testowym.",process3Title:"Przekazanie",process3Text:"Przekazanie plików oraz krótkiej informacji o wprowadzonych zmianach.",
    contactIndex:"KONTAKT",contactTitle:'Masz pomysł<br>na swój <span class="muted">serwer?</span>',contactText:"Napisz, jaki serwer tworzysz i czego potrzebujesz. Wrócę z informacją, czy mogę pomóc w danym zakresie.",contactButton:"Napisz na Discordzie",contactHint:"Przed publikacją podmień link Discord na własny, aktualny adres kontaktowy.",footerText:"Niezależne portfolio konfiguracji serwerów Minecraft.",backTop:"Wróć na górę ↑",rights:"Wszelkie prawa zastrzeżone."
  },
  en: {
    navServices:"Services",navWork:"Portfolio",navProcess:"Process",navContact:"Contact",navCta:"Let's talk",
    heroEyebrow:"SPECIALIZATION / MINECRAFT SERVER CONFIG",heroTitle:'Your server.<br><span class="muted">Refined</span><br>from the ground up.',
    heroDescription:"Minecraft server configuration focused on clarity, consistency and carefully considered details. No unnecessary chaos in your files.",
    heroPrimary:"View portfolio",heroSecondary:"Explore services",heroMeta1:"Plugin configuration",heroMeta2:"Ranks & permissions",heroMeta3:"Server presentation",scrollLabel:"SCROLL TO EXPLORE",
    introIndex:"APPROACH",introTitle:'A great server starts<br>with <span class="muted">well-configured</span><br>foundations.',introText:"I help organize Minecraft server configuration — from plugin settings and permissions to the elements players see. Every project is presented clearly, without claims that cannot be verified.",
    servicesIndex:"WHAT I DO",servicesTitle:"How can I help?",servicesLead:"A clear scope, readable configuration and organized files.",
    service1Title:"Plugins & configuration",service1Text:"Plugin settings, messages, features and configuration tailored to your server concept.",service2Title:"Ranks & permissions",service2Text:"Rank hierarchy, groups, permissions and an organized access system.",service3Title:"TAB & scoreboard",service3Text:"Clear player information, formatting and a consistent interface.",service4Title:"MOTD & messages",service4Text:"Server list appearance, welcome messages, announcements and system text.",servicesNote:"The scope of each configuration is agreed individually. Aternos server configuration is not offered.",
    workIndex:"SELECTED WORK",workTitle:"Portfolio",workLead:"Demonstration examples — these are not presented as paid client projects.",work1Title:"Organized configuration",work1Text:"An example of plugin structure and settings.",work2Title:"TAB & player information",work2Text:"A demonstration layout of player information.",work3Title:"Rank system",work3Text:"An example hierarchy of groups and permissions.",
    processIndex:"WORKFLOW",processTitle:"Simple. Step by step.",process1Title:"Brief",process1Text:"Define the server software, version, expectations and configuration scope.",process2Title:"Configuration",process2Text:"Prepare settings and test that they work in a test environment.",process3Title:"Handover",process3Text:"Deliver the files with a short summary of the changes made.",
    contactIndex:"CONTACT",contactTitle:'Have an idea<br>for your <span class="muted">server?</span>',contactText:"Tell me what kind of server you are building and what you need. I will let you know whether I can help with that scope.",contactButton:"Message on Discord",contactHint:"Before publishing, replace the Discord link with your own current contact link.",footerText:"Independent Minecraft server configuration portfolio.",backTop:"Back to top ↑",rights:"All rights reserved."
  }
};
let currentLang = "pl";
const langSwitch = document.getElementById("langSwitch");
function setLanguage(lang){
  currentLang = lang;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[lang][key]) el.textContent=translations[lang][key];
  });
  document.querySelectorAll("[data-i18n-html]").forEach(el=>{
    const key=el.dataset.i18nHtml;
    if(translations[lang][key]) el.innerHTML=translations[lang][key];
  });
  langSwitch.textContent = lang === "pl" ? "EN" : "PL";
  langSwitch.setAttribute("aria-label", lang === "pl" ? "Switch to English" : "Przełącz na polski");
}
langSwitch.addEventListener("click",()=>setLanguage(currentLang==="pl"?"en":"pl"));
const year = new Date().getFullYear();
document.getElementById("year").textContent=year;
document.getElementById("yearFooter").textContent=year;
const menuToggle=document.getElementById("menuToggle");
const nav=document.querySelector(".desktop-nav");
menuToggle.addEventListener("click",()=>{
  const open=nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded",String(open));
  menuToggle.setAttribute("aria-label",open?"Zamknij menu":"Otwórz menu");
});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
  nav.classList.remove("open");menuToggle.setAttribute("aria-expanded","false");
}));
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}
  });
},{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
// Replace this URL with your own Discord invite or contact link before publishing.
const DISCORD_CONTACT_URL = "https://discord.com/";
document.getElementById("discordLink").href=DISCORD_CONTACT_URL;
