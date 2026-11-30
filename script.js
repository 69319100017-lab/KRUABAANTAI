document.addEventListener('DOMContentLoaded', () => {
    // 1. ระบบเปิด-ปิดเมนูบนมือถือ (Mobile Hamburger Menu)
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // ปิดเมนูอัตโนมัติเมื่อคลิกลิงก์บนมือถือ
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });
    }

    // 2. ไฮไลต์เมนูนำทางอัตโนมัติตามตำแหน่งการเลื่อนหน้าจอ (Active Scroll Spy)
    const sections = document.querySelectorAll('section[id], footer[id]');

    function highlightNavOnScroll() {
        const scrollPosition = window.scrollY + 140;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavOnScroll);

    // 3. ระบบหน้าต่าง Modal เมื่อกดปุ่ม "สั่งเมนูนี้"
    const orderBtns = document.querySelectorAll('.order-btn');
    const orderModal = document.getElementById('orderModal');
    const closeModal = document.getElementById('closeModal');
    const selectedMenuText = document.getElementById('selectedMenuText');
    const modalContactBtn = document.getElementById('modalContactBtn');

    orderBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const menuName = btn.getAttribute('data-menu');
            selectedMenuText.textContent = menuName;
            orderModal.classList.add('show');
        });
    });

    if (closeModal) {
        closeModal.addEventListener('click', () => {
            orderModal.classList.remove('show');
        });
    }

    if (modalContactBtn) {
        modalContactBtn.addEventListener('click', () => {
            orderModal.classList.remove('show');
        });
    }

    // ปิด Modal เมื่อคลิกพื้นที่ด้านนอกกล่องข้อความ
    window.addEventListener('click', (event) => {
        if (event.target === orderModal) {
            orderModal.classList.remove('show');
        }
    });
});