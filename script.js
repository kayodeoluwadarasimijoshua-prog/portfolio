// FAQ Toggle
function toggleFaq(element) {
    const isActive = element.classList.contains('active');
    
    // Close all
    document.querySelectorAll('.faq-item').forEach(item => {
        item.classList.remove('active');
    });
    
    // Open clicked if wasn't active
    if (!isActive) {
        element.classList.add('active');
    }
}
// Mobile menu toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}

// Close mobile menu when clicking a link
if (mobileMenu) {
    mobileMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
        });
    });
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Contact form submission with Formspree
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = document.getElementById('submitBtn');
        const formStatus = document.getElementById('formStatus');
        
        // Change button state
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin ml-2"></i>';
        
        try {
            const response = await fetch('https://formspree.io/f/xzdbrlol', {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    'Accept': 'application/json'
                }
            });
            
            if (response.ok) {
                formStatus.textContent = '✅ Message sent successfully! I will get back to you soon.';
                formStatus.className = 'text-center mt-4 text-green-600 font-medium';
                formStatus.classList.remove('hidden');
                form.reset();
            } else {
                throw new Error('Form submission failed');
            }
        } catch (error) {
            formStatus.textContent = '❌ Oops! Something went wrong. Please try again or contact me directly via WhatsApp.';
            formStatus.className = 'text-center mt-4 text-red-600 font-medium';
            formStatus.classList.remove('hidden');
        }
        
        // Reset button state
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Message <i class="fas fa-paper-plane ml-2"></i>';
        
        // Hide status message after 5 seconds
        setTimeout(() => {
            formStatus.classList.add('hidden');
        }, 5000);
    });
}

// Currency Toggle
function setCurrency(currency) {
    const btnNGN = document.getElementById('btnNGN');
    const btnUSD = document.getElementById('btnUSD');
    const bg = document.getElementById('currencyBg');
    const prices = document.querySelectorAll('.price-display');
    
    if (currency === 'NGN') {
        bg.style.transform = 'translateX(0)';
        btnNGN.classList.add('text-white');
        btnNGN.classList.remove('text-gray-500');
        btnUSD.classList.add('text-gray-500');
        btnUSD.classList.remove('text-white');
        
        prices.forEach(price => {
            price.textContent = price.getAttribute('data-ngn');
        });
    } else {
        bg.style.transform = 'translateX(100%)';
        btnUSD.classList.add('text-white');
        btnUSD.classList.remove('text-gray-500');
        btnNGN.classList.add('text-gray-500');
        btnNGN.classList.remove('text-white');
        
        prices.forEach(price => {
            price.textContent = price.getAttribute('data-usd');
        });
    }
}

// Navbar scroll effect
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.classList.add('shadow-md');
    } else {
        navbar.classList.remove('shadow-md');
    }
    
    lastScroll = currentScroll;
});

// Calculator Functions
let currentValue = '0';
let previousValue = '';
let operator = null;
let shouldResetScreen = false;

function updateDisplay() {
    const display = document.getElementById('calcDisplay');
    if (display) {
        display.textContent = currentValue.length > 12 ? currentValue.slice(0, 12) : currentValue;
    }
}

function appendNumber(num) {
    if (shouldResetScreen) {
        currentValue = '';
        shouldResetScreen = false;
    }
    if (num === '.' && currentValue.includes('.')) return;
    if (currentValue === '0' && num !== '.') {
        currentValue = num;
    } else {
        currentValue += num;
    }
    updateDisplay();
}

function setOperator(op) {
    if (operator !== null) calculate();
    previousValue = currentValue;
    operator = op;
    shouldResetScreen = true;
}

function calculate() {
    if (operator === null || shouldResetScreen) return;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);
    let result;
    
    switch (operator) {
        case '+': result = prev + current; break;
        case '-': result = prev - current; break;
        case '*': result = prev * current; break;
        case '/': result = current === 0 ? 'Error' : prev / current; break;
        default: return;
    }
    
    currentValue = result.toString();
    if (currentValue.includes('.') && currentValue.split('.')[1].length > 8) {
        currentValue = parseFloat(currentValue).toFixed(8).toString();
    }
    operator = null;
    shouldResetScreen = true;
    updateDisplay();
}

function clearCalc() {
    currentValue = '0';
    previousValue = '';
    operator = null;
    shouldResetScreen = false;
    updateDisplay();
}

function toggleSign() {
    currentValue = (parseFloat(currentValue) * -1).toString();
    updateDisplay();
}

function percentage() {
    currentValue = (parseFloat(currentValue) / 100).toString();
    updateDisplay();
}

function openCalculator() {
    const modal = document.getElementById('calculatorModal');
    if (modal) {
        modal.style.display = 'flex';
        modal.classList.remove('hidden');
        modal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }
}

function closeCalculator() {
    const modal = document.getElementById('calculatorModal');
    if (modal) {
        modal.style.display = 'none';
        modal.classList.add('hidden');
        modal.classList.remove('flex');
        document.body.style.overflow = 'auto';
        clearCalc();
    }
}

// Close modal when clicking outside
const calculatorModal = document.getElementById('calculatorModal');
if (calculatorModal) {
    calculatorModal.addEventListener('click', (e) => {
        if (e.target.id === 'calculatorModal') closeCalculator();
    });
}

// Keyboard support for calculator
document.addEventListener('keydown', (e) => {
    const modal = document.getElementById('calculatorModal');
    if (!modal || !modal.classList.contains('flex')) return;
    
    if (e.key >= '0' && e.key <= '9' || e.key === '.') appendNumber(e.key);
    if (e.key === '+') setOperator('+');
    if (e.key === '-') setOperator('-');
    if (e.key === '*') setOperator('*');
    if (e.key === '/') setOperator('/');
    if (e.key === 'Enter' || e.key === '=') calculate();
    if (e.key === 'Escape') closeCalculator();
    if (e.key === 'Backspace') {
        currentValue = currentValue.slice(0, -1) || '0';
        updateDisplay();
    }
});