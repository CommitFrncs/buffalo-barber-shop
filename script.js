/* ============================================================
   Buffalo Barber Shop — Canyon, TX
   Scripts
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

    /* ===== Mobile Navigation Toggle ===== */
    const navToggle = document.getElementById('navToggle');
    const mainNav   = document.getElementById('mainNav');

    if (navToggle && mainNav) {
        navToggle.addEventListener('click', () => {
            const isOpen = mainNav.classList.toggle('is-open');
            navToggle.classList.toggle('is-active');
            navToggle.setAttribute('aria-expanded', isOpen);
        });

        // Close nav when a nav link is clicked (on mobile)
        mainNav.querySelectorAll('.nav__link').forEach(link => {
            link.addEventListener('click', () => {
                mainNav.classList.remove('is-open');
                navToggle.classList.remove('is-active');
                navToggle.setAttribute('aria-expanded', 'false');
            });
        });

        // Close nav when clicking outside
        document.addEventListener('click', (e) => {
            if (!mainNav.contains(e.target) && !navToggle.contains(e.target)) {
                mainNav.classList.remove('is-open');
                navToggle.classList.remove('is-active');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    /* ===== Header scroll effect ===== */
    const siteHeader = document.getElementById('siteHeader');

    if (siteHeader) {
        const checkScroll = () => {
            if (window.scrollY > 60) {
                siteHeader.style.boxShadow = '0 2px 12px rgba(44, 24, 16, 0.1)';
            } else {
                siteHeader.style.boxShadow = 'none';
            }
        };

        // Throttle scroll listener for performance
        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    checkScroll();
                    ticking = false;
                });
                ticking = true;
            }
        });

        checkScroll(); // initial check
    }

    /* ===== Contact Form ===== */
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        const nameInput    = document.getElementById('formName');
        const emailInput   = document.getElementById('formEmail');
        const messageInput = document.getElementById('formMessage');

        // Real-time validation styling on blur
        const validateField = (input) => {
            if (input.value.trim() === '' || (input.type === 'email' && !isValidEmail(input.value))) {
                input.classList.remove('is-success');
                input.classList.add('is-error');
                return false;
            } else {
                input.classList.remove('is-error');
                input.classList.add('is-success');
                return true;
            }
        };

        const clearValidation = (input) => {
            input.classList.remove('is-error', 'is-success');
        };

        const showError = (input, message) => {
            input.classList.add('is-error');
            input.classList.remove('is-success');
            // Remove any existing error message
            const existing = input.parentElement.querySelector('.form__error-msg');
            if (existing) existing.remove();
            const error = document.createElement('p');
            error.className = 'form__error-msg';
            error.textContent = message;
            input.parentElement.appendChild(error);
        };

        const clearError = (input) => {
            input.classList.remove('is-error');
            const existing = input.parentElement.querySelector('.form__error-msg');
            if (existing) existing.remove();
        };

        const isValidEmail = (email) => {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        };

        // Blur validation
        [nameInput, emailInput, messageInput].forEach(input => {
            if (!input) return;

            input.addEventListener('blur', () => {
                if (input.value.trim() === '') {
                    showError(input, 'This field is required.');
                } else if (input.type === 'email' && !isValidEmail(input.value)) {
                    showError(input, 'Please enter a valid email address.');
                } else {
                    clearError(input);
                    input.classList.add('is-success');
                }
            });

            input.addEventListener('input', () => {
                clearError(input);
                if (input.value.trim() !== '' && (input.type !== 'email' || isValidEmail(input.value))) {
                    input.classList.add('is-success');
                } else {
                    input.classList.remove('is-success');
                }
            });
        });

        // Submit handler
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;

            // Validate all fields
            [nameInput, emailInput, messageInput].forEach(input => {
                if (!input) return;
                clearError(input);

                if (input.value.trim() === '') {
                    showError(input, 'This field is required.');
                    isValid = false;
                } else if (input.type === 'email' && !isValidEmail(input.value)) {
                    showError(input, 'Please enter a valid email address.');
                    isValid = false;
                } else {
                    input.classList.add('is-success');
                }
            });

            if (!isValid) return;

            // Simulate sending — since this is a static landing page,
            // show a success message instead of actually posting.
            const submitBtn = contactForm.querySelector('.form__submit');
            const originalText = submitBtn.innerHTML;

            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fas fa-spinner fa-spin"></i>';

            setTimeout(() => {
                contactForm.innerHTML = `
                    <div class="form__success">
                        <i class="fas fa-check-circle" style="font-size:2.5rem;color:var(--color-success);margin-bottom:0.75rem;display:block;text-align:center;"></i>
                        <h3 style="font-family:var(--font-heading);font-size:1.25rem;color:var(--color-primary);margin-bottom:0.5rem;text-align:center;">Thanks for reaching out!</h3>
                        <p style="color:var(--color-text-light);text-align:center;font-size:0.95rem;">We'll get back to you soon. Or just stop by — walk-ins are always welcome.</p>
                    </div>
                `;
            }, 1200);
        });
    }

});
