<<<<<<< HEAD
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault(); //stops page from refreshing

  //optional: do something with form data here (AJAX, FETCH, etc.)
  const formData = new FormData(form);
  console.log("Form Submitted:", Object.fromEntries(formData.entries()));

  //Form success message
  successMessage.style.display = "block";

  //hide success message after 3 seconds
  setTimeout(() => {
    successMessage.style.display = "none";
  }, 3000);

  //clears form
  form.reset();
});

// Scroll-to-top button
const scrollBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});
scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// animation on scroll
AOS.init({
  duration: 1000,
  once: true,
});

/*
// eventlistener for nav
let navigation = document.querySelector(".navigation");
navigation.addEventListener("click", function () {
  navigation.classList.add("show");
});
*/
const swiper = new Swiper(".projects", {
  // Number of slides to show at once
  slidesPerView: 1,
  spaceBetween: 50,

  // Enable loop mode
  loop: true,

  // Autoplay
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  // Pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // Responsive breakpoints
  breakpoints: {
    480: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },

  // Effects
  effect: "slide",
  speed: 600,

  // Keyboard control
  keyboard: {
    enabled: true,
  },

  // Mouse wheel control
  mousewheel: false,
});

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  // Add a short delay so users can notice the loader
  setTimeout(() => {
    loader.classList.add("hidden");
    // Optional: remove loader from DOM after fade-out
    setTimeout(() => loader.remove(), 500);
  }, 3000); // 800ms delay before hiding
});

// event to display nav
const btn = document.getElementById("menuBtn");
const menu = document.getElementById("navMenu");

btn.addEventListener("click", () => {
  btn.classList.toggle("active");
  menu.classList.toggle("active");
});
=======
const form = document.getElementById("contactForm");
const successMessage = document.getElementById("successMessage");

form.addEventListener("submit", function (event) {
  event.preventDefault(); //stops page from refreshing

  //optional: do something with form data here (AJAX, FETCH, etc.)
  const formData = new FormData(form);
  console.log("Form Submitted:", Object.fromEntries(formData.entries()));

  //Form success message
  successMessage.style.display = "block";

  //hide success message after 3 seconds
  setTimeout(() => {
    successMessage.style.display = "none";
  }, 3000);

  //clears form
  form.reset();
});

// Scroll-to-top button
const scrollBtn = document.getElementById("scrollTopBtn");
window.addEventListener("scroll", () => {
  if (
    document.body.scrollTop > 200 ||
    document.documentElement.scrollTop > 200
  ) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
});
scrollBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// animation on scroll
AOS.init({
  duration: 1000,
  once: true,
});

/*
// eventlistener for nav
let navigation = document.querySelector(".navigation");
navigation.addEventListener("click", function () {
  navigation.classList.add("show");
});
*/
const swiper = new Swiper(".projects", {
  // Number of slides to show at once
  slidesPerView: 1,
  spaceBetween: 50,

  // Enable loop mode
  loop: true,

  // Autoplay
  autoplay: {
    delay: 3000,
    disableOnInteraction: false,
  },

  // Pagination
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // Responsive breakpoints
  breakpoints: {
    480: {
      slidesPerView: 1,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 2,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
  },

  // Effects
  effect: "slide",
  speed: 600,

  // Keyboard control
  keyboard: {
    enabled: true,
  },

  // Mouse wheel control
  mousewheel: false,
});

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  // Add a short delay so users can notice the loader
  setTimeout(() => {
    loader.classList.add("hidden");
    // Optional: remove loader from DOM after fade-out
    setTimeout(() => loader.remove(), 500);
  }, 3000); // 800ms delay before hiding
});

// event to display nav
const btn = document.getElementById("menuBtn");
const menu = document.getElementById("navMenu");

btn.addEventListener("click", () => {
  btn.classList.toggle("active");
  menu.classList.toggle("active");
});
>>>>>>> 4d38a3e9f14e3d12c8735d6696f34abdd4559918
