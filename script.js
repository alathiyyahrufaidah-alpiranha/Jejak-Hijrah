// 1. MOBILE MENU: Buka/tutup menu di HP
const mobileMenu = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 2. SMOOTH SCROLL: Efek geser halus saat klik menu
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Tutup menu mobile jika sedang terbuka
        navLinks.classList.remove('active');

        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// 3. SCROLL REVEAL: Animasi muncul saat di-scroll
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}

window.addEventListener("scroll", reveal);

// 4. IMAGE FALLBACK: Jika gambar gagal dimuat
document.querySelectorAll('img').forEach(img => {
    img.onerror = function() {
        this.style.backgroundColor = '#ddd';
        this.style.padding = '20px';
        this.alt = 'Gambar belum ditambahkan';
        this.src = 'https://via.placeholder.com/400x300?text=Gambar+Belum+Tersedia';
    };
});