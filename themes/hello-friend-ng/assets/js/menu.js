// Mobile menu

const menuTrigger = document.querySelector(".menu-trigger");
const menu = document.getElementById("site-menu");

if (menuTrigger && menu) {
  const phoneWidth = getComputedStyle(document.body).getPropertyValue("--phoneWidth");
  const mobileQuery = window.matchMedia(phoneWidth);

  const syncMobileMenu = () => {
    menuTrigger.hidden = !mobileQuery.matches;
    menu.hidden = mobileQuery.matches;
    menuTrigger.setAttribute("aria-expanded", "false");
  };

  menuTrigger.addEventListener("click", () => {
    menu.hidden = !menu.hidden;
    menuTrigger.setAttribute("aria-expanded", String(!menu.hidden));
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
