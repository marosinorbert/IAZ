// ==========================
// NAVIGATION & SCROLL
// ==========================
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const nav = document.querySelector('nav');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

window.addEventListener('scroll', () => {
  if(window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

// ==========================
// GALLERY FILTER & LIGHTBOX
// ==========================
const filterButtons = document.querySelectorAll('.filters button');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.querySelector('.lightbox');
const lightboxImg = lightbox.querySelector('img');
const lightboxClose = lightbox.querySelector('span');

filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      if(filter === 'all' || item.dataset.category === filter){
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

// Lightbox
galleryItems.forEach(item => {
  item.addEventListener('click', () => {
    lightbox.style.display = 'flex';
    lightboxImg.src = item.querySelector('img').src;
  });
});

lightboxClose.addEventListener('click', () => {
  lightbox.style.display = 'none';
});

lightbox.addEventListener('click', (e) => {
  if(e.target === lightbox) lightbox.style.display = 'none';
});

// ==========================
// ANIMATED COUNTERS
// ==========================
const counters = document.querySelectorAll('.counter');
counters.forEach(counter => {
  const updateCount = () => {
    const target = +counter.getAttribute('data-target');
    const count = +counter.innerText;
    const increment = target / 200; // adjust speed
    if(count < target){
      counter.innerText = Math.ceil(count + increment);
      setTimeout(updateCount, 10);
    } else {
      counter.innerText = target;
    }
  }
  updateCount();
});

// ==========================
// BOOKING FORM MULTI-STEP + LOCALSTORAGE
// ==========================
let currentStep = 0;
const steps = document.querySelectorAll('.step');
const nextBtns = document.querySelectorAll('.next-step');
const prevBtns = document.querySelectorAll('.prev-step');
const bookingForm = document.getElementById('bookingForm');
const summaryService = document.getElementById('summaryService');
const summaryDate = document.getElementById('summaryDate');
const summaryTime = document.getElementById('summaryTime');
const submitBooking = document.getElementById('submitBooking');
const bookingSuccess = document.querySelector('.booking-success');
const closeSuccess = document.getElementById('closeSuccess');
const progressSteps = document.querySelectorAll('.progress-step');

const showStep = (n) => {
  steps.forEach((step, index) => {
    step.classList.remove('active');
    if(index === n) step.classList.add('active');
    progressSteps[index].classList.remove('active');
    if(index <= n) progressSteps[index].classList.add('active');
  });
}

nextBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // simple validation
    const inputs = steps[currentStep].querySelectorAll('input, select');
    for(let input of inputs){
      if(!input.checkValidity()){
        input.reportValidity();
        return;
      }
    }
    currentStep++;
    showStep(currentStep);
    updateSummary();
  });
});

prevBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    currentStep--;
    showStep(currentStep);
    updateSummary();
  });
});

const updateSummary = () => {
  const service = bookingForm.querySelector('input[name="service"]:checked');
  const date = document.getElementById('date').value;
  const time = document.getElementById('time').value;

  summaryService.innerText = service ? service.value : '';
  summaryDate.innerText = date;
  summaryTime.innerText = time;
}

// Submit Booking
submitBooking.addEventListener('click', () => {
  // Validate final step
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  if(!name || !phone){
    alert('Kérjük töltse ki a kötelező mezőket!');
    return;
  }

  const bookingData = {
    service: bookingForm.querySelector('input[name="service"]:checked').value,
    date: document.getElementById('date').value,
    time: document.getElementById('time').value,
    name: name,
    email: document.getElementById('email').value,
    phone: phone,
    note: document.getElementById('note').value
  };

  // Save to LocalStorage
  let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
  bookings.push(bookingData);
  localStorage.setItem('bookings', JSON.stringify(bookings));

  // Show success modal
  bookingSuccess.style.display = 'flex';
});

closeSuccess.addEventListener('click', () => {
  bookingSuccess.style.display = 'none';
  bookingForm.reset();
  currentStep = 0;
  showStep(currentStep);
});

// ==========================
// CONTACT FORM VALIDATION
// ==========================
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('contactName').value;
  const email = document.getElementById('contactEmail').value;
  const phone = document.getElementById('contactPhone').value;
  const message = document.getElementById('contactMessage').value;

  if(!name || !phone || !message){
    alert('Kérjük töltse ki a kötelező mezőket!');
    return;
  }

  // Optionally send via AJAX or email API here

  contactSuccess.style.display = 'block';
  contactForm.reset();
});
