// 1. Акордеон «Питання та відповіді»
const accordion = document.querySelector("#faq-accordion");

if (accordion) {
  accordion.addEventListener("click", (event) => {
    const trigger = event.target.closest(".accordion-trigger");
    if (!trigger) return;

    const item = trigger.closest(".accordion-item");
    if (!item) return;

    const isOpen = item.classList.contains("is-open");

    // Закриваємо інші відкриті пункти, щоб список залишався компактним
    accordion.querySelectorAll(".accordion-item.is-open").forEach((openItem) => {
      if (openItem !== item) {
        openItem.classList.remove("is-open");
        const openTrigger = openItem.querySelector(".accordion-trigger");
        if (openTrigger) openTrigger.setAttribute("aria-expanded", "false");
      }
    });

    item.classList.toggle("is-open", !isOpen);
    trigger.setAttribute("aria-expanded", String(!isOpen));
  });
}

// 2. Модальне вікно запису на курс
const modal = document.querySelector("#enroll-modal");
const courseLabel = document.querySelector("#selected-course-label");
const courseSelect = document.querySelector("#modal-course-select");
const enrollForm = document.querySelector("#enroll-form");
const modalSuccess = document.querySelector("#modal-success");
let lastFocusedElement = null;

function openModal(courseName) {
  if (!modal) return;
  lastFocusedElement = document.activeElement;

  const chosenCourse = courseName || "Пробний урок";
  if (courseLabel) courseLabel.textContent = chosenCourse;
  if (courseSelect) {
    const hasOption = Array.from(courseSelect.options).some((opt) => opt.value === chosenCourse);
    courseSelect.value = hasOption ? chosenCourse : "Пробний урок";
  }

  if (enrollForm) {
    enrollForm.hidden = false;
    enrollForm.reset();
    if (courseSelect) courseSelect.value = hasCourseOption(chosenCourse) ? chosenCourse : "Пробний урок";
  }
  if (modalSuccess) modalSuccess.hidden = true;

  modal.hidden = false;
  const firstInput = modal.querySelector("input[name='name']");
  if (firstInput) firstInput.focus();
}

function hasCourseOption(value) {
  return courseSelect
    ? Array.from(courseSelect.options).some((opt) => opt.value === value)
    : false;
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

document.querySelectorAll(".open-modal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    openModal(btn.dataset.course);
  });
});

if (modal) {
  modal.addEventListener("click", (event) => {
    if (event.target.matches("[data-close-modal]")) {
      closeModal();
    }
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
});

if (enrollForm) {
  enrollForm.addEventListener("submit", (event) => {
    event.preventDefault();
    enrollForm.hidden = true;
    if (modalSuccess) modalSuccess.hidden = false;
  });
}
