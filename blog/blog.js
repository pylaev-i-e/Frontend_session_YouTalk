(function () {
  const filterChips = document.querySelectorAll(".filter__chip");

  // фильтр по темам, для красивой обводки
  filterChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      filterChips.forEach((other) => {
        if (other !== chip) {
          other.classList.remove("filter__chip--active");
        }
      });
      chip.classList.toggle("filter__chip--active");
    });
  });
})();
