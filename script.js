const modal = document.getElementById("enquireModal");
const enquireBtn = document.querySelector(".enquire");
const closeBtn = document.querySelector(".close-enquire");

/*----- NAVBAR HIDE ON SCROLL DOWN ------*/

let lastScrollTop = 0;
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {
  let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop && scrollTop > 100) {
    navbar.classList.add("hide-navbar");
  } else {
    navbar.classList.remove("hide-navbar");
  }

  lastScrollTop = scrollTop;
});
/* Enqury model logic Form */



/* Open when Enquire button clicked */

enquireBtn.addEventListener("click", function () {
  modal.style.display = "flex";
});

/* Close Popup (FIXED VARIABLE) */
function closeEnquireModal() {
  modal.style.display = "none";   
}

/* Close button click (ADDED) */
if (closeBtn) {
  closeBtn.addEventListener("click", function () {
    modal.style.display = "none";
  });
}

/* Close when clicking outside */

window.addEventListener("click", function (e) {
  if (e.target === modal) {
    modal.style.display = "none";
  }
});

/* Auto popup when website opens */

window.addEventListener("load", function () {
  setTimeout(function () {
    modal.style.display = "flex";
  }, 1500);
});

/* Show popup every 1 minute */

setInterval(function () {
  modal.style.display = "flex";
}, 60000);

/* Open modal from Enquire button */

function openEnquireModal() {
  document.getElementById("enquireModal").style.display = "flex";
}
function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("active");
}
/* SMOOTH SCROLL NAVIGATION */

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();

    const targetId = this.getAttribute("href");
    const target = document.querySelector(targetId);

    if (target) {
      target.scrollIntoView({
        behavior: "smooth"
      });
    }

    /* Close mobile menu after click */
    const mobileMenu = document.getElementById("mobileMenu");
    if (mobileMenu) {
      mobileMenu.classList.remove("active");
    }
  });
});