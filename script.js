const collapse = function (event) {
  const button = event.currentTarget;
  const section = button.closest(".container").querySelector(".row");
  section.classList.toggle("d-none");
};
