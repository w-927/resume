// ============================
// 粒子背景动画
// ============================
(function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouseX = 0, mouseY = 0;
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.reset();
        }
        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 2 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.speedY = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
            this.hue = Math.random() * 60 + 180; // 蓝绿色系
        }
        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            // 鼠标交互
            const dx = mouseX - this.x;
            const dy = mouseY - this.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 200) {
                const force = (200 - dist) / 200;
                this.x -= dx * force * 0.005;
                this.y -= dy * force * 0.005;
            }

            if (this.x < 0 || this.x > canvas.width) this.speedX *= -1;
            if (this.y < 0 || this.y > canvas.height) this.speedY *= -1;
        }
        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `hsla(${this.hue}, 80%, 60%, ${this.opacity})`;
            ctx.fill();
        }
    }

    function init() {
        resize();
        particles = [];
        const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 150) {
                    const opacity = (1 - dist / 150) * 0.15;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(0, 229, 255, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        connectParticles();
        animationId = requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        resize();
        init();
    });

    document.addEventListener('mousemove', e => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // 移动端触摸交互
    document.addEventListener('touchmove', e => {
        const touch = e.touches[0];
        mouseX = touch.clientX;
        mouseY = touch.clientY;
    });

    init();
    animate();
})();

// ============================
// 打字效果
// ============================
(function typewriter() {
    const el = document.getElementById('typingText');
    if (!el) return;
    const phrases = [
        '你好，我是',
        'Hello, I am',
        '系统初始化完成...',
        '欢迎来到我的世界'
    ];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let isFirst = true;

    function type() {
        const current = phrases[phraseIndex];
        if (isDeleting) {
            el.textContent = current.substring(0, charIndex--);
        } else {
            el.textContent = current.substring(0, charIndex++);
        }

        if (!isDeleting && charIndex === current.length) {
            if (isFirst) {
                isFirst = false;
                setTimeout(() => { isDeleting = true; type(); }, 2000);
                return;
            }
            setTimeout(() => { isDeleting = true; type(); }, 2000);
            return;
        }

        if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(type, 500);
            return;
        }

        const speed = isDeleting ? 50 : 80;
        setTimeout(type, speed);
    }

    type();
})();

// ============================
// 导航栏滚动效果
// ============================
(function navbarScroll() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    const scrollTopBtn = document.getElementById('scrollTop');

    // 滚动监听
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;

        // 导航栏背景
        navbar.classList.toggle('scrolled', scrollY > 50);

        // 回到顶部按钮
        scrollTopBtn.classList.toggle('visible', scrollY > 500);

        // 高亮当前 section 导航
        let current = 'hero';
        sections.forEach(section => {
            const top = section.offsetTop - 120;
            const height = section.offsetHeight;
            if (scrollY >= top && scrollY < top + height) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.toggle('active', link.dataset.section === current);
        });
    });

    // 回到顶部
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
})();

// ============================
// 移动端导航切换
// ============================
(function mobileNav() {
    const toggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // 点击链接后关闭菜单
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    // 点击外部关闭
    document.addEventListener('click', e => {
        if (!toggle.contains(e.target) && !navLinks.contains(e.target)) {
            toggle.classList.remove('active');
            navLinks.classList.remove('open');
        }
    });
})();

// ============================
// 技能条动画（Intersection Observer）
// ============================
(function skillBars() {
    const skillItems = document.querySelectorAll('.skill-item');
    if (!skillItems.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const item = entry.target;
                const level = item.dataset.level;
                item.style.setProperty('--level', level + '%');
                item.classList.add('animated');
                observer.unobserve(item);
            }
        });
    }, { threshold: 0.3 });

    skillItems.forEach(item => observer.observe(item));
})();

// ============================
// 数字递增动画
// ============================
(function animateNumbers() {
    const numbers = document.querySelectorAll('.stat-number');
    if (!numbers.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.dataset.target);
                let current = 0;
                const increment = Math.ceil(target / 60);
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        el.textContent = target;
                        clearInterval(timer);
                    } else {
                        el.textContent = current;
                    }
                }, 30);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    numbers.forEach(num => observer.observe(num));
})();

// ============================
// 滚动显示动画（reveal）
// ============================
(function scrollReveal() {
    const sections = document.querySelectorAll('.section');
    if (!sections.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const section = entry.target;
                // 给 section 内的子元素添加 reveal 类
                const children = section.querySelectorAll(
                    '.about-grid, .skills-grid, .timeline, .projects-grid, ' +
                    '.education-grid, .contact-grid, .hero-content'
                );
                children.forEach((child, index) => {
                    child.classList.add('reveal');
                    child.classList.add(`reveal-delay-${(index % 3) + 1}`);
                    // 触发一次后，让它在下一个帧 visible
                    requestAnimationFrame(() => {
                        child.classList.add('visible');
                    });
                });
                observer.unobserve(section);
            }
        });
    }, { threshold: 0.1 });

    sections.forEach(section => observer.observe(section));
})();

// ============================
// 联系表单提交
// ============================
(function contactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const btn = form.querySelector('.btn-submit');
        const originalText = btn.textContent;

        btn.textContent = '发送中...';
        btn.disabled = true;

        // 模拟发送
        setTimeout(() => {
            btn.textContent = '✓ 已发送';
            btn.style.background = 'linear-gradient(135deg, #00e676, #00c853)';

            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
                btn.style.background = '';
                form.reset();
            }, 2000);
        }, 1500);
    });
})();

// ============================
// 平滑锚点滚动（增强）
// ============================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// ============================
// 控制台彩蛋
// ============================
console.log('%c ╔══════════════════════════╗', 'color: #00e5ff');
console.log('%c ║   欢迎来到我的简历世界   ║', 'color: #00e5ff');
console.log('%c ║   Built with ❤️ by 张三  ║', 'color: #00e5ff');
console.log('%c ╚══════════════════════════╝', 'color: #00e5ff');
console.log('%c 技术栈: HTML + CSS + JavaScript', 'color: #7c4dff; font-size: 12px;');
console.log('%c 如果你看到这行字，说明你是个好奇的人 :)', 'color: #94a3b8; font-size: 12px;');