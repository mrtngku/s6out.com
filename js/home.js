document.addEventListener('DOMContentLoaded', function() {
    
    // --- HERO SLIDER LOGIC ---
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;
    const slideInterval = 5000; // Auto-slide every 5 seconds

    function showSlide(index) {
        // Remove active class from all slides & dots
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        // Handle loop
        if (index >= slides.length) currentSlide = 0;
        else if (index < 0) currentSlide = slides.length - 1;
        else currentSlide = index;

        // Add active class to current slide & dot
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    // Event Listeners
    if(nextBtn && prevBtn) {
        nextBtn.addEventListener('click', () => {
            showSlide(currentSlide + 1);
        });

        prevBtn.addEventListener('click', () => {
            showSlide(currentSlide - 1);
        });
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });

    // Auto-slide functionality
    setInterval(() => {
        showSlide(currentSlide + 1);
    }, slideInterval);


    // --- CANVAS BACKGROUND LOGIC ---
    const canvas = document.getElementById('dotCanvas');
    const ctx = canvas.getContext('2d');

    let width, height;
    let scrollY = 0;
    const dotSpacing = 40; 
    const dotSize = 1.2;
    const dotColor = 'rgba(255, 255, 255, 0.15)'; 

    function resize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        drawDots();
    }

    function drawDots() {
        ctx.clearRect(0, 0, width, height); 
        ctx.fillStyle = dotColor;
        const parallaxOffset = scrollY * 0.25; 

        for (let x = 0; x < width; x += dotSpacing) {
            for (let y = - (parallaxOffset % dotSpacing); y < height; y += dotSpacing) {
                ctx.beginPath();
                ctx.arc(x, y, dotSize, 0, Math.PI * 2);
                ctx.fill();
            }
        }
    }

    window.addEventListener('scroll', () => {
        scrollY = window.scrollY;
        requestAnimationFrame(drawDots);
    });

    window.addEventListener('resize', resize);
    resize();

    // --- BUTTON ALERT ---
    const compareBtn = document.querySelector('.glow-btn'); 
    if(compareBtn) {
        compareBtn.addEventListener('click', function() {
            // alert("Select two phones to compare!");
        });
    }
});