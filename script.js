// Modal Functions
function openLoginModal() {
    document.getElementById("loginModal").style.display = "block";
}

function closeLoginModal() {
    document.getElementById("loginModal").style.display = "none";
}

function openSignupModal() {
    document.getElementById("signupModal").style.display = "block";
}

function closeSignupModal() {
    document.getElementById("signupModal").style.display = "none";
}

function switchToSignup() {
    closeLoginModal();
    openSignupModal();
}

function switchToLogin() {
    closeSignupModal();
    openLoginModal();
}

// Close modal when clicking outside
window.onclick = function(event) {
    let loginModal = document.getElementById("loginModal");
    let signupModal = document.getElementById("signupModal");
    
    if (event.target == loginModal) {
        loginModal.style.display = "none";
    }
    if (event.target == signupModal) {
        signupModal.style.display = "none";
    }
}

// Form Functions
function handleLogin(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    
    // Save to localStorage
    localStorage.setItem('userEmail', email);
    localStorage.setItem('isLoggedIn', 'true');
    
    alert('✅ تم تسجيل الدخول بنجاح!\n' + email);
    closeLoginModal();
    updateNavbar();
    
    // Clear form
    event.target.reset();
}

function handleSignup(event) {
    event.preventDefault();
    const name = event.target.querySelector('input[type="text"]').value;
    const email = event.target.querySelectorAll('input[type="email"]')[0].value;
    const password = event.target.querySelectorAll('input[type="password"]')[0].value;
    const confirmPassword = event.target.querySelectorAll('input[type="password"]')[1].value;
    
    if (password !== confirmPassword) {
        alert('❌ كلمات المرور غير متطابقة!');
        return;
    }
    
    // Save to localStorage
    localStorage.setItem('userName', name);
    localStorage.setItem('userEmail', email);
    localStorage.setItem('isLoggedIn', 'true');
    
    alert('🎉 تم إنشاء الحساب بنجاح!\n' + name);
    closeSignupModal();
    updateNavbar();
    
    // Clear form
    event.target.reset();
}

function submitForm(event) {
    event.preventDefault();
    
    const inputs = event.target.querySelectorAll('input, textarea');
    const formData = {
        name: inputs[0].value,
        email: inputs[1].value,
        subject: inputs[2].value,
        message: inputs[3].value
    };
    
    // Validate form
    if (!formData.name || !formData.email || !formData.subject || !formData.message) {
        alert('❌ يرجى ملء جميع الحقول');
        return;
    }
    
    // Save to localStorage
    const messages = JSON.parse(localStorage.getItem('messages')) || [];
    messages.push({
        ...formData,
        timestamp: new Date().toLocaleString('ar-IQ')
    });
    localStorage.setItem('messages', JSON.stringify(messages));
    
    alert(`✅ تم إرسال رسالتك بنجاح!\n\nسيتم الرد عليك على البريد: ${formData.email}`);
    event.target.reset();
}

function updateNavbar() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const loginBtn = document.querySelector('.login-btn');
    const userName = localStorage.getItem('userName');
    
    if (isLoggedIn && userName) {
        loginBtn.innerHTML = `👤 ${userName} (تسجيل خروج)`;
        loginBtn.onclick = logout;
    } else {
        loginBtn.innerHTML = 'دخول';
        loginBtn.onclick = openLoginModal;
    }
}

function logout() {
    localStorage.removeItem('userEmail');
    localStorage.removeItem('userName');
    localStorage.removeItem('isLoggedIn');
    alert('👋 تم تسجيل الخروج بنجاح');
    updateNavbar();
}

// Scroll to products
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// Show product details
function showProductDetails(productName) {
    const products = {
        'Espresso Premium': {
            name: 'Espresso Premium',
            price: '45,000 د.ع',
            description: 'قهوة الإسبريسو الفاخرة من أفضل الحبوب المختارة. تتميز بنكهة عميقة وغنية مع كرما ذهبية رائعة.'
        },
        'Cappuccino Deluxe': {
            name: 'Cappuccino Deluxe',
            price: '50,000 د.ع',
            description: 'كابتشينو فاخر مع رغوة حريرية وطعم غني. مزيج مثالي من الإسبريسو والحليب الساخن.'
        },
        'Caramel Macchiato': {
            name: 'Caramel Macchiato',
            price: '55,000 د.ع',
            description: 'مشروب الكراميل والإسبريسو مع لمسة حلوة متوازنة. تجربة حلوة ولذيذة.'
        },
        'Mocha Bliss': {
            name: 'Mocha Bliss',
            price: '52,000 د.ع',
            description: 'موكا فاخرة تجمع بين القهوة والشوكولاتة الراقية. مزيج مثالي للعشاق.'
        },
        'Signature Blend': {
            name: 'Signature Blend',
            price: '60,000 د.ع',
            description: 'خلطة حصرية من Barista Sheith مع نكهات فريدة. متوفرة فقط عند طلبك.'
        },
        'Training Course': {
            name: 'دورة تدريب كاملة',
            price: '500,000 د.ع',
            description: 'دورة احترافية شاملة لتعلم فن تحضير المشروبات. تتضمن 20 ساعة تدريب مكثفة مع شهادة معترفة.'
        }
    };
    
    const product = products[productName];
    if (product) {
        alert(`☕ ${product.name}\n\n💰 السعر: ${product.price}\n\n📝 الوصف:\n${product.description}\n\n✅ سيتم توجيهك للطلب...`);
    }
}

// Smooth scroll for navigation links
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

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    updateNavbar();
    
    // Add hover effects to product cards
    const productCards = document.querySelectorAll('.product-card');
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 15px 40px rgba(255, 215, 0, 0.4)';
        });
        card.addEventListener('mouseleave', function() {
            this.style.boxShadow = 'none';
        });
    });
    
    // Add fade in animation to cards
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.about-card, .product-card').forEach(card => {
        observer.observe(card);
    });
});

// Add keyboard shortcut to open login (Ctrl+L)
document.addEventListener('keydown', function(e) {
    if (e.ctrlKey && e.key === 'l') {
        e.preventDefault();
        const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
        if (!isLoggedIn) {
            openLoginModal();
        }
    }
});
