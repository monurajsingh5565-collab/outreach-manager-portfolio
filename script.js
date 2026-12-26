// EDIT THESE THREE LINES
const NAME = "Your Name";
const EMAIL = "";      // e.g. "name@gmail.com"
const LINKEDIN = "";   // full profile URL

document.querySelectorAll("[data-name]").forEach(el => el.textContent = NAME);
if (EMAIL) document.querySelectorAll("[data-mail]").forEach(a => {
  a.href = "mailto:" + EMAIL;
  if (!a.classList.contains("btn")) a.textContent = EMAIL;
});
const li = document.querySelector("[data-linkedin]");
if (li && LINKEDIN) { li.href = LINKEDIN; li.hidden = false; }

const menu = document.getElementById("menu"), nav = document.querySelector("nav");
menu.onclick = () => menu.setAttribute("aria-expanded", nav.classList.toggle("open"));
nav.onclick = () => nav.classList.remove("open");

document.querySelectorAll(".copy").forEach(b => b.onclick = async () => {
  const box = b.parentElement;
  const text = box.querySelector("p").textContent + "\n\n" + box.querySelector("pre").textContent;
  try { await navigator.clipboard.writeText(text); b.textContent = "Copied"; }
  catch { b.textContent = "Select and copy manually"; }
});
