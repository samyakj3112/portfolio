document.addEventListener('DOMContentLoaded', () => {
    // --- Custom Cursor ---
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = mouseX + 'px';
        cursor.style.top = mouseY + 'px';
    });

    const animateFollower = () => {
        const dx = mouseX - followerX;
        const dy = mouseY - followerY;
        followerX += dx * 0.15;
        followerY += dy * 0.15;
        follower.style.left = followerX + 'px';
        follower.style.top = followerY + 'px';
        requestAnimationFrame(animateFollower);
    };
    animateFollower();

    // Cursor hover effects
    const hoverables = document.querySelectorAll('a, button, .project-card, .skill-card, .cert-card, .timeline-content, .feature, .contact-item');
    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
            cursor.style.opacity = '0.6';
            follower.style.width = '100px';
            follower.style.height = '100px';
            follower.style.opacity = '0.2';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'translate(-50%, -50%) scale(1)';
            cursor.style.opacity = '1';
            follower.style.width = '60px';
            follower.style.height = '60px';
            follower.style.opacity = '0.5';
        });
    });

    // Hide cursor on touch devices
    if (window.matchMedia('(pointer: coarse)').matches) {
        cursor.style.display = 'none';
        follower.style.display = 'none';
    }

    // --- Navigation Scroll Effect ---
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu ---
    const hamburger = document.getElementById('nav-hamburger');
    const navLinks = document.getElementById('nav-links');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // --- Terminal Typing Effect ---
    const typedEl = document.querySelector('.typed-text');
    const outputEl = document.querySelector('.output-line');
    const lines = [
        { text: 'whoami', type: 'cmd' },
        { text: 'samyak jadhav — offensive security engineer', type: 'out' },
        { text: 'cat ./skills.txt', type: 'cmd' },
        { text: 'VAPT • Red Teaming • DFIR • Vulnerability Research', type: 'out' },
        { text: 'cat ./research.txt', type: 'cmd' },
        { text: 'CVSS 9.1 OpenCode RCE • MITRE CVE Submission', type: 'out' },
        { text: 'sudo ./contact.sh', type: 'cmd' },
    ];

    let lineIndex = 0;
    let charIndex = 0;
    let isTyping = true;

    function typeLine() {
        if (lineIndex >= lines.length) return;
        const line = lines[lineIndex];
        const el = line.type === 'cmd' ? typedEl : outputEl;

        if (charIndex < line.text.length) {
            el.textContent += line.text.charAt(charIndex);
            charIndex++;
            setTimeout(typeLine, Math.random() * 60 + 40);
        } else {
            if (line.type === 'cmd') {
                typedEl.textContent = '';
                outputEl.textContent = '';
                charIndex = 0;
                lineIndex++;
                setTimeout(typeLine, 700);
            } else {
                charIndex = 0;
                lineIndex++;
                setTimeout(typeLine, 1200);
            }
        }
    }

    setTimeout(typeLine, 800);

    // --- Stat Counters ---
    const statValues = document.querySelectorAll('.stat-value');
    const observerOpts = { threshold: 0.5 };
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = +el.getAttribute('data-target');
                let current = 0;
                const duration = 1200;
                const increment = target / (duration / 16);
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        el.textContent = target % 1 === 0 ? target : target.toFixed(1);
                        clearInterval(timer);
                    } else {
                        el.textContent = target % 1 === 0 ? Math.floor(current) : current.toFixed(1);
                    }
                }, 16);
                statsObserver.unobserve(el);
            }
        });
    }, observerOpts);
    statValues.forEach(el => statsObserver.observe(el));

    // --- Scroll Reveal ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    document.querySelectorAll('.reveal, .project-card, .skill-card, .research-card, .cert-card, .timeline-content, .feature, .about-card, .contact-item').forEach(el => {
        el.classList.add('reveal');
        revealObserver.observe(el);
    });

    // --- Skills Tabs ---
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const tabId = 'tab-' + btn.getAttribute('data-tab');
            tabPanels.forEach(p => {
                p.classList.remove('active');
                if (p.id === tabId) p.classList.add('active');
            });
        });
    });

    // --- Project Filter ---
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            projectCards.forEach(card => {
                if (filter === 'all' || card.getAttribute('data-category') === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => card.classList.remove('fade-out'), 100);
                } else {
                    card.classList.add('fade-out');
                    setTimeout(() => { card.style.display = 'none'; }, 300);
                }
            });
        });
    });

    // --- Contact Form ---
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = contactForm.querySelector('button[type="submit"]');
        const original = btn.textContent;
        btn.textContent = 'Sending…';
        btn.disabled = true;
        btn.style.opacity = '0.8';

        const formData = new FormData(contactForm);

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                btn.textContent = 'Message Sent!';
                btn.style.background = 'var(--success)';
                contactForm.reset();
                setTimeout(() => {
                    btn.textContent = original;
                    btn.disabled = false;
                    btn.style.opacity = '1';
                    btn.style.background = '';
                }, 2000);
            } else {
                throw new Error('Network response was not ok');
            }
        } catch (error) {
            btn.textContent = 'Failed to send';
            btn.style.background = 'var(--danger)';
            setTimeout(() => {
                btn.textContent = original;
                btn.disabled = false;
                btn.style.opacity = '1';
                btn.style.background = '';
            }, 2000);
        }
    });

    // --- Theme Toggle ---
    const themeBtn = document.getElementById('theme-toggle');
    const icon = themeBtn.querySelector('i');

    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    }

    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        icon.classList.toggle('fa-moon');
        icon.classList.toggle('fa-sun');
    });

    // --- Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinkList = document.querySelectorAll('.nav-link');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        navLinkList.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // --- Parallax Glow Movement ---
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        document.querySelectorAll('.hero-glow').forEach((glow, idx) => {
            const speed = (idx + 1) * 15;
            glow.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });
});
