
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});


function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('mobile-open');
}


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
        // Close mobile menu if open
        document.querySelector('.nav-links').classList.remove('mobile-open');
    });
});


document.querySelectorAll('.add-to-bag').forEach(button => {
    button.addEventListener('click', () => {
        button.textContent = '✓ Added!';
        button.style.background = '#2ecc71';
        button.style.color = '#fff';
        setTimeout(() => {
            button.textContent = 'Add to Bag';
            button.style.background = '';
            button.style.color = '';
        }, 2000);
    });
});


document.querySelector('.contact-box .btn-primary').addEventListener('click', () => {
    const inputs = document.querySelectorAll('.contact-box input');
    const textarea = document.querySelector('.contact-box textarea');
    
    const name = inputs[0].value.trim();
    const email = inputs[1].value.trim();
    const message = textarea.value.trim();

    if (!name || !email || !message) {
        alert('Please fill in all fields!');
        return;
    }

    alert(`Thank you, ${name}! We'll get back to you soon. 🎉`);
    inputs[0].value = '';
    inputs[1].value = '';
    textarea.value = '';
});

// Scroll reveal animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.card, .stat, .about-text').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});