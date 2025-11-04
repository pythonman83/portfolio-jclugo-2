// =========================================================
        // TRADUCTIONS
        // =========================================================
        const translationsEN = {
            'loading': 'LOADING PORTFOLIO',
            'nav-home': 'Home',
            'nav-about': 'About',
            'nav-projects': 'Projects',
            'nav-skills': 'Skills',
            'nav-contact': 'Contact',
            'hero-title': 'GAME DESIGNER',
            'hero-subtitle': 'UI/UX • DESIGNER • CREATIVE',
            'hero-description': 'Creating immersive gaming experiences and innovative user interfaces. Specialized in designing futuristic and interactive gaming universes.',
            'btn-projects': 'VIEW PROJECTS',
            'btn-contact': 'CONTACT',
            'section-about': 'ABOUT',
            'about-title': 'UI/UX DESIGNER SPECIALIZED IN VIDEO GAMES',
            'about-p1': 'Passionate about the video game universe, I create intuitive user interfaces and memorable gaming experiences. My expertise covers game design, interface prototyping and creating immersive visual universes.',
            'about-p2': 'My passion for game design and user experience drives me to constantly explore new technologies and trends to create innovative interfaces that push the boundaries of interactivity.',
            'section-projects': 'PROJECTS',
            'featured-title': '🎮 FEATURED GAME: PLASMA WARRIORS',
            'featured-description': 'Click on the image to download my latest interactive game project',
            'project1-title': 'CYBER QUEST',
            'project1-desc': 'Futuristic action RPG with an innovative combat system and cyberpunk graphics.',
            'project2-title': 'NEON RACER',
            'project2-desc': 'Arcade racing game with neon visual effects and dynamic user interface.',
            'project3-title': 'SPACE STRATEGY',
            'project3-desc': 'Space strategy game with resource management and optimized complex interface.',
            'project4-title': 'PIXEL LEGENDS',
            'project4-desc': 'Retro-futuristic RPG blending pixel art and modern effects with turn-based combat.',
            'project5-title': 'GALAXY DEFENSE',
            'project5-desc': 'Space tower defense with innovative mechanics and intuitive user interface.',
            'project6-title': 'WARRIOR ARENA',
            'project6-desc': 'Competitive multiplayer combat game with ranking and character customization.',
            'section-skills': 'SKILLS',
            'skill1': 'UI/UX DESIGN',
            'skill2': 'GAME DESIGN',
            'skill3': 'FIGMA / ADOBE XD',
            'skill4': 'UNITY / UNREAL',
            'skill5': 'PROTOTYPING',
            'skill6': 'WIREFRAMING',
            'skill7': '3D MODELING',
            'skill8': 'ANIMATION',
            'section-contact': 'CONTACT',
            'form-name': 'NAME',
            'form-email': 'EMAIL',
            'form-message': 'MESSAGE',
            'form-submit': 'SEND',
            'placeholder-name': 'Enter your full name here...',
            'placeholder-email': 'Enter your email address here...',
            'placeholder-message': 'Enter your message here...'
        };

        let currentLang = 'fr';

        function translatePage(lang) {
            if (lang === 'en') {
                document.querySelectorAll('[data-translate]').forEach(element => {
                    const key = element.getAttribute('data-translate');
                    if (translationsEN[key]) {
                        element.textContent = translationsEN[key];
                    }
                });
                
                document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
                    const key = element.getAttribute('data-translate-placeholder');
                    if (translationsEN[key]) {
                        element.placeholder = translationsEN[key];
                    }
                });
                
                document.getElementById('langIcon').textContent = 'FR';
                document.documentElement.setAttribute('lang', 'en');
            } else {
                location.reload();
            }
        }

        document.getElementById('langToggle').addEventListener('click', function() {
            currentLang = currentLang === 'fr' ? 'en' : 'fr';
            translatePage(currentLang);
        });

        // =========================================================
        // PDF GENERATION - WINDOW.PRINT NATIVE PREMIUM
        // =========================================================
        document.getElementById('pdfBtn').addEventListener('click', function() {
            const btn = this;
            
            // Changer le texte du bouton
            const originalText = btn.textContent;
            btn.textContent = currentLang === 'en' ? 'PREPARING...' : 'PRÉPARATION...';
            btn.classList.add('generating');
            
            console.log('🖨️ Préparation de l\'impression...');
            
            // Petit délai pour que l'interface se mette à jour
            setTimeout(function() {
                // Ouvrir la boîte de dialogue d'impression native
                window.print();
                
                // Restaurer le bouton après l'impression
                setTimeout(function() {
                    btn.classList.remove('generating');
                    btn.textContent = originalText;
                    console.log('✅ Impression préparée');
                }, 500);
            }, 300);
        });

        // =========================================================
        // LOADING SCREEN
        // =========================================================
        window.addEventListener('load', function() {
            setTimeout(function() {
                document.getElementById('loadingScreen').classList.add('hidden');
            }, 2000);
        });

        let dots = 0;
        setInterval(function() {
            dots = (dots + 1) % 4;
            const dotsEl = document.getElementById('loadingDots');
            if(dotsEl) dotsEl.textContent = '.'.repeat(dots);
        }, 500);

        // =========================================================
        // MATRIX RAIN
        // =========================================================
        function createMatrixRain() {
            const matrixBg = document.getElementById('matrixBg');
            const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
            
            for (let i = 0; i < 35; i++) {
                const column = document.createElement('div');
                column.className = 'matrix-column';
                column.style.left = Math.random() * 100 + '%';
                column.style.animationDuration = (Math.random() * 10 + 12) + 's';
                column.style.animationDelay = Math.random() * 5 + 's';
                
                let text = '';
                for (let j = 0; j < 25; j++) {
                    text += chars[Math.floor(Math.random() * chars.length)] + '<br>';
                }
                column.innerHTML = text;
                matrixBg.appendChild(column);
            }
        }
        createMatrixRain();

        // =========================================================
        // ENERGY PARTICLES
        // =========================================================
        function createEnergyParticles() {
            const container = document.getElementById('particleContainer');
            for (let i = 0; i < 60; i++) {
                const particle = document.createElement('div');
                particle.className = 'energy-particle';
                particle.style.left = Math.random() * 100 + '%';
                particle.style.bottom = '-10px';
                particle.style.animationDuration = (Math.random() * 6 + 6) + 's';
                particle.style.animationDelay = Math.random() * 6 + 's';
                container.appendChild(particle);
            }
        }
        createEnergyParticles();

        // =========================================================
        // THEME TOGGLE
        // =========================================================
        const themeToggle = document.getElementById('themeToggle');
        const sunIcon = document.getElementById('sunIcon');
        const moonIcon = document.getElementById('moonIcon');
        const html = document.documentElement;

        const currentTheme = localStorage.getItem('theme') || 'dark';
        html.setAttribute('data-theme', currentTheme);
        updateThemeIcon(currentTheme);

        themeToggle.addEventListener('click', function() {
            const currentTheme = html.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            html.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            updateThemeIcon(newTheme);
        });

        function updateThemeIcon(theme) {
            if (theme === 'dark') {
                sunIcon.style.display = 'none';
                moonIcon.style.display = 'block';
            } else {
                sunIcon.style.display = 'block';
                moonIcon.style.display = 'none';
            }
        }

        // =========================================================
        // NAVBAR SCROLL EFFECT
        // =========================================================
        const navbar = document.querySelector('.navbar');
        window.addEventListener('scroll', function() {
            if (window.scrollY > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });

        // =========================================================
        // ACTIVE NAV LINK
        // =========================================================
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        window.addEventListener('scroll', function() {
            let current = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.scrollY >= (sectionTop - 150)) {
                    current = section.getAttribute('id');
                }
            });

            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });

        // =========================================================
        // SMOOTH SCROLL
        // =========================================================
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 100;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // =========================================================
        // SCROLL ANIMATIONS
        // =========================================================
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -80px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    const skillCard = entry.target.querySelector('.skill-card');
                    if (skillCard) {
                        const progressBar = skillCard.querySelector('.skill-progress');
                        if (progressBar && !progressBar.classList.contains('animated')) {
                            const progress = progressBar.getAttribute('data-progress');
                            progressBar.classList.add('animated');
                            progressBar.textContent = progress + '%';
                            setTimeout(function() {
                                progressBar.style.width = progress + '%';
                            }, 400);
                        }
                    }
                }
            });
        }, observerOptions);

        document.querySelectorAll('.fade-in').forEach(element => {
            observer.observe(element);
        });

        // =========================================================
        // SCROLL TO TOP
        // =========================================================
        const scrollTopBtn = document.getElementById('scrollTop');

        window.addEventListener('scroll', function() {
            if (window.scrollY > 400) {
                scrollTopBtn.classList.add('active');
            } else {
                scrollTopBtn.classList.remove('active');
            }
        });

        scrollTopBtn.addEventListener('click', function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // =========================================================
        // MUSIC CONTROL
        // =========================================================
        const backgroundMusic = document.getElementById('backgroundMusic');
        const musicToggle = document.getElementById('musicToggle');
        const volumeSlider = document.getElementById('volumeSlider');
        const volumeValue = document.getElementById('volumeValue');
        let isMusicPlaying = false;

        backgroundMusic.volume = 0.5;

        musicToggle.addEventListener('click', function() {
            if (isMusicPlaying) {
                backgroundMusic.pause();
                musicToggle.textContent = '▶️';
                musicToggle.setAttribute('aria-label', 'Lecture musique');
                musicToggle.setAttribute('title', 'Lecture musique');
            } else {
                backgroundMusic.play().catch(function(error) {
                    console.log('Erreur de lecture audio:', error);
                });
                musicToggle.textContent = '⏸️';
                musicToggle.setAttribute('aria-label', 'Pause musique');
                musicToggle.setAttribute('title', 'Pause musique');
            }
            isMusicPlaying = !isMusicPlaying;
        });

        volumeSlider.addEventListener('input', function() {
            const volume = this.value / 100;
            backgroundMusic.volume = volume;
            volumeValue.textContent = this.value + '%';
        });

        // =========================================================
        // ANIMATIONS TOGGLE
        // =========================================================
        const animationsToggle = document.getElementById('animationsToggle');
        let animationsPaused = false;

        animationsToggle.addEventListener('click', function() {
            animationsPaused = !animationsPaused;
            
            if (animationsPaused) {
                document.body.classList.add('animations-paused');
                animationsToggle.textContent = '▶️';
                animationsToggle.setAttribute('aria-label', 'Reprendre les animations');
                animationsToggle.setAttribute('title', 'Reprendre les animations');
            } else {
                document.body.classList.remove('animations-paused');
                animationsToggle.textContent = '⏸️';
                animationsToggle.setAttribute('aria-label', 'Pause animations');
                animationsToggle.setAttribute('title', 'Pause animations');
            }
        });

        // =========================================================
        // FORM SUBMISSION
        // =========================================================
        const contactForm = document.getElementById('contactForm');
        const formMessage = document.getElementById('formMessage');
        const submitBtn = document.getElementById('submitBtn');

        contactForm.addEventListener('submit', async function(e) {
            e.preventDefault();
            
            submitBtn.disabled = true;
            const originalText = submitBtn.textContent;
            submitBtn.textContent = currentLang === 'en' ? 'SENDING...' : 'ENVOI EN COURS...';
            formMessage.style.display = 'none';
            
            const formData = new FormData(contactForm);
            
            try {
                const response = await fetch(contactForm.action, {
                    method: 'POST',
                    body: formData,
                    headers: {
                        'Accept': 'application/json'
                    }
                });
                
                if (response.ok) {
                    formMessage.textContent = currentLang === 'en' ? '✓ MESSAGE SENT SUCCESSFULLY!' : '✓ MESSAGE ENVOYÉ AVEC SUCCÈS !';
                    formMessage.style.display = 'block';
                    formMessage.style.background = 'rgba(0, 255, 128, 0.2)';
                    formMessage.style.border = '2px solid var(--neon-green)';
                    formMessage.style.color = 'var(--neon-green)';
                    contactForm.reset();
                } else {
                    throw new Error('Erreur réseau');
                }
            } catch (error) {
                formMessage.textContent = currentLang === 'en' ? '✗ ERROR: Please try again' : '✗ ERREUR : Veuillez réessayer';
                formMessage.style.display = 'block';
                formMessage.style.background = 'rgba(255, 0, 0, 0.2)';
                formMessage.style.border = '2px solid #ff0000';
                formMessage.style.color = '#ff0000';
            } finally {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;
                
                setTimeout(function() {
                    formMessage.style.display = 'none';
                }, 5000);
            }
        });

        // =========================================================
        // FOOTER YEAR
        // =========================================================
        document.getElementById('currentYear').textContent = new Date().getFullYear();

        // =========================================================
        // ACCESSIBILITY - REDUCED MOTION
        // =========================================================
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        if (prefersReducedMotion.matches) {
            document.body.classList.add('animations-paused');
        }

        // =========================================================
        // KEYBOARD NAVIGATION
        // =========================================================
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                const activeElement = document.activeElement;
                if (activeElement) {
                    activeElement.blur();
                }
            }
        });