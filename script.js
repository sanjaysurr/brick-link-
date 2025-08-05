document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.getAttribute("data-filter");
    const cards = document.querySelectorAll(".property-card");

    cards.forEach((card) => {
      if (card.classList.contains(filter)) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const navItems = document.querySelectorAll('.nav-links li a');

  // Toggle mobile menu
  hamburger.addEventListener('click', function() {
    this.classList.toggle('active');
    navLinks.classList.toggle('show');
    document.body.style.overflow = navLinks.classList.contains('show') ? 'hidden' : '';
  });

  // Close menu when clicking on links
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('show');
      document.body.style.overflow = '';
    });
  });

  // Close menu when clicking outside
  document.addEventListener('click', function(event) {
    if (!event.target.closest('.navbar') && navLinks.classList.contains('show')) {
      hamburger.classList.remove('active');
      navLinks.classList.remove('show');
      document.body.style.overflow = '';
    }
  });
});

// Featured Cards Rotation

 const cards = document.querySelectorAll('.featured-card');
let currentCard = 0;

function showCard(index) {
  cards.forEach((card, i) => {
    card.style.display = i === index ? 'block' : 'none';
  });
}

document.getElementById('nextBtn').addEventListener('click', () => {
  currentCard = (currentCard + 1) % cards.length;
  showCard(currentCard);
});

document.getElementById('prevBtn').addEventListener('click', () => {
  currentCard = (currentCard - 1 + cards.length) % cards.length;
  showCard(currentCard);
});

// Auto rotate
showCard(currentCard);
setInterval(() => {
  currentCard = (currentCard + 1) % cards.length;
  showCard(currentCard);
}, 5000);


  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('active');
      faqItems.forEach(i => i.classList.remove('active'));
      if (!isOpen) item.classList.add('active');
    });
  });

