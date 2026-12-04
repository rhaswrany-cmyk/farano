// ==== اسکریپت اصلی FARANO ====
document.addEventListener("DOMContentLoaded", () => {
    
    // 1. راه‌اندازی آیکون‌ها
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // 2. منوی موبایل (همبرگری)
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');
    
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-active');
        });
    }

    // 3. دکمه تغییر تم (دارک/لایت)
    const themeToggle = document.getElementById('themeToggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', (e) => {
            document.body.classList.toggle('light-mode');
            const icon = e.currentTarget.querySelector('i');
            
            if (document.body.classList.contains('light-mode')) {
                icon.setAttribute('data-lucide', 'sun');
            } else {
                icon.setAttribute('data-lucide', 'moon');
            }
            lucide.createIcons(); // رفرش آیکون‌ها
        });
    }
});
