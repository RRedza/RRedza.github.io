const translations = {
  en: {
    navAbout:"About",navProjects:"Projects",navSkills:"Skills",navContact:"Contact",eyebrow:"DEVELOPER PORTFOLIO",hello:"Hello, I'm",heroTitle:"Building useful things with code.",heroText:"I'm an aspiring software developer focused on Python and application development. I enjoy turning practical ideas into working projects.",viewProjects:"Explore projects",getInTouch:"Get in touch",tagBuild:"Build. Learn. Repeat.",scroll:"SCROLL TO EXPLORE",aboutLabel:"ABOUT",aboutTitle:"A little about me.",aboutLead:"Curiosity drives me. Code gives me a way to turn that curiosity into something useful.",aboutText:"I'm Can, an aspiring software developer mainly working with Python and building applications. I like learning by doing: exploring tools, solving problems and improving projects step by step.",aboutText2:"This site is my home on the web — a place to share what I'm building, what I'm learning and where I'm heading next.",moreGithub:"More on GitHub",projectsLabel:"SELECTED WORK",projectsTitle:"Projects in progress.",allRepos:"All repositories",desktopApp:"DESKTOP APPLICATION",inDevelopment:"IN DEVELOPMENT",cleanCoreDesc:"A Windows cleanup and maintenance utility built with Python. Designed to make routine system cleanup easier through a simple desktop interface.",viewOnGithub:"View on GitHub",nextProject:"NEXT PROJECT",comingSoon:"Coming soon.",nextProjectDesc:"New ideas and experiments will show up here as they take shape.",workInProgress:"SPACE FOR WHAT'S NEXT",projectNote:"More projects will be added as they become ready to share.",skillsLabel:"TOOLKIT",skillsTitle:"Tools I work with.",skillsIntro:"My current toolkit is growing with every project. These are the technologies and tools I'm exploring and using.",primaryFocus:"PRIMARY FOCUS",appDevelopment:"APP DEVELOPMENT",webBasics:"WEB FUNDAMENTALS",learning:"LEARNING",workflow:"WORKFLOW",skillDisclaimer:"Skill indicators are a snapshot of my current learning focus, not formal proficiency ratings.",githubTitle:"Open source, ongoing progress.",githubText:"Follow my repositories and see what I'm working on.",visitGithub:"Visit GitHub",publicRepos:"PUBLIC REPOSITORIES",followers:"FOLLOWERS",following:"FOLLOWING",statsLoading:"Loading public GitHub profile data…",statsError:"GitHub profile data is temporarily unavailable.",contactLabel:"CONTACT",contactTitle:"Have something in mind?",contactText:"Whether it's a project, an idea or just a conversation about technology, feel free to reach out.",elsewhere:"ELSEWHERE",socialTitle:"Find me online.",footerMade:"Designed & built with curiosity."
  },
  tr: {
    navAbout:"Hakkımda",navProjects:"Projeler",navSkills:"Yetenekler",navContact:"İletişim",eyebrow:"GELİŞTİRİCİ PORTFOLYOSU",hello:"Merhaba, ben",heroTitle:"Kodla faydalı şeyler geliştiriyorum.",heroText:"Python ve uygulama geliştirmeye odaklanan, kendini geliştirmeye devam eden bir yazılım geliştiricisiyim. Pratik fikirleri çalışan projelere dönüştürmeyi seviyorum.",viewProjects:"Projeleri keşfet",getInTouch:"İletişime geç",tagBuild:"Üret. Öğren. Geliştir.",scroll:"KEŞFETMEK İÇİN KAYDIR",aboutLabel:"HAKKIMDA",aboutTitle:"Kısaca ben.",aboutLead:"Beni merak duygusu yönlendiriyor. Kod yazmak, bu merakı faydalı bir şeye dönüştürmemi sağlıyor.",aboutText:"Ben Can. Ağırlıklı olarak Python ile çalışan ve uygulamalar geliştiren, yazılım alanında kendini geliştirmeye devam eden biriyim. Araçları keşfederek, problemleri çözerek ve projeleri adım adım iyileştirerek öğrenmeyi seviyorum.",aboutText2:"Bu site internetteki kişisel alanım; geliştirdiklerimi, öğrendiklerimi ve ilerlediğim yönü paylaşmak için burada.",moreGithub:"GitHub profilim",projectsLabel:"SEÇİLMİŞ ÇALIŞMALAR",projectsTitle:"Geliştirme aşamasındaki projeler.",allRepos:"Tüm depolar",desktopApp:"MASAÜSTÜ UYGULAMASI",inDevelopment:"GELİŞTİRİLİYOR",cleanCoreDesc:"Python ile geliştirilen Windows temizleme ve bakım aracı. Basit bir masaüstü arayüzü üzerinden rutin sistem temizliğini kolaylaştırmak için tasarlanıyor.",viewOnGithub:"GitHub'da görüntüle",nextProject:"SONRAKİ PROJE",comingSoon:"Yakında.",nextProjectDesc:"Yeni fikirler ve denemeler şekillendikçe burada yerini alacak.",workInProgress:"SIRADAKİLER İÇİN ALAN",projectNote:"Paylaşılmaya hazır hâle gelen yeni projeler buraya eklenecek.",skillsLabel:"ARAÇ KUTUSU",skillsTitle:"Kullandığım teknolojiler.",skillsIntro:"Kullandığım araçlar her projeyle birlikte gelişiyor. Şu anda üzerinde çalıştığım ve keşfettiğim teknolojiler bunlar.",primaryFocus:"ANA ODAK",appDevelopment:"UYGULAMA GELİŞTİRME",webBasics:"WEB TEMELLERİ",learning:"ÖĞRENİYORUM",workflow:"İŞ AKIŞI",skillDisclaimer:"Yetenek göstergeleri resmî yeterlilik puanları değil, mevcut öğrenme odağımın genel bir görünümüdür.",githubTitle:"Açık kaynak, sürekli gelişim.",githubText:"Depolarımı takip ederek üzerinde çalıştığım projeleri görebilirsin.",visitGithub:"GitHub profilime git",publicRepos:"HERKESE AÇIK DEPO",followers:"TAKİPÇİ",following:"TAKİP EDİLEN",statsLoading:"Herkese açık GitHub profil bilgileri yükleniyor…",statsError:"GitHub profil bilgileri şu anda alınamıyor.",contactLabel:"İLETİŞİM",contactTitle:"Aklında bir fikir mi var?",contactText:"Bir proje, fikir veya teknoloji üzerine sohbet… Bana ulaşmaktan çekinme.",elsewhere:"DİĞER PLATFORMLAR",socialTitle:"Beni internette bul.",footerMade:"Merakla tasarlandı ve geliştirildi."
  }
};

let currentLanguage = localStorage.getItem("rredza-language") || (navigator.language?.toLowerCase().startsWith("tr") ? "tr" : "en");
const languageToggle = document.getElementById("languageToggle");

function setLanguage(language) {
  currentLanguage = language;
  localStorage.setItem("rredza-language", language);
  document.documentElement.lang = language;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (translations[language][key]) element.textContent = translations[language][key];
  });
  languageToggle.innerHTML = language === "tr"
    ? '<span class="active-lang">TR</span> <span>/</span> EN'
    : 'TR <span>/</span> <span class="active-lang">EN</span>';
  languageToggle.setAttribute("aria-label", language === "tr" ? "Switch language to English" : "Dili Türkçe yap");
}
languageToggle.addEventListener("click", () => setLanguage(currentLanguage === "en" ? "tr" : "en"));
setLanguage(currentLanguage);

document.getElementById("year").textContent = new Date().getFullYear();

const menuToggle = document.getElementById("menuToggle");
const nav = document.querySelector(".desktop-nav");
menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

async function loadGithubProfile() {
  const status = document.getElementById("githubStatus");
  try {
    const response = await fetch("https://api.github.com/users/RRedza");
    if (!response.ok) throw new Error("GitHub API request failed");
    const profile = await response.json();
    document.getElementById("repoCount").textContent = profile.public_repos ?? "—";
    document.getElementById("followerCount").textContent = profile.followers ?? "—";
    document.getElementById("followingCount").textContent = profile.following ?? "—";
    status.textContent = currentLanguage === "tr" ? "GitHub profilinden canlı olarak alındı." : "Live data from the GitHub public profile.";
  } catch (error) {
    status.textContent = translations[currentLanguage].statsError;
  }
}
loadGithubProfile();
