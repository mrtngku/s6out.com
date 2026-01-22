document.addEventListener('DOMContentLoaded', function() {
    
    // --- HERO SLIDER LOGIC ---
    // This code checks if a slider exists on the page (index.html).
    // If it exists, it runs the slider. If not (recommendations.html), it skips it without errors.
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 5000;

        function showSlide(index) {
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            if (index >= slides.length) currentSlide = 0;
            else if (index < 0) currentSlide = slides.length - 1;
            else currentSlide = index;

            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }

        if(nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => { showSlide(currentSlide + 1); });
            prevBtn.addEventListener('click', () => { showSlide(currentSlide - 1); });
        }

        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => { showSlide(index); });
        });

        setInterval(() => { showSlide(currentSlide + 1); }, slideInterval);
    }

    // --- CANVAS BACKGROUND LOGIC ---
    // This runs on EVERY page to give you the moving dots.
    const canvas = document.getElementById('dotCanvas');
    if (canvas) {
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
    }

    // --- BUTTON INTERACTION ---
    const compareBtn = document.querySelector('.glow-btn'); 
    if(compareBtn) {
        compareBtn.addEventListener('click', function() {
            // Optional: alert("Compare feature coming soon!");
        });
    }
});// JavaScript Document