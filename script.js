const slides = [
  {
    image: "assets/img/slide 1.png",
    alt: "HP Sprocket sobre una mesa con fotos y papeles",
    label: "Compacta.",
    caption:
      "Llevála en tu mochila, cartera o tote bag y tenela lista cada vez que aparezca un momento que valga la pena guardar.",
  },
  {
    image: "assets/img/slide 2.png",
    alt: "Celular conectado a HP Sprocket",
    label: "Inalámbrica.",
    caption:
      "Conectala por Bluetooth desde tu celular e imprimí en segundos, sin depender de cables ni computadoras.",
  },
  {
    image: "assets/img/slide 3.png",
    alt: "Manos armando un cuaderno con fotos impresas",
    label: "Adhesiva.",
    caption:
      "Pegá tus fotos directamente en journals, collages, agendas o donde quieras seguir contando tu historia.",
  },
];

const activeImage = document.querySelector(".active-slide img");
const activeCaption = document.querySelector(".slide-caption");
const slidesTrack = document.querySelector(".slides");
const sideImages = document.querySelectorAll(".side-slide");
const prevButton = document.querySelector(".prev");
const nextButton = document.querySelector(".next");
const siteHeader = document.querySelector(".site-header");
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
let currentSlide = 0;

function renderSlides() {
  const prevIndex = (currentSlide + slides.length - 1) % slides.length;
  const nextIndex = (currentSlide + 1) % slides.length;

  activeImage.src = slides[currentSlide].image;
  activeImage.alt = slides[currentSlide].alt;
  activeCaption.innerHTML = `<strong>${slides[currentSlide].label}</strong><span>${slides[currentSlide].caption}</span>`;
  sideImages[0].src = slides[prevIndex].image;
  sideImages[1].src = slides[nextIndex].image;
}

function goToSlide(direction) {
  slidesTrack.style.setProperty("--slide-shift", direction > 0 ? "18px" : "-18px");
  slidesTrack.classList.add("is-changing");

  window.setTimeout(() => {
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    renderSlides();
    slidesTrack.classList.remove("is-changing");
  }, 180);
}

prevButton.addEventListener("click", () => goToSlide(-1));

nextButton.addEventListener("click", () => goToSlide(1));

menuToggle.addEventListener("click", () => {
  const isOpen = siteHeader.classList.toggle("is-menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menu" : "Abrir menu");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteHeader.classList.remove("is-menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu");
  });
});
