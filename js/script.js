document.addEventListener('DOMContentLoaded', () => {
    // 1. Smooth Scroll for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Accordion Functionality (FAQ)
    const accordionItems = document.querySelectorAll('.accordion-item');
    
    accordionItems.forEach(item => {
        const header = item.querySelector('.accordion-header');
        header.addEventListener('click', () => {
            // Close other items
            accordionItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            // Toggle current item
            item.classList.toggle('active');
        });
    });

    // 3. Advanced Scroll Animations (Intersection Observer)
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                // Optional: remove observation if you only want it to animate once
                // observer.unobserve(entry.target);
            } else {
                // Re-trigger animation on scroll up (Exaggerated effect)
                entry.target.classList.remove('is-visible');
            }
        });
    }, observerOptions);

    animatedElements.forEach((el, index) => {
        // Add dynamic staggering delays for grid items automatically
        if(el.classList.contains('area-card') || el.classList.contains('issue-card') || el.classList.contains('diff-item') || el.classList.contains('step')) {
            el.style.transitionDelay = `${(index % 6) * 0.15}s`;
        }
        scrollObserver.observe(el);
    });

    // 4. SEO Modal Logic with spring animation
    const seoLink = document.getElementById('seo-link');
    const seoModal = document.getElementById('seo-modal');
    const closeModal = document.querySelector('.close-modal');

    if (seoLink && seoModal) {
        seoLink.addEventListener('click', (e) => {
            e.preventDefault();
            seoModal.classList.add('show');
            document.body.style.overflow = 'hidden';
            
            // Stagger tags entrance
            const tags = seoModal.querySelectorAll('.seo-tag');
            tags.forEach((tag, index) => {
                tag.style.opacity = '0';
                tag.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    tag.style.transition = 'all 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
                    tag.style.opacity = '1';
                    tag.style.transform = 'translateY(0)';
                }, 300 + (index * 50));
            });
        });

        closeModal.addEventListener('click', () => {
            seoModal.classList.remove('show');
            document.body.style.overflow = 'auto';
        });

        window.addEventListener('click', (e) => {
            if (e.target === seoModal) {
                seoModal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // 4.5 Legal Modal Logic
    const legalLinks = document.querySelectorAll('.legal-link');
    const legalModal = document.getElementById('legal-modal');
    const closeLegalModal = document.querySelector('.close-legal');
    const legalTitle = document.getElementById('legal-modal-title');
    const legalBody = document.getElementById('legal-modal-body');

    const legalContent = {
        'privacidade': {
            title: 'Política de Privacidade',
            body: '<p>Esta Política de Privacidade descreve como recolhemos, usamos, e protegemos as suas informações pessoais ao utilizar os nossos serviços psicológicos e acessar este site.</p><p>Garantimos total transparência quanto ao armazenamento de dados clínicos.</p>'
        },
        'termos': {
            title: 'Termos de Uso',
            body: '<p>Ao acessar e utilizar este site, você concorda com os presentes Termos de Uso. O conteúdo apresentado aqui possui caráter unicamente informativo e educativo, e em hipótese alguma substitui uma avaliação ou acompanhamento psicológico profissional.</p>'
        },
        'lgpd': {
            title: 'LGPD (Lei Geral de Proteção de Dados)',
            body: '<p>Em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 - LGPD), garantimos que todos os dados coletados de pacientes são mantidos sob estrito sigilo profissional (garantido pelo CRP) e tratados exclusivamente para os fins de prestação de serviços de psicologia clínica.</p>'
        }
    };

    if (legalLinks.length > 0 && legalModal) {
        legalLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const type = link.getAttribute('data-type');
                if (legalContent[type]) {
                    legalTitle.textContent = legalContent[type].title;
                    legalBody.innerHTML = legalContent[type].body;
                    legalModal.classList.add('show');
                    document.body.style.overflow = 'hidden';
                }
            });
        });

        if (closeLegalModal) {
            closeLegalModal.addEventListener('click', () => {
                legalModal.classList.remove('show');
                document.body.style.overflow = 'auto';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === legalModal) {
                legalModal.classList.remove('show');
                document.body.style.overflow = 'auto';
            }
        });
    }

    // 5. Header scroll effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 6. Parallax effect on hero image and approach image
    const heroImg = document.querySelector('.hero-image');
    const approachImg = document.querySelector('.approach-image');
    
    document.addEventListener('mousemove', (e) => {
        const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
        const yAxis = (window.innerHeight / 2 - e.pageY) / 50;
        
        if (heroImg) {
            heroImg.style.transform = `translateY(0) rotateY(${xAxis}deg) rotateX(${yAxis}deg)`;
        }
        if (approachImg) {
            approachImg.style.transform = `translateY(${yAxis}px) translateX(${xAxis}px)`;
        }
    });
});
