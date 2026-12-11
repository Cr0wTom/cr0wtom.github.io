// Main navigation

const menuTrigger = document.querySelector(".menu-trigger");
const menu = document.getElementById("site-menu");

if (menuTrigger && menu) {
  const compactQuery = window.matchMedia(getComputedStyle(menu).getPropertyValue("--compactMenu"));
  let openBranch = null;

  const setOpenBranch = (branch) => {
    if (openBranch === branch) return;

    openBranch?.classList.remove("menu__branch--open");
    openBranch = branch;
    openBranch?.classList.add("menu__branch--open");
  };

  for (const branch of menu.querySelectorAll(".menu__branch")) {
    branch.addEventListener("pointerenter", ({ pointerType }) => {
      if (!compactQuery.matches && pointerType !== "touch") setOpenBranch(branch);
    });

    branch.addEventListener("pointerleave", () => {
      if (openBranch === branch && !branch.contains(document.activeElement)) setOpenBranch(null);
    });

    branch.addEventListener("focusin", () => {
      if (!compactQuery.matches) setOpenBranch(branch);
    });

    branch.addEventListener("focusout", ({ relatedTarget }) => {
      if (openBranch === branch && !branch.contains(relatedTarget) && !branch.matches(":hover")) setOpenBranch(null);
    });
  }

  const setCompactMenuOpen = (open) => {
    menu.hidden = compactQuery.matches && !open;
    menuTrigger.setAttribute("aria-expanded", String(open));
    if (!open) setOpenBranch(null);
  };

  const syncCompactMenu = () => {
    menuTrigger.hidden = !compactQuery.matches;
    setCompactMenuOpen(false);
  };

  menuTrigger.addEventListener("click", () => {
    setCompactMenuOpen(menu.hidden);
  });

  document.addEventListener("click", ({ target }) => {
    if (openBranch && !openBranch.contains(target)) setOpenBranch(null);
    if (compactQuery.matches && !menu.hidden && !menu.contains(target) && !menuTrigger.contains(target)) {
      setCompactMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;

    if (openBranch) {
      if (openBranch.contains(document.activeElement)) openBranch.querySelector(".menu__parent").focus();
      setOpenBranch(null);
    } else if (compactQuery.matches && !menu.hidden) {
      setCompactMenuOpen(false);
      menuTrigger.focus();
    }
  });

  menu.classList.add("menu--interactive");
  compactQuery.addEventListener("change", syncCompactMenu);
  syncCompactMenu();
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
