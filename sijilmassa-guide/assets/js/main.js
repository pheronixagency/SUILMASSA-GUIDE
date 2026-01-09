/* ========================================
   SIJILMASSA GUIDE - MAIN JS
======================================== */

console.log('Main.js loaded!');

// Wait for DOM
document.addEventListener('DOMContentLoaded', function() {
    
    console.log('DOM Ready!');
    
    // ==========================================
    // MOBILE MENU TOGGLE
    // ==========================================
    var mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    var mainNav = document.querySelector('.main-nav');
    
    console.log('Menu button:', mobileMenuToggle);
    console.log('Nav:', mainNav);
    
    if (mobileMenuToggle) {
        console.log('Menu button found!');
        
        mobileMenuToggle.onclick = function() {
            console.log('CLICKED!');
            
            if (mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
            } else {
                mainNav.classList.add('active');
                mobileMenuToggle.classList.add('active');
            }
        };
    } else {
        console.log('Menu button NOT found!');
    }

    // ==========================================
    // HERO SLIDER
    // ==========================================
    var slides = document.querySelectorAll('.hero-slide');
    var currentSlide = 0;
    
    if (slides.length > 1) {
        setInterval(function() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000);
    }

    // ==========================================
    // BOOKING FORM TOGGLE (Flight/Hotel)
    // ==========================================
    var toggleBtns = document.querySelectorAll('.toggle-btn');
    var flightForm = document.getElementById('flight-form');
    var hotelForm = document.getElementById('hotel-form');

    if (toggleBtns.length > 0) {
        toggleBtns.forEach(function(btn) {
            btn.onclick = function() {
                // Remove active class from all buttons
                toggleBtns.forEach(function(b) {
                    b.classList.remove('active');
                });
                
                // Add active class to clicked button
                btn.classList.add('active');
                
                // Get the form type
                var formType = btn.getAttribute('data-form');
                
                // Hide all forms
                if (flightForm) flightForm.classList.remove('active-form');
                if (hotelForm) hotelForm.classList.remove('active-form');
                
                // Show selected form
                if (formType === 'flight' && flightForm) {
                    flightForm.classList.add('active-form');
                } else if (formType === 'hotel' && hotelForm) {
                    hotelForm.classList.add('active-form');
                }
            };
        });
    }

    // ==========================================
    // BOOKING FORM SUBMISSIONS with Affiliate Tracking
    // ==========================================
    if (flightForm) {
        flightForm.onsubmit = function(e) {
            e.preventDefault();
            
            // Collect form data
            var formData = {
                origin: flightForm.querySelector('input[placeholder="From"]').value,
                destination: flightForm.querySelector('input[placeholder="Destination"]').value,
                departDate: flightForm.querySelectorAll('input[type="date"]')[0].value,
                returnDate: flightForm.querySelectorAll('input[type="date"]')[1].value,
                passengers: flightForm.querySelector('select').value
            };
            
            // Track affiliate click
            if (typeof trackAffiliateClick === 'function') {
                trackAffiliateClick('flight', formData);
            }
            
            console.log('Flight Search:', formData);
            alert('Flight search initiated! (Affiliate tracking enabled)');
        };
    }

    if (hotelForm) {
        hotelForm.onsubmit = function(e) {
            e.preventDefault();
            
            // Collect form data
            var selects = hotelForm.querySelectorAll('select');
            var formData = {
                destination: hotelForm.querySelector('input[placeholder="City"]').value,
                checkIn: hotelForm.querySelectorAll('input[type="date"]')[0].value,
                checkOut: hotelForm.querySelectorAll('input[type="date"]')[1].value,
                rooms: selects[0].value,
                guests: selects[1].value
            };
            
            // Track affiliate click
            if (typeof trackAffiliateClick === 'function') {
                trackAffiliateClick('hotel', formData);
            }
            
            console.log('Hotel Search:', formData);
            alert('Hotel search initiated! (Affiliate tracking enabled)');
        };
    }

    // ==========================================
    // SCROLL TO TOP BUTTON
    // ==========================================
    var scrollTopBtn = document.getElementById('scrollTop');
    
    if (scrollTopBtn) {
        window.onscroll = function() {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible');
            } else {
                scrollTopBtn.classList.remove('visible');
            }
        };

        scrollTopBtn.onclick = function() {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        };
    }

});