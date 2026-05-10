// Language translations
const translations = {
    ar: {
        home: "الرئيسية",
        about: "عن الشركة",
        services: "الخدمات",
        contact: "التواصل",
        "hero-title": "مرحباً بكم في Global Zone",
        "hero-subtitle": "شركة تسويق عالمي متخصصة في شراء البضائع الأوروبية من كردستان العراق",
        "learn-more": "اعرف المزيد",
        "about-title": "عن الشركة",
        "about-text": "Global Zone هي شركة رائدة في مجال التسويق العالمي، متخصصة في توفير أفضل البضائع الأوروبية لعملائنا في كردستان العراق. نحن نضمن جودة عالية وخدمة متميزة.",
        "services-title": "خدماتنا",
        "service1-title": "شراء البضائع الأوروبية",
        "service1-text": "نوفر أفضل المنتجات الأوروبية بأسعار تنافسية",
        "service2-title": "تسويق عالمي",
        "service2-text": "نساعدك في الوصول إلى الأسواق العالمية",
        "service3-title": "شحن وتوزيع",
        "service3-text": "خدمات شحن موثوقة وسريعة",
        "testimonials-title": "آراء العملاء",
        "testimonial1": "\"خدمة ممتازة ومنتجات عالية الجودة. أوصي بها بشدة.\"",
        "testimonial2": "\"تجربة رائعة مع Global Zone. شحن سريع وموثوق.\"",
        "testimonial3": "\"أفضل شركة للتسويق العالمي في المنطقة.\"",
        "client1": "- أحمد محمد",
        "client2": "- فاطمة علي",
        "client3": "- محمد حسن",
        "contact-title": "تواصل معنا",
        "contact-form-title": "أرسل رسالة",
        "contact-info-title": "معلومات التواصل",
        "name-label": "الاسم",
        "email-label": "البريد الإلكتروني",
        "message-label": "الرسالة",
        "send-message": "إرسال الرسالة",
        "address": "كردستان العراق",
        "phone": "+964 751 009510"
    },
    en: {
        home: "Home",
        about: "About",
        services: "Services",
        contact: "Contact",
        "hero-title": "Welcome to Global Zone",
        "hero-subtitle": "A global marketing company specializing in purchasing European goods from Kurdistan, Iraq",
        "learn-more": "Learn More",
        "about-title": "About Us",
        "about-text": "Global Zone is a leading company in global marketing, specializing in providing the best European goods to our customers in Kurdistan, Iraq. We ensure high quality and excellent service.",
        "services-title": "Our Services",
        "service1-title": "European Goods Purchase",
        "service1-text": "We provide the best European products at competitive prices",
        "service2-title": "Global Marketing",
        "service2-text": "We help you reach global markets",
        "service3-title": "Shipping & Distribution",
        "service3-text": "Reliable and fast shipping services",
        "testimonials-title": "Client Testimonials",
        "testimonial1": "\"Excellent service and high-quality products. Highly recommended.\"",
        "testimonial2": "\"Great experience with Global Zone. Fast and reliable shipping.\"",
        "testimonial3": "\"Best global marketing company in the region.\"",
        "client1": "- Ahmed Mohamed",
        "client2": "- Fatima Ali",
        "client3": "- Mohamed Hassan",
        "contact-title": "Contact Us",
        "contact-form-title": "Send a Message",
        "contact-info-title": "Contact Information",
        "name-label": "Name",
        "email-label": "Email",
        "message-label": "Message",
        "send-message": "Send Message",
        "address": "Kurdistan, Iraq",
        "phone": "+964 XXX XXX XXXX"
    }
};

// Current language
let currentLang = 'ar';

// Function to change language
function changeLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update active language button
    document.getElementById('lang-ar').classList.toggle('active', lang === 'ar');
    document.getElementById('lang-en').classList.toggle('active', lang === 'en');

    // Update all elements with data-lang attribute
    const elements = document.querySelectorAll('[data-lang]');
    elements.forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
}

// Smooth scrolling for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add scroll effect to header
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(20px)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.1)';
        header.style.backdropFilter = 'blur(10px)';
    }
});

// Add hover effect to cards
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-15px) rotateX(10deg) rotateY(5deg)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
    });
});

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    changeLanguage('ar');

    // Language switcher event listeners
    document.getElementById('lang-ar').addEventListener('click', () => changeLanguage('ar'));
    document.getElementById('lang-en').addEventListener('click', () => changeLanguage('en'));

    // Hamburger menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        });
    });

    // Add animation to elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card, section > .container > h2, section > .container > p, .testimonial').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(50px)';
        el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        observer.observe(el);
    });

    // Contact form submission
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const data = Object.fromEntries(formData);
        
        // Here you would typically send the data to a server
        // For now, we'll just show a success message
        alert('تم إرسال رسالتك بنجاح! شكراً لتواصلك معنا.');
        
        // Reset form
        this.reset();
        
        // Reset labels
        const labels = this.querySelectorAll('label');
        labels.forEach(label => {
            label.style.top = '15px';
            label.style.fontSize = '1rem';
            label.style.color = 'rgba(255, 255, 255, 0.7)';
        });
    });
});