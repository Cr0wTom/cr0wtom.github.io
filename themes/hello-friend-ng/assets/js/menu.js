// Main navigation

const menuTrigger = document.querySelector(".menu-trigger");
const menu = document.getElementById("site-menu");

if (menuTrigger && menu) {
  const phoneWidth = getComputedStyle(document.body).getPropertyValue("--phoneWidth");
  const mobileQuery = window.matchMedia(phoneWidth);
  const openDropdown = () => menu.querySelector(".menu__disclosure[open]");

  const setMobileMenuOpen = (open) => {
    menu.hidden = mobileQuery.matches && !open;
    menuTrigger.setAttribute("aria-expanded", String(open));
    if (!open) openDropdown()?.removeAttribute("open");
  };

  const syncMobileMenu = () => {
    menuTrigger.hidden = !mobileQuery.matches;
    setMobileMenuOpen(false);
  };

  menuTrigger.addEventListener("click", () => {
    setMobileMenuOpen(menu.hidden);
  });

  document.addEventListener("click", ({ target }) => {
    if (!target.closest(".menu__disclosure")) openDropdown()?.removeAttribute("open");
    if (mobileQuery.matches && !menu.hidden && !menu.contains(target) && !menuTrigger.contains(target)) {
      setMobileMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    const dropdown = openDropdown();
    if (dropdown) {
      if (dropdown.contains(document.activeElement)) dropdown.querySelector("summary").focus();
      dropdown.open = false;
    } else if (mobileQuery.matches && !menu.hidden) {
      setMobileMenuOpen(false);
      menuTrigger.focus();
    }
  });

  mobileQuery.addEventListener("change", syncMobileMenu);
  syncMobileMenu();
}

const language = document.getElementsByTagName('html')[0].lang;
const logo = document.querySelector(".logo__pathname");
if(logo){
  window.onload = () => {
    let path = window.location.pathname.substring(1);
    path = path.replace(language+'/','')
    logo.textContent += path.substring(0,path.indexOf('/'));
  };
}
