document.addEventListener('DOMContentLoaded', function() {
    
    // --- 1. HERO SLIDER LOGIC (Only runs if slider exists) ---
    const slides = document.querySelectorAll('.slide');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const dots = document.querySelectorAll('.dot');
    
    // Check if we are on a page with a slider (like index.html)
    if (slides.length > 0) {
        let currentSlide = 0;
        const slideInterval = 5000; // 5 seconds

        function showSlide(index) {
            // Remove active class from all
            slides.forEach(slide => slide.classList.remove('active'));
            dots.forEach(dot => dot.classList.remove('active'));

            // Handle looping
            if (index >= slides.length) currentSlide = 0;
            else if (index < 0) currentSlide = slides.length - 1;
            else currentSlide = index;

            // Add active class to current
            slides[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }

        // Button Listeners
        if(nextBtn && prevBtn) {
            nextBtn.addEventListener('click', () => { showSlide(currentSlide + 1); });
            prevBtn.addEventListener('click', () => { showSlide(currentSlide - 1); });
        }

        // Dot Listeners
        dots.forEach((dot, index) => {
            dot.addEventListener('click', () => { showSlide(index); });
        });

        // Auto-Play
        setInterval(() => { showSlide(currentSlide + 1); }, slideInterval);
    }

    // --- 2. CANVAS BACKGROUND LOGIC (Runs on ALL pages) ---
    const canvas = document.getElementById('dotCanvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let scrollY = 0;
        
        // Settings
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
            
            // Create parallax effect
            const parallaxOffset = scrollY * 0.25; 

            for (let x = 0; x < width; x += dotSpacing) {
                for (let y = - (parallaxOffset % dotSpacing); y < height; y += dotSpacing) {
                    ctx.beginPath();
                    ctx.arc(x, y, dotSize, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        }

        // Update on scroll
        window.addEventListener('scroll', () => {
            scrollY = window.scrollY;
            requestAnimationFrame(drawDots);
        });

        // Update on resize
        window.addEventListener('resize', resize);
        
        // Start
        resize();
    }

    // --- 3. BUTTON INTERACTIONS ---
    const compareBtn = document.querySelector('.glow-btn'); 
    if(compareBtn) {
        compareBtn.addEventListener('click', function() {
            // Placeholder for future logic
            console.log("Button clicked");
        });
    }
});