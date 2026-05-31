(function () {
  const menuToggle = document.getElementById("header-menu-toggle");
  const menuButton = document.querySelector(".header__burger");
  const menuNav = document.getElementById("header-nav");

  if (!menuToggle || !menuButton || !menuNav) {
    return;
  }

  // открывашка для меню в мобилке
  function syncMenuState() {
    const isOpen = menuToggle.checked;
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Закрыть меню" : "Открыть меню",
    );
  }

  menuToggle.addEventListener("change", syncMenuState);

  // закрывашка для меню по клику на ссылку в мобилке
  menuNav.querySelectorAll("a, button").forEach((control) => {
    control.addEventListener("click", () => {
      if (menuToggle.checked) {
        menuToggle.checked = false;
        syncMenuState();
      }
    });
  });

  syncMenuState();
})();
