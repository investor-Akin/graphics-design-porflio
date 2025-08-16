document.addEventListener('DOMContentLoaded', function() {
    const toggleBtn = document.querySelector('.navbar__toggle');
    const navMenu = document.querySelector('.navbar__menu');
    const links = document.querySelectorAll('.navbar__links a');

    toggleBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        toggleBtn.classList.toggle('active');
    });

    links.forEach(link => {
        link.addEventListener('click', function() {
            if (navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                toggleBtn.classList.remove('active');
            }
        });
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(btn => btn.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            
            portfolioItems.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
});

document.addEventListener("DOMContentLoaded", () => {
  const faqs = document.querySelectorAll(".faqs details");

  faqs.forEach((faq) => {
    faq.addEventListener("toggle", () => {
      if (faq.open) {
        // Close all other details
        faqs.forEach((otherFaq) => {
          if (otherFaq !== faq) {
            otherFaq.removeAttribute("open");
          }
        });
      }
    });
  });
});

const testimonials = document.querySelectorAll(".testimonial");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;

// Show testimonial
function showTestimonial(i) {
  testimonials.forEach((t, idx) => {
    t.classList.remove("active");
    if (idx === i) {
      t.classList.add("active");
    }
  });
}

// Next button
nextBtn.addEventListener("click", () => {
  index++;
  if (index > testimonials.length - 1) index = 0;
  showTestimonial(index);
});

// Prev button
prevBtn.addEventListener("click", () => {
  index--;
  if (index < 0) index = testimonials.length - 1;
  showTestimonial(index);
});

// Auto move every 5s
setInterval(() => {
  index++;
  if (index > testimonials.length - 1) index = 0;
  showTestimonial(index);
}, 5000);
