const items = [...document.querySelectorAll("[data-en]")];
items.forEach(el => el.dataset.tr = el.textContent);
const lang = document.getElementById("lang");

function setLanguage(code) {
  items.forEach(el => el.textContent = el.dataset[code]);
  document.documentElement.lang = code;
  lang.textContent = code === "tr" ? "English" : "Türkçe";
  try { localStorage.setItem("rredza-language", code); } catch {}
}
let saved = "tr";
try { if (localStorage.getItem("rredza-language") === "en") saved = "en"; } catch {}
setLanguage(saved);
lang.addEventListener("click", () => setLanguage(document.documentElement.lang === "tr" ? "en" : "tr"));
