// ══════════════════════════════
// 导航滚动效果
// ══════════════════════════════
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ══════════════════════════════
// 汉堡菜单
// ══════════════════════════════
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
});

navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
    });
});

// ══════════════════════════════
// 日期最小值
// ══════════════════════════════
const bookDate = document.getElementById('bookDate');
if (bookDate) {
    bookDate.min = new Date().toISOString().split('T')[0];
}

// ══════════════════════════════
// 预订表单提交
// ══════════════════════════════
const bookingForm = document.getElementById('bookingForm');
const successMsg  = document.getElementById('successMsg');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = bookingForm.querySelector('button[type="submit"]');
    btn.textContent = 'Confirming...';
    btn.disabled = true;

    setTimeout(() => {
        bookingForm.style.display = 'none';
        successMsg.style.display  = 'block';
    }, 1500);
});

// ══════════════════════════════
// 滚动入场动画
// ══════════════════════════════
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll(
    '.service-card, .barber-card, .review-card, .contact-item'
).forEach((el, i) => {
    el.style.opacity    = '0';
    el.style.transform  = 'translateY(30px)';
    el.style.transition = `opacity 0.5s ease ${i * 0.08}s, 
                           transform 0.5s ease ${i * 0.08}s`;
    observer.observe(el);
});

// ══════════════════════════════
// 平滑滚动
// ══════════════════════════════
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(
            anchor.getAttribute('href')
        );
        if (target) {
            target.scrollIntoView({ 
                behavior: 'smooth', 
                block: 'start' 
            });
        }
    });
});