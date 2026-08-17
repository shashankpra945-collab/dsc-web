// Initialization for ES Users
import { Carousel, initMDB } from "mdb-ui-kit";

initMDB({ Carousel });

// Example: Fetch latest event data (replace with your actual data source)
function updateEvent() {
    // Simulate fetching data (replace with API call or CMS data)
    const latestEvent = {
        title: "Annual Sports Day 2024",
        date: "June 2, 2024 | 9:00 AM",
        desc: "Participate in cricket, football, and more! Prizes for winners.",
        img: "https://via.placeholder.com/600x400?text=Sports+Day",
        link: "#",
        seats: "20 seats left"
    };

    // Update the DOM
    document.getElementById("eventTitle").textContent = latestEvent.title;
    document.getElementById("eventDate").textContent = `📅 ${latestEvent.date}`;
    document.getElementById("eventDesc").textContent = latestEvent.desc;
    document.getElementById("eventImage").src = latestEvent.img;
    document.getElementById("eventLink").href = latestEvent.link;
    document.getElementById("eventStatus").textContent = latestEvent.seats;
}

// Call this function whenever you need to update the event
updateEvent();

// Optional: Auto-update every 24 hours (remove if manually updated)
// setInterval(updateEvent, 86400000);

const swiper = new Swiper('.swiper-container', {
    slidesPerView: 1,
    spaceBetween: 20,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
    breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
    }
});


// Add random floating icons
document.addEventListener('DOMContentLoaded', function () {
    const icons = ['book', 'graduation-cap', 'users', 'lightbulb'];
    const colors = ['#FFD700', '#4CAF50', '#FF5252', '#2196F3'];
    const container = document.querySelector('.floating-icons');

    for (let i = 0; i < 8; i++) {
        const icon = document.createElement('div');
        icon.className = 'floating-icon';
        icon.innerHTML = `
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" 
                 stroke="${colors[i % 4]}" stroke-width="1.5">
              <use href="#${icons[i % 4]}-icon"/>
            </svg>`;

        icon.style.left = `${Math.random() * 90 + 5}%`;
        icon.style.top = `${Math.random() * 80 + 10}%`;
        icon.style.animationDelay = `${Math.random() * 5}s`;
        icon.style.animationDuration = `${10 + Math.random() * 10}s`;

        container.appendChild(icon);
    }
});



        // Loading bar animation
    window.addEventListener('scroll', function () {
            const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercentage = (scrollTop / scrollHeight) * 100;
    document.querySelector('.loading-bar').style.width = scrollPercentage + '%';
        });

    // Card animation on scroll
    document.addEventListener('DOMContentLoaded', function () {
            const statCards = document.querySelectorAll('.stat-card');

            const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add delay based on index for sequential animation
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 150);
            }
        });
            }, {
        threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
            });

            statCards.forEach(card => {
        observer.observe(card);
            });
        });

