document.addEventListener("DOMContentLoaded", function () {

  const statItems = document.querySelectorAll(".stat-item");
  const animateCounter = (counter) => {
    const target = parseInt(counter.getAttribute("data-count"), 10);
    let current = 0;
    const duration = 2000;
    const step = target / (duration / 16);
    const update = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };
    update();
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target.querySelector("[data-count]");
        if (counter && !counter.hasAttribute("data-animated")) {
          animateCounter(counter);
          counter.setAttribute("data-animated", "true");
          observer.unobserve(entry.target);
        }
      }
    });
  }, { rootMargin: "0px 0px -50px 0px", threshold: 0.1 });

  statItems.forEach(item => observer.observe(item));
});


window.addEventListener('scroll', function () {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled', 'opaque');
  } else {
    navbar.classList.remove('scrolled', 'opaque');
  }
});


document.addEventListener('DOMContentLoaded', function () {
  function shuffleArray(array) {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  const courseCardsContainer = document.querySelector('.row.g-4');
  if (!courseCardsContainer) return; 

  const allCards = Array.from(courseCardsContainer.children);
  const searchInput = document.getElementById('searchInput');

  function applyFilters() {
    const activeBtn = document.querySelector('.filter-btn.active');
    const activeFilter = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
    const searchTerm = searchInput?.value.trim().toLowerCase() || '';

    const filteredCards = allCards.filter(card => {
      const rawCategories = card.getAttribute('data-category') || '';
      const categories = rawCategories.split(' ').map(c => c.trim()).filter(c => c !== '');
      const title = (card.getAttribute('data-title') || '').toLowerCase();
      const matchesCategory = activeFilter === 'all' || categories.includes(activeFilter);
      const matchesSearch = !searchTerm || title.includes(searchTerm);
      return matchesCategory && matchesSearch;
    });

    const shuffledCards = shuffleArray(filteredCards);
    courseCardsContainer.innerHTML = '';
    shuffledCards.forEach(card => courseCardsContainer.appendChild(card));
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  applyFilters();
});


document.addEventListener('DOMContentLoaded', function () {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      alert('Thank you for your message! We will get back to you soon.');
      this.reset();
    });
  }
});


document.addEventListener('DOMContentLoaded', function () {
  const admissionForm = document.getElementById('admissionFormElement');
  if (admissionForm) {
    admissionForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const successMsg = document.getElementById('successMessage');
      const formContainer = document.getElementById('admissionForm');
      if (successMsg && formContainer) {
        successMsg.classList.remove('d-none');
        formContainer.classList.add('d-none');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }
});