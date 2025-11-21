// Slider hero otomatis
const heroImages = document.querySelectorAll('.hero-slider img');
const prevHeroBtn = document.getElementById('prev-hero');
const nextHeroBtn = document.getElementById('next-hero');
let heroIndex = 0;

function showHeroImage(index) {
    heroImages.forEach(img => img.classList.remove('active'));
    heroImages[index].classList.add('active');
}

prevHeroBtn.addEventListener('click', () => {
    heroIndex = (heroIndex - 1 + heroImages.length) % heroImages.length;
    showHeroImage(heroIndex);
});

nextHeroBtn.addEventListener('click', () => {
    heroIndex = (heroIndex + 1) % heroImages.length;
    showHeroImage(heroIndex);
});

// Auto-slide hero setiap 5 detik
setInterval(() => {
    heroIndex = (heroIndex + 1) % heroImages.length;
    showHeroImage(heroIndex);
}, 5000);

// Slider fasilitas
const facilitySlides = document.querySelectorAll('.facility-slide');
const prevFacilityBtn = document.getElementById('prev-facility');
const nextFacilityBtn = document.getElementById('next-facility');
let facilityIndex = 0;

function showFacilitySlide(index) {
    facilitySlides.forEach(slide => slide.classList.remove('active'));
    facilitySlides[index].classList.add('active');
}

prevFacilityBtn.addEventListener('click', () => {
    facilityIndex = (facilityIndex - 1 + facilitySlides.length) % facilitySlides.length;
    showFacilitySlide(facilityIndex);
});

nextFacilityBtn.addEventListener('click', () => {
    facilityIndex = (facilityIndex + 1) % facilitySlides.length;
    showFacilitySlide(facilityIndex);
});

// Auto-slide fasilitas setiap 5 detik
setInterval(() => {
    facilityIndex = (facilityIndex + 1) % facilitySlides.length;
    showFacilitySlide(facilityIndex);
}, 5000);

// Slider galeri
const galleryImages = document.querySelectorAll('.gallery img');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');
let galleryIndex = 0;

function showGalleryImage(index) {
    galleryImages.forEach(img => img.classList.remove('active'));
    galleryImages[index].classList.add('active');
}

prevBtn.addEventListener('click', () => {
    galleryIndex = (galleryIndex - 1 + galleryImages.length) % galleryImages.length;
    showGalleryImage(galleryIndex);
});

nextBtn.addEventListener('click', () => {
    galleryIndex = (galleryIndex + 1) % galleryImages.length;
    showGalleryImage(galleryIndex);
});

// Auto-slide galeri setiap 5 detik
setInterval(() => {
    galleryIndex = (galleryIndex + 1) % galleryImages.length;
    showGalleryImage(galleryIndex);
}, 5000);

// Animasi fade-in saat scroll dengan stagger
const sections = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 200); // Stagger delay
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => observer.observe(section));

// Parallax effect pada header
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * -0.5;
    document.querySelector('.hero-slider').style.transform = `translateY(${rate}px)`;
});

// Sembunyikan loading spinner setelah halaman load
window.addEventListener('load', () => {
    document.getElementById('loading-spinner').style.display = 'none';
});