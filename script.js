/* ==========================================================================
   HEXA INTERACTIVE ENGINE (VANILLA JAVASCRIPT)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    // Check if user prefers reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------------------------------------
       1. Custom Cursor Trail with Lerp Physics
       ---------------------------------------------------------------------- */
    const cursor = document.getElementById('customCursor');
    const cursorDot = document.getElementById('customCursorDot');
    
    if (cursor && cursorDot && !prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
        let mouseX = 0, mouseY = 0;   // Actual mouse coordinates
        let cursorX = 0, cursorY = 0; // Outer cursor lag coordinates
        let dotX = 0, dotY = 0;       // Dot lag coordinates
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        // Loop animation frame using linear interpolation
        const updateCursor = () => {
            // Lerp outer cursor (slower, creates drag)
            cursorX += (mouseX - cursorX) * 0.12;
            cursorY += (mouseY - cursorY) * 0.12;
            
            // Lerp inner dot (faster, responsive)
            dotX += (mouseX - dotX) * 0.35;
            dotY += (mouseY - dotY) * 0.35;
            
            cursor.style.transform = `translate3d(${cursorX}px, ${cursorY}px, 0)`;
            cursorDot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0)`;
            
            requestAnimationFrame(updateCursor);
        };
        
        requestAnimationFrame(updateCursor);

        // Add hover classes for clickable/interactive items
        const hoverables = document.querySelectorAll('a, button, .filter-btn, .service-panel, input, textarea, .logo-symbol');
        hoverables.forEach(item => {
            item.addEventListener('mouseenter', () => {
                cursor.classList.add('hovered');
            });
            item.addEventListener('mouseleave', () => {
                cursor.classList.remove('hovered');
            });
        });
    }

    /* ----------------------------------------------------------------------
       2. Hero Typography Typewriter Effect
       ---------------------------------------------------------------------- */
    const typedWordElement = document.getElementById('typedWord');
    const words = ["ENGINEERED", "MINIMALIST", "ACCELERATED", "BESPOKE"];
    
    if (typedWordElement) {
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingDelay = 120;
        let deletingDelay = 60;
        let newWordDelay = 2000; // Pause at full word

        const type = () => {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                // Remove letter
                typedWordElement.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingDelay = deletingDelay;
            } else {
                // Add letter
                typedWordElement.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingDelay = 120;
            }

            // Word finished typing
            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typingDelay = newWordDelay; // pause at end of word
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length; // move to next word
                typingDelay = 500; // pause before typing next word
            }

            setTimeout(type, typingDelay);
        };

        // Start typewriter
        setTimeout(type, 1000);
    }

    /* ----------------------------------------------------------------------
       3. Mobile Navigation Menu Toggle
       ---------------------------------------------------------------------- */
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            
            // Toggle hamburger icon animation
            const bars = menuToggle.querySelectorAll('.toggle-bar');
            if (mobileMenu.classList.contains('active')) {
                bars[0].style.transform = 'translateY(7px) rotate(45deg)';
                bars[1].style.transform = 'translateY(-7px) rotate(-45deg)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.transform = 'none';
            }
        });

        // Close menu on navigation link click
        const mobileLinks = mobileMenu.querySelectorAll('.mobile-link');
        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                
                const bars = menuToggle.querySelectorAll('.toggle-bar');
                bars[0].style.transform = 'none';
                bars[1].style.transform = 'none';
            });
        });
    }

    /* ----------------------------------------------------------------------
       4. Services panel mobile toggle (fallback for touch interfaces)
       ---------------------------------------------------------------------- */
    const servicePanels = document.querySelectorAll('.service-panel');
    servicePanels.forEach(panel => {
        panel.addEventListener('click', function(e) {
            // Check if touch device or mobile widths
            if (window.innerWidth <= 900) {
                const isOpen = this.style.gridTemplateRows === 'auto 1fr';
                
                // Close all panels
                servicePanels.forEach(p => {
                    p.style.gridTemplateRows = 'auto 0fr';
                    p.style.padding = '2.5rem 0';
                    const icon = p.querySelector('.panel-icon');
                    if (icon) icon.style.transform = 'none';
                });
                
                // Open clicked panel if it wasn't open
                if (!isOpen) {
                    this.style.gridTemplateRows = 'auto 1fr';
                    this.style.padding = '3.5rem 0';
                    const icon = this.querySelector('.panel-icon');
                    if (icon) icon.style.transform = 'rotate(45deg)';
                }
            }
        });
    });

    /* ----------------------------------------------------------------------
       5. Interactive Portfolio Filter (With staggered animation)
       ---------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workCards = document.querySelectorAll('.work-card');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from other buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            const filterValue = this.getAttribute('data-filter');
            
            // Fade out cards first
            workCards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.96) translateY(15px)';
            });
            
            // Wait for fadeout, then hide/show cards and fade in
            setTimeout(() => {
                let delayCount = 0;
                workCards.forEach(card => {
                    const category = card.getAttribute('data-category');
                    
                    if (filterValue === 'all' || category === filterValue) {
                        card.classList.remove('hidden');
                        
                        // Stagger fade-in
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'scale(1) translateY(0)';
                        }, delayCount * 80);
                        delayCount++;
                    } else {
                        card.classList.add('hidden');
                    }
                });
            }, 350);
        });
    });

    /* ----------------------------------------------------------------------
       6. Scroll Reveal Observer & Counter Animators
       ---------------------------------------------------------------------- */
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const countUpElements = document.querySelectorAll('.count-up');
    let hasCounted = false;

    // Counter animation utility
    const animateCounters = () => {
        if (hasCounted) return;
        hasCounted = true;
        
        countUpElements.forEach(element => {
            const target = parseFloat(element.getAttribute('data-target'));
            const isFloat = target % 1 !== 0;
            const duration = 2000; // 2 seconds duration
            const startTime = performance.now();

            const updateCount = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Ease out quad formula
                const easeProgress = progress * (2 - progress);
                
                let currentValue = easeProgress * target;
                
                if (isFloat) {
                    element.textContent = currentValue.toFixed(1);
                } else {
                    element.textContent = Math.floor(currentValue);
                }

                if (progress < 1) {
                    requestAnimationFrame(updateCount);
                } else {
                    element.textContent = isFloat ? target.toFixed(1) : target;
                }
            };

            requestAnimationFrame(updateCount);
        });
    };

    if ('IntersectionObserver' in window) {
        // Observer for reveal entrance anims
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    
                    // Trigger counter count-ups when about section is revealed
                    if (entry.target.id === 'about' || entry.target.querySelector('.count-up')) {
                        animateCounters();
                    }
                    // Stop observing after reveal
                    revealObserver.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15 // trigger when 15% visible
        });

        revealElements.forEach(el => revealObserver.observe(el));
    } else {
        // Fallback for older browsers
        revealElements.forEach(el => el.classList.add('revealed'));
        animateCounters();
    }

    /* ----------------------------------------------------------------------
       7. Interactive Contact Form Real-time Validation
       ---------------------------------------------------------------------- */
    const contactForm = document.getElementById('contactForm');
    const formStatus = document.getElementById('formStatus');
    
    if (contactForm) {
        const fields = [
            { id: 'formName', errorId: 'nameError', check: (val) => val.trim().length > 0 },
            { id: 'formEmail', errorId: 'emailError', check: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) },
            { id: 'formMessage', errorId: 'messageError', check: (val) => val.trim().length >= 10 }
        ];

        // Attach blur event for instant input check
        fields.forEach(field => {
            const inputEl = document.getElementById(field.id);
            if (inputEl) {
                inputEl.addEventListener('blur', () => {
                    const group = inputEl.closest('.form-group');
                    if (field.check(inputEl.value)) {
                        group.classList.remove('invalid');
                    } else {
                        group.classList.add('invalid');
                    }
                });
                
                // Clear errors on input
                inputEl.addEventListener('input', () => {
                    inputEl.closest('.form-group').classList.remove('invalid');
                });
            }
        });

        // Form Submit Handler
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            let isFormValid = true;
            
            fields.forEach(field => {
                const inputEl = document.getElementById(field.id);
                const group = inputEl.closest('.form-group');
                
                if (!field.check(inputEl.value)) {
                    group.classList.add('invalid');
                    isFormValid = false;
                } else {
                    group.classList.remove('invalid');
                }
            });

            // Trigger shake error animation if form is invalid
            if (!isFormValid) {
                contactForm.classList.add('shake-error');
                setTimeout(() => {
                    contactForm.classList.remove('shake-error');
                }, 450);
                
                formStatus.className = 'form-status-msg error';
                formStatus.textContent = 'กรุณากรอกข้อมูลในช่องสีแดงให้ครบถ้วนและถูกต้อง';
                return;
            }

            // Mock successful submission (Clean premium feel)
            const submitBtn = contactForm.querySelector('.btn-submit');
            const submitText = submitBtn.querySelector('.btn-submit-text');
            const submitIcon = submitBtn.querySelector('.btn-submit-icon');
            
            submitBtn.style.pointerEvents = 'none';
            submitBtn.style.opacity = '0.7';
            submitText.textContent = 'กำลังส่งข้อมูล...';
            submitIcon.style.display = 'none';
            
            setTimeout(() => {
                // Success feedback
                formStatus.className = 'form-status-msg success';
                formStatus.textContent = 'ส่งข้อความสำเร็จ! ทีมงานสถาปนิกซอฟต์แวร์ของเราจะติดต่อคุณกลับโดยเร็วที่สุด';
                
                submitText.textContent = 'ส่งสำเร็จแล้ว';
                submitBtn.style.backgroundColor = '#28a745';
                submitBtn.style.color = '#ffffff';
                
                // Clear fields
                fields.forEach(field => {
                    const inputEl = document.getElementById(field.id);
                    inputEl.value = '';
                });
            }, 1500);
        });
    }

    /* ----------------------------------------------------------------------
       8. Dark/Light Theme Toggle Control
       ---------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('themeToggle');
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            let newTheme = 'light';
            
            if (currentTheme === 'light') {
                newTheme = 'dark';
            }
            
            // Set attribute to trigger CSS theme overrides
            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
        });
    }
});
