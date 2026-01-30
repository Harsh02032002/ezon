// NAVBAR SCROLL & MOBILE MENU
const navbar = document.getElementById('navbar');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

navToggle.addEventListener('click', () => {
  navMenu.classList.toggle('active');
});

// Close menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('active');
  });
});

// HERO SLIDER
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.hero-dot');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
let currentSlide = 0;
let heroInterval;

function showSlide(index) {
  heroSlides.forEach((slide, i) => {
    slide.classList.toggle('active', i === index);
  });
  heroDots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });
  currentSlide = index;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % heroSlides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + heroSlides.length) % heroSlides.length;
  showSlide(currentSlide);
}

function startAutoSlide() {
  heroInterval = setInterval(nextSlide, 5000);
}

function stopAutoSlide() {
  clearInterval(heroInterval);
}

nextBtn.addEventListener('click', () => {
  stopAutoSlide();
  nextSlide();
  startAutoSlide();
});

prevBtn.addEventListener('click', () => {
  stopAutoSlide();
  prevSlide();
  startAutoSlide();
});

heroDots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    stopAutoSlide();
    showSlide(index);
    startAutoSlide();
  });
});

startAutoSlide();

// TABS
const tabBtns = document.querySelectorAll('.tab-btn');
const tabPanels = document.querySelectorAll('.tab-panel');

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const targetTab = btn.dataset.tab;

    tabBtns.forEach(b => b.classList.remove('active'));
    tabPanels.forEach(p => p.classList.remove('active'));

    btn.classList.add('active');
    document.getElementById(targetTab).classList.add('active');
  });
});

// STORIES SLIDER
const storiesTrack = document.getElementById('storiesTrack');
const storiesCards = document.querySelectorAll('.story-card');
const storiesPrev = document.getElementById('storiesPrev');
const storiesNext = document.getElementById('storiesNext');
let storiesIndex = 0;

function getCardsPerView() {
  if (window.innerWidth <= 600) return 1;
  if (window.innerWidth <= 968) return 2;
  return 3;
}

function moveStories() {
  const cardsPerView = getCardsPerView();
  const cardWidth = storiesCards[0].offsetWidth + 24; // including gap
  const maxIndex = storiesCards.length - cardsPerView;

  if (storiesIndex > maxIndex) storiesIndex = maxIndex;
  if (storiesIndex < 0) storiesIndex = 0;

  storiesTrack.style.transform = `translateX(-${storiesIndex * cardWidth}px)`;
}

storiesNext.addEventListener('click', () => {
  const cardsPerView = getCardsPerView();
  const maxIndex = storiesCards.length - cardsPerView;
  if (storiesIndex < maxIndex) {
    storiesIndex++;
    moveStories();
  }
});

storiesPrev.addEventListener('click', () => {
  if (storiesIndex > 0) {
    storiesIndex--;
    moveStories();
  }
});

window.addEventListener('resize', moveStories);

// CONTACT POPUP
const openPopupBtn = document.getElementById('openPopup');
const closePopupBtn = document.getElementById('closePopup');
const contactPopup = document.getElementById('contactPopup');
const popupOverlay = document.getElementById('popupOverlay');

openPopupBtn.addEventListener('click', () => {
  contactPopup.classList.add('active');
  popupOverlay.classList.add('active');
});

closePopupBtn.addEventListener('click', () => {
  contactPopup.classList.remove('active');
  popupOverlay.classList.remove('active');
});

popupOverlay.addEventListener('click', () => {
  contactPopup.classList.remove('active');
  popupOverlay.classList.remove('active');
});

// MAIN CONTACT FORM
document.getElementById('mainContactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const formData = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    countryCode: document.getElementById('countryCode').value,
    phone: document.getElementById('phone').value.trim(),
    product: document.getElementById('product').value,
    message: document.getElementById('message').value.trim(),
    submittedAt: new Date().toISOString(),
  };

  console.log('═══════════════════════════════════════');
  console.log('📩 MAIN CONTACT FORM SUBMISSION');
  console.log('═══════════════════════════════════════');
  console.log('Name:', formData.name);
  console.log('Email:', formData.email);
  console.log('Phone:', formData.countryCode + ' ' + formData.phone);
  console.log('Product:', formData.product);
  console.log('Message:', formData.message);
  console.log('Submitted At:', formData.submittedAt);
  console.log('Full Data Object:', formData);
  console.log('═══════════════════════════════════════');

  const messageDiv = document.getElementById('formMessage');
  messageDiv.textContent = '✓ Thank you! Your inquiry has been submitted successfully.';
  messageDiv.className = 'success';

  this.reset();

  setTimeout(() => {
    messageDiv.style.display = 'none';
  }, 5000);
});

// POPUP CONTACT FORM
document.getElementById('popupContactForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const inputs = this.querySelectorAll('input, textarea');
  const formData = {
    name: inputs[0].value.trim(),
    email: inputs[1].value.trim(),
    message: inputs[2].value.trim(),
    submittedAt: new Date().toISOString(),
  };

  console.log('═══════════════════════════════════════');
  console.log('📩 POPUP CONTACT FORM SUBMISSION');
  console.log('═══════════════════════════════════════');
  console.log('Name:', formData.name);
  console.log('Email:', formData.email);
  console.log('Message:', formData.message);
  console.log('Submitted At:', formData.submittedAt);
  console.log('Full Data Object:', formData);
  console.log('═══════════════════════════════════════');

  const messageDiv = document.getElementById('popupFormMessage');
  messageDiv.innerHTML =
    '<span style="color: #10b981; font-weight: 600;">✓ Submitted successfully!</span>';

  this.reset();

  setTimeout(() => {
    contactPopup.classList.remove('active');
    popupOverlay.classList.remove('active');
    messageDiv.innerHTML = '';
  }, 2000);
});

// SMOOTH SCROLL FOR ANCHOR LINKS
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth',
      });
    }
  });
});

// SCROLL ANIMATIONS (Intersection Observer)
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px',
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document
  .querySelectorAll('.feature-card, .product-card, .usecase-item, .roi-card')
  .forEach(el => {
    observer.observe(el);
  });
