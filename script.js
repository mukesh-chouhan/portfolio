/* ==========================================================================
   Mukesh Chouhan Portfolio - Cinematic 3D Page Turn & Navigation Engine
   ========================================================================== */

// Global Mobile Menu Toggle Handler
window.toggleMobileMenu = function() {
    const navMenu = document.getElementById('nav-menu');
    const mobileToggle = document.getElementById('mobile-toggle');
    if (!navMenu) return;

    navMenu.classList.toggle('active');

    if (mobileToggle) {
        const icon = mobileToggle.querySelector('i');
        if (icon) {
            if (navMenu.classList.contains('active')) {
                icon.className = 'fa-solid fa-xmark';
            } else {
                icon.className = 'fa-solid fa-bars';
            }
        }
    }
};

// 1. Certificate Data Dictionary for ALL 8 Verified Certifications
window.certData = {
    "aws": {
        title: "AWS Cloud Practitioner Essentials",
        issuer: "Amazon Web Services (AWS Training & Certification)",
        date: "Completed July 09, 2026",
        imgUrl: "certs/aws_cert.png",
        pdfUrl: "certs/aws_cert.pdf",
        verifyUrl: "https://www.linkedin.com/in/mukesh-chouhan-a65b12255/",
        iconClass: "fa-brands fa-aws",
        iconWrapClass: "cloud",
        skills: ["AWS Cloud Architecture", "Security & Compliance", "Cloud Practitioner Essentials", "IAM Security", "S3 & EC2 Infrastructure"],
        summary: "Official AWS Completion Certificate awarded to Mukesh Chouhan by Michelle Vaz (Director, AWS Training & Certification). Validates core AWS cloud computing principles, security, pricing, and architecture."
    },
    "infosys-cyber": {
        title: "Cyber Security and Applied Ethical Hacking",
        issuer: "Infosys Springboard",
        date: "May 23, 2025 (Issued May 24, 2025)",
        imgUrl: "certs/infosys_cyber_cert.png",
        pdfUrl: "certs/infosys_cyber_cert.pdf",
        verifyUrl: "https://verify.onwingspan.com",
        iconClass: "fa-solid fa-user-ninja",
        iconWrapClass: "hacking",
        skills: ["Cyber Security", "Applied Ethical Hacking", "System Security", "Network Defense", "Penetration Testing"],
        summary: "Official Course Completion Certificate awarded to Mukesh Chouhan by Infosys Springboard for successfully mastering Cyber Security and Applied Ethical Hacking concepts."
    },
    "infosys-ethical": {
        title: "Complete Ethical Hacking Course with Case Studies",
        issuer: "Infosys Springboard",
        date: "May 23, 2025 (Issued May 24, 2025)",
        imgUrl: "certs/infosys_ethical_cert.png",
        pdfUrl: "certs/infosys_ethical_cert.pdf",
        verifyUrl: "https://verify.onwingspan.com",
        iconClass: "fa-solid fa-shield-cat",
        iconWrapClass: "hacking",
        skills: ["Ethical Hacking Case Studies", "OWASP Top 10 Defenses", "Malware Threat Analysis", "Network Packet Sniffing", "System Exploitation"],
        summary: "Official Course Completion Certificate awarded to Mukesh Chouhan by Infosys Springboard for completing the hands-on Ethical Hacking curriculum with practical case studies."
    },
    "infosys-mastering": {
        title: "Mastering Ethical Hacking",
        issuer: "Infosys Springboard",
        date: "May 23, 2025 (Issued May 24, 2025)",
        imgUrl: "certs/infosys_mastering_ethical_cert.png",
        pdfUrl: "certs/infosys_mastering_ethical_cert.pdf",
        verifyUrl: "https://verify.onwingspan.com",
        iconClass: "fa-solid fa-laptop-code",
        iconWrapClass: "hacking",
        skills: ["Advanced Penetration Testing", "Vulnerability Exploitation", "Network Security Audit", "Ethical Hacking Methodologies", "System Hardening"],
        summary: "Official Course Completion Certificate awarded to Mukesh Chouhan by Infosys Springboard for mastering advanced ethical hacking techniques, attack vectors, and vulnerability assessment."
    },
    "infosys-tactics": {
        title: "Cyber Security and Hacker Tactics Awareness Training",
        issuer: "Infosys Springboard",
        date: "May 23, 2025 (Issued May 24, 2025)",
        imgUrl: "certs/infosys_hacker_tactics_cert.png",
        pdfUrl: "certs/infosys_hacker_tactics_cert.pdf",
        verifyUrl: "https://verify.onwingspan.com",
        iconClass: "fa-solid fa-user-secret",
        iconWrapClass: "hacking",
        skills: ["Hacker Tactics Awareness", "Threat Vector Defense", "Social Engineering Defense", "Phishing Prevention", "Security Awareness"],
        summary: "Official Course Completion Certificate awarded to Mukesh Chouhan by Infosys Springboard for successfully completing Cyber Security and Hacker Tactics Awareness Training."
    },
    "oracle": {
        title: "Agentic AI Certified Foundations Associate",
        issuer: "Oracle University",
        date: "July 22, 2026 (Valid thru July 22, 2028)",
        imgUrl: "certs/oracle_cert.png",
        pdfUrl: "certs/oracle_cert.pdf",
        verifyUrl: "https://www.linkedin.com/in/mukesh-chouhan-a65b12255/",
        iconClass: "fa-solid fa-robot",
        iconWrapClass: "ai",
        skills: ["Agentic AI Workflows", "Generative AI Foundations", "Large Language Models (LLMs)", "Oracle Cloud Infrastructure (OCI)", "Autonomous Agents"],
        summary: "Official eCertificate awarded to Mukesh Chouhan by Oracle Corporation (Gary N. Miller, EVP CSS). Validates foundational understanding of Autonomous AI Agents, LLM orchestration, and Oracle Cloud Infrastructure."
    },
    "hackviser": {
        title: "Certified Cybersecurity Foundations (CORE)",
        issuer: "Hackviser",
        date: "July 10, 2026 (Cert ID: HV-CORE-L0WZGEM2)",
        imgUrl: "certs/hackviser_cert.png",
        pdfUrl: "certs/hackviser_cert.pdf",
        verifyUrl: "https://hackviser.com/verify?id=HV-CORE-L0WZGEM2",
        iconClass: "fa-solid fa-shield-virus",
        iconWrapClass: "security",
        skills: ["Penetration Testing", "Vulnerability Assessment", "Network Defense", "Linux Exploitation", "Ethical Hacking Methodologies"],
        summary: "Official Certification awarded to Mukesh Chouhan by Sadican Ustun (CEO, Hackviser). Demonstrates practical competence in cybersecurity training modules, penetration testing, and security exercises."
    },
    "tata": {
        title: "Cybersecurity Analyst Job Simulation",
        issuer: "TATA Group & Forage",
        date: "July 24, 2026 (Verification Code: 6a633b30d96effc9015aa209)",
        imgUrl: "certs/tata_cert.png",
        pdfUrl: "certs/tata_cert.pdf",
        verifyUrl: "https://www.theforage.com",
        iconClass: "fa-solid fa-user-gear",
        iconWrapClass: "analyst",
        skills: ["Identity & Access Management (IAM)", "IAM Strategy Assessment", "Custom IAM Solutions", "Platform Integration", "Threat Intelligence"],
        summary: "Official Certificate of Completion awarded to Mukesh Chouhan by Tom Brunskill (Co-Founder of Forage) for completing practical cybersecurity tasks in IAM fundamentals, IAM strategy assessment, custom IAM solution design, and enterprise platform integration."
    }
};

// 2. Internship Data Dictionary for ALL 3 Experience Timeline Cards
window.internData = {
    "yuvaintern": {
        title: "Certificate of Completion — Cyber Security Analyst",
        company: "YuvaIntern (NSDC Partner)",
        imgUrl: "certs/yuvaintern_cert.png",
        pdfUrl: "certs/yuvaintern_cert.pdf",
        meta: "Date of Issue: July 20, 2026 | Founder: Kounal Gupta",
        quote: "Throughout the course of this internship, demonstrated dedication, professionalism, and a keen willingness to learn and grow as Cyber Security Analyst - Digital Services.",
        verifyUrl: "https://yuvaintern.com"
    },
    "cloudtech": {
        title: "Certificate of Internship — Software Trainee & Data Analytics",
        company: "Cloud Technologies, Hyderabad",
        imgUrl: "certs/cloud_tech_intern_cert.png",
        pdfUrl: "certs/cloud_tech_intern_cert.pdf",
        meta: "Tenure: 05/05/2025 to 24/05/2025 | Intern ID: CTIN-052425-56",
        quote: "Found extremely inquisitive and hardworking. Association with us was very truthful and we wish all the best for future endeavours.",
        verifyUrl: "https://www.linkedin.com/in/mukesh-chouhan-a65b12255/"
    },
    "octacomm": {
        title: "Letter of Fieldwork Acknowledgement — AI & Data Analytics",
        company: "Octacomm Technologies Pvt Ltd",
        imgUrl: "certs/octacomm_cert.png",
        pdfUrl: "certs/octacomm_cert.pdf",
        meta: "Roll No: 23951A6274 | Director: Siddhartha Malempati",
        quote: "Completed fieldwork in AI WITH DATA ANALYTICS for the project titled Diabetes Prediction System. Demonstrated commendable performance and practical application.",
        verifyUrl: "https://octacomm.io"
    }
};

// Global Modal Trigger Functions
window.openCertModal = function(certId) {
    const data = window.certData[certId];
    if (!data) return;

    const titleEl = document.getElementById('cert-modal-title');
    const issuerEl = document.getElementById('cert-modal-issuer');
    const dateEl = document.getElementById('cert-modal-date');
    const summaryEl = document.getElementById('cert-modal-summary');

    const imgEl = document.getElementById('cert-modal-img');
    const pdfBtn = document.getElementById('cert-modal-pdf-btn');
    const verifyBtn = document.getElementById('cert-modal-verify-btn');

    if (titleEl) titleEl.textContent = data.title;
    if (issuerEl) issuerEl.textContent = data.issuer;
    if (dateEl) dateEl.textContent = data.date;
    if (summaryEl) summaryEl.textContent = data.summary;

    if (imgEl && data.imgUrl) {
        imgEl.src = data.imgUrl;
        imgEl.alt = data.title;
    }

    if (pdfBtn && data.pdfUrl) {
        pdfBtn.href = data.pdfUrl;
    }

    if (verifyBtn && data.verifyUrl) {
        verifyBtn.href = data.verifyUrl;
    }

    const iconContainer = document.getElementById('cert-modal-icon');
    if (iconContainer) {
        iconContainer.className = `cert-modal-icon-wrap ${data.iconWrapClass}`;
        iconContainer.innerHTML = `<i class="${data.iconClass}"></i>`;
    }

    const skillsContainer = document.getElementById('cert-modal-skills');
    if (skillsContainer) {
        skillsContainer.innerHTML = data.skills.map(s => `<span class="cert-skill-tag">${s}</span>`).join('');
    }

    const modalBackdrop = document.getElementById('cert-modal-backdrop');
    if (modalBackdrop) modalBackdrop.classList.add('active');
};

window.closeCertModal = function() {
    const certModalBackdrop = document.getElementById('cert-modal-backdrop');
    if (certModalBackdrop) certModalBackdrop.classList.remove('active');
};

window.openInternModal = function(internKey) {
    const data = window.internData[internKey || 'cloudtech'];
    if (!data) return;

    const titleEl = document.getElementById('intern-modal-title');
    const companyEl = document.getElementById('intern-modal-company');
    const imgEl = document.getElementById('intern-modal-img');
    const metaEl = document.getElementById('intern-modal-meta');
    const quoteEl = document.getElementById('intern-modal-quote');
    const pdfBtn = document.getElementById('intern-modal-pdf-btn');
    const verifyBtn = document.getElementById('intern-modal-verify-btn');

    if (titleEl) titleEl.textContent = data.title;
    if (companyEl) companyEl.textContent = data.company;
    if (metaEl) metaEl.textContent = data.meta;
    if (quoteEl) quoteEl.textContent = `"${data.quote}"`;

    if (imgEl && data.imgUrl) {
        imgEl.src = data.imgUrl;
        imgEl.alt = data.title;
    }

    if (pdfBtn && data.pdfUrl) {
        pdfBtn.href = data.pdfUrl;
    }

    if (verifyBtn && data.verifyUrl) {
        verifyBtn.href = data.verifyUrl;
    }

    const internModalBackdrop = document.getElementById('intern-modal-backdrop');
    if (internModalBackdrop) internModalBackdrop.classList.add('active');
};

window.openInternProofModal = function() {
    window.openInternModal('cloudtech');
};

window.closeInternProofModal = function() {
    const internModalBackdrop = document.getElementById('intern-modal-backdrop');
    if (internModalBackdrop) internModalBackdrop.classList.remove('active');
};

window.showContactAlert = function() {
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) backdrop.classList.add('active');
};

window.closeContactAlert = function() {
    const backdrop = document.getElementById('modal-backdrop');
    if (backdrop) backdrop.classList.remove('active');
    const form = document.getElementById('contact-form');
    if (form) form.reset();
};

document.addEventListener('DOMContentLoaded', () => {
    // 1. Preloader Progressive Sequence
    const preloader = document.getElementById('preloader');
    const preloaderBar = document.getElementById('preloader-bar');

    if (preloader && preloaderBar) {
        let progress = 0;
        const interval = setInterval(() => {
            progress += Math.floor(Math.random() * 25) + 15;
            if (progress >= 100) {
                progress = 100;
                preloaderBar.style.width = '100%';
                clearInterval(interval);
                setTimeout(() => {
                    preloader.classList.add('loaded');
                }, 300);
            } else {
                preloaderBar.style.width = `${progress}%`;
            }
        }, 50);
    }

    // 2. Initialize Lenis Smooth Scroll Engine
    const lenis = new Lenis({
        duration: 1.3,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // 3. Section Reveal Animations
    document.querySelectorAll('.section').forEach(sec => {
        gsap.fromTo(sec, 
            { opacity: 0, y: 80, scale: 0.96, filter: 'blur(8px)' },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                filter: 'blur(0px)',
                duration: 0.9,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: sec,
                    start: 'top 85%',
                    once: true
                }
            }
        );
    });

    // 4. Skill Bars Animated Fill on Scroll
    document.querySelectorAll('.skill-card').forEach(card => {
        const progressBar = card.querySelector('.skill-progress');
        const targetWidth = progressBar ? progressBar.getAttribute('data-target-width') : '0%';

        if (progressBar && targetWidth) {
            ScrollTrigger.create({
                trigger: card,
                start: 'top 88%',
                onEnter: () => {
                    gsap.to(progressBar, {
                        width: targetWidth,
                        duration: 1.2,
                        ease: 'power2.out'
                    });
                }
            });
        }
    });

    // 5. Shared Layout Underline Pill Engine
    const navPill = document.getElementById('nav-active-pill');
    const navLinks = document.querySelectorAll('.nav-link');

    function updateNavUnderline(activeLink) {
        if (!navPill || !activeLink) return;
        const navMenu = document.getElementById('nav-menu');
        if (!navMenu) return;

        const linkRect = activeLink.getBoundingClientRect();
        const menuRect = navMenu.getBoundingClientRect();

        const leftOffset = linkRect.left - menuRect.left;
        const width = linkRect.width;

        gsap.killTweensOf(navPill);
        gsap.to(navPill, {
            left: leftOffset,
            width: width,
            scaleX: 1.15,
            duration: 0.25,
            ease: 'power2.out',
            onComplete: () => {
                gsap.to(navPill, {
                    scaleX: 1,
                    duration: 0.35,
                    ease: 'back.out(2)'
                });
            }
        });
    }

    const initialActive = document.querySelector('.nav-link.active') || navLinks[0];
    if (initialActive) {
        setTimeout(() => updateNavUnderline(initialActive), 100);
    }

    window.addEventListener('resize', () => {
        const currentActive = document.querySelector('.nav-link.active');
        if (currentActive) updateNavUnderline(currentActive);
    });

    // 6. Cinematic 3D Page Turn / Card Flip Navigation Engine
    let isNavigating = false;

    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            updateNavUnderline(this);

            const currentSection = document.querySelector('.section.active-section') || document.querySelector('#hero');

            if (isNavigating) return;
            isNavigating = true;

            const navMenu = document.getElementById('nav-menu');
            if (navMenu && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                const mobileToggle = document.getElementById('mobile-toggle');
                if (mobileToggle) {
                    const icon = mobileToggle.querySelector('i');
                    if (icon) icon.className = 'fa-solid fa-bars';
                }
            }

            const isScrollingDown = targetSection.getBoundingClientRect().top > 0;
            const rotateOutY = isScrollingDown ? 10 : -10;
            const rotateInY = isScrollingDown ? -10 : 10;

            const flipTimeline = gsap.timeline({
                onComplete: () => {
                    gsap.set([currentSection, targetSection], { clearProps: 'transform,opacity,filter' });
                    document.querySelectorAll('.section').forEach(s => s.classList.remove('active-section'));
                    targetSection.classList.add('active-section');
                    isNavigating = false;
                }
            });

            if (currentSection && currentSection !== targetSection) {
                flipTimeline.to(currentSection, {
                    rotateY: rotateOutY,
                    scale: 0.96,
                    translateZ: -100,
                    opacity: 0.2,
                    filter: 'blur(8px)',
                    duration: 0.45,
                    ease: 'power2.inOut'
                }, 0);
            }

            lenis.scrollTo(targetSection, {
                offset: -70,
                duration: 1.2,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
            });

            flipTimeline.fromTo(targetSection, {
                rotateY: rotateInY,
                scale: 0.96,
                translateZ: -100,
                opacity: 0.3,
                filter: 'blur(10px)'
            }, {
                rotateY: 0,
                scale: 1,
                translateZ: 0,
                opacity: 1,
                filter: 'blur(0px)',
                duration: 0.65,
                ease: 'power3.out'
            }, 0.2);
        });
    });

    // 7. ScrollObserver for Underline Sync on Manual Scrolling
    const allSections = document.querySelectorAll('.section');
    window.addEventListener('scroll', () => {
        if (isNavigating) return;
        let currentSectionId = '';

        allSections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top <= 200 && rect.bottom >= 200) {
                currentSectionId = section.getAttribute('id');
            }
        });

        if (currentSectionId) {
            navLinks.forEach(link => {
                if (link.getAttribute('href') === `#${currentSectionId}`) {
                    if (!link.classList.contains('active')) {
                        navLinks.forEach(l => l.classList.remove('active'));
                        link.classList.add('active');
                        updateNavUnderline(link);
                    }
                }
            });
        }
    });

    // 8. Hero 3D Floating Avatar & Pills Parallax
    gsap.to('#avatar-card', {
        scrollTrigger: {
            trigger: '#hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 1
        },
        y: 80,
        rotationZ: -3,
        ease: 'none'
    });

    // 9. Custom Interactive Dual-Ring Cursor
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;

        if (cursorDot) {
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        }
    });

    function animateCursor() {
        if (cursorOutline) {
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;

            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;
        }
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    const hoverables = document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, .stat-card');
    hoverables.forEach(elem => {
        elem.addEventListener('mouseenter', () => {
            if (cursorOutline) {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.6)';
                cursorOutline.style.borderColor = 'var(--primary-cyan)';
            }
            if (cursorDot) cursorDot.style.transform = 'translate(-50%, -50%) scale(0.5)';
        });
        elem.addEventListener('mouseleave', () => {
            if (cursorOutline) {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.borderColor = 'rgba(0, 240, 255, 0.5)';
            }
            if (cursorDot) cursorDot.style.transform = 'translate(-50%, -50%) scale(1)';
        });
    });

    // 10. Canvas Interactive Background Particles
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        window.addEventListener('resize', () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            initParticles();
        });

        let particles = [];
        const particleCount = Math.floor(width < 768 ? 40 : 85);

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 0.4;
                this.vy = (Math.random() - 0.5) * 0.4;
                this.radius = Math.random() * 2 + 1;
                this.color = Math.random() > 0.5 ? 'rgba(0, 240, 255, ' : 'rgba(112, 0, 255, ';
                this.alpha = Math.random() * 0.5 + 0.2;
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = this.color + this.alpha + ')';
                ctx.fill();
            }
        }

        function initParticles() {
            particles = [];
            for (let i = 0; i < particleCount; i++) {
                particles.push(new Particle());
            }
        }
        initParticles();

        function renderParticles() {
            ctx.clearRect(0, 0, width, height);

            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 120) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(0, 240, 255, ${0.15 * (1 - dist / 120)})`;
                        ctx.lineWidth = 0.6;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(renderParticles);
        }
        renderParticles();
    }

    // 11. Dynamic Role Typing Effect
    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        const roles = [
            "Cyber Security Analyst",
            "Software Developer",
            "AI / ML Enthusiast",
            "Full-Stack Java & React Developer"
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;

        function typeEffect() {
            const currentRole = roles[roleIndex];

            if (isDeleting) {
                typingElement.textContent = currentRole.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typingElement.textContent = currentRole.substring(0, charIndex + 1);
                charIndex++;
            }

            let typeSpeed = isDeleting ? 40 : 80;

            if (!isDeleting && charIndex === currentRole.length) {
                typeSpeed = 2200;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                typeSpeed = 400;
            }

            setTimeout(typeEffect, typeSpeed);
        }
        typeEffect();
    }

    // 12. Scroll Progress Bar & Navbar Class
    const scrollProgress = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        if (scrollProgress) scrollProgress.style.width = `${progress}%`;

        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // 13. Stat Counters
    const statNumbers = document.querySelectorAll('.stat-number');
    statNumbers.forEach((numberEl) => {
        const target = parseInt(numberEl.getAttribute('data-target'), 10);
        numberEl.textContent = target;

        ScrollTrigger.create({
            trigger: numberEl,
            start: 'top 88%',
            onEnter: () => {
                let obj = { val: 0 };
                gsap.to(obj, {
                    val: target,
                    duration: 1.5,
                    ease: 'power2.out',
                    onUpdate: () => {
                        numberEl.textContent = Math.floor(obj.val);
                    },
                    onComplete: () => {
                        numberEl.textContent = target;
                    }
                });
            }
        });
    });

    // 14. Hero Timeline Entrance
    gsap.timeline()
        .from('.hero-badge', { opacity: 0, y: -20, duration: 0.8, ease: 'power3.out' })
        .from('.hero-title', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .from('.hero-description', { opacity: 0, y: 30, duration: 0.8, ease: 'power3.out' }, '-=0.5')
        .from('.hero-cta .btn', { opacity: 0, y: 20, duration: 0.6, stagger: 0.15, ease: 'back.out(1.7)' }, '-=0.4')
        .from('.hero-socials', { opacity: 0, duration: 0.6 }, '-=0.3')
        .from('.avatar-card', { opacity: 0, scale: 0.8, duration: 1, ease: 'power3.out' }, '-=0.8')
        .from('.floating-pill', { opacity: 0, scale: 0, duration: 0.6, stagger: 0.15, ease: 'back.out(1.7)' }, '-=0.5');

    // 15. Skills Filter Tabs
    const tabBtns = document.querySelectorAll('.tab-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            skillCards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    gsap.fromTo(card, { opacity: 0, scale: 0.9 }, { opacity: 1, scale: 1, duration: 0.4 });
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // 16. VanillaTilt
    if (typeof VanillaTilt !== 'undefined') {
        VanillaTilt.init(document.querySelectorAll('[data-tilt]'), {
            max: 12,
            speed: 400,
            glare: true,
            "max-glare": 0.2,
            scale: 1.02
        });
        
        const avatarCard = document.querySelector('#avatar-card');
        if (avatarCard) {
            VanillaTilt.init(avatarCard, {
                max: 15,
                speed: 500,
                glare: true,
                "max-glare": 0.3
            });
        }
    }

    // Event delegation backup for interactive-cert cards
    document.addEventListener('click', (e) => {
        const certCard = e.target.closest('.interactive-cert');
        if (certCard) {
            const certId = certCard.getAttribute('data-cert-id');
            if (certId && window.openCertModal) {
                window.openCertModal(certId);
            }
        }
    });

    // Close modal on backdrop click
    const certBackdrop = document.getElementById('cert-modal-backdrop');
    if (certBackdrop) {
        certBackdrop.addEventListener('click', (e) => {
            if (e.target === certBackdrop) window.closeCertModal();
        });
    }

    const internBackdrop = document.getElementById('intern-modal-backdrop');
    if (internBackdrop) {
        internBackdrop.addEventListener('click', (e) => {
            if (e.target === internBackdrop) window.closeInternProofModal();
        });
    }
});
