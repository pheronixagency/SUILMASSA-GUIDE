/* ========================================
   SIJILMASSA GUIDE - AFFILIATE CONFIG
   Affiliate Links & Integration Settings
======================================== */

/**
 * IMPORTANT: This file contains placeholder configurations for future affiliate integrations.
 * No real affiliate links are active yet. Update this file when partnerships are established.
 * 
 * Supported Platforms (Future):
 * - Booking.com
 * - Aviasales
 * - TravelPayouts
 * - Other travel affiliate programs
 */

// ========================================
// AFFILIATE STATUS
// ========================================
const AFFILIATE_CONFIG = {
    // Global affiliate status
    enabled: false, // Set to true when affiliate programs are active
    
    // Test mode (logs clicks instead of redirecting)
    testMode: true,
    
    // Affiliate program details
    programs: {
        flights: {
            enabled: false,
            provider: null, // 'aviasales', 'skyscanner', etc.
            affiliateId: null,
            baseUrl: null
        },
        
        hotels: {
            enabled: false,
            provider: null, // 'booking', 'agoda', etc.
            affiliateId: null,
            baseUrl: null
        },
        
        carRental: {
            enabled: false,
            provider: null,
            affiliateId: null,
            baseUrl: null
        },
        
        tours: {
            enabled: false,
            provider: null,
            affiliateId: null,
            baseUrl: null
        }
    }
};

// ========================================
// AFFILIATE LINK GENERATORS
// ========================================

/**
 * Generate flight search URL
 * @param {Object} params - Search parameters
 * @returns {string|null} - Affiliate URL or null if not enabled
 */
function generateFlightURL(params) {
    const config = AFFILIATE_CONFIG.programs.flights;
    
    if (!config.enabled || !config.baseUrl) {
        return null;
    }
    
    // Example for Aviasales/TravelPayouts
    const url = new URL(config.baseUrl);
    url.searchParams.append('origin', params.origin || '');
    url.searchParams.append('destination', params.destination || '');
    url.searchParams.append('depart_date', params.departDate || '');
    url.searchParams.append('return_date', params.returnDate || '');
    url.searchParams.append('adults', params.passengers || 1);
    
    if (config.affiliateId) {
        url.searchParams.append('marker', config.affiliateId);
    }
    
    return url.toString();
}

/**
 * Generate hotel search URL
 * @param {Object} params - Search parameters
 * @returns {string|null} - Affiliate URL or null if not enabled
 */
function generateHotelURL(params) {
    const config = AFFILIATE_CONFIG.programs.hotels;
    
    if (!config.enabled || !config.baseUrl) {
        return null;
    }
    
    // Example for Booking.com affiliate
    const url = new URL(config.baseUrl);
    url.searchParams.append('city', params.destination || '');
    url.searchParams.append('checkin', params.checkIn || '');
    url.searchParams.append('checkout', params.checkOut || '');
    url.searchParams.append('group_adults', params.guests || 1);
    
    if (config.affiliateId) {
        url.searchParams.append('aid', config.affiliateId);
    }
    
    return url.toString();
}

/**
 * Generate tour/activity URL
 * @param {Object} params - Search parameters
 * @returns {string|null} - Affiliate URL or null if not enabled
 */
function generateTourURL(params) {
    const config = AFFILIATE_CONFIG.programs.tours;
    
    if (!config.enabled || !config.baseUrl) {
        return null;
    }
    
    const url = new URL(config.baseUrl);
    url.searchParams.append('destination', params.destination || '');
    
    if (config.affiliateId) {
        url.searchParams.append('affiliate_id', config.affiliateId);
    }
    
    return url.toString();
}

// ========================================
// TRACKING & ANALYTICS
// ========================================

/**
 * Track affiliate click
 * @param {string} type - Type of search (flight, hotel, etc.)
 * @param {Object} params - Search parameters
 */
function trackAffiliateClick(type, params) {
    // Log to console in test mode
    if (AFFILIATE_CONFIG.testMode) {
        console.log('🔗 Affiliate Click Tracked:', {
            type: type,
            timestamp: new Date().toISOString(),
            params: params
        });
    }
    
    // Send to analytics (Google Analytics, etc.)
    if (typeof gtag !== 'undefined') {
        gtag('event', 'affiliate_click', {
            'event_category': 'Affiliate',
            'event_label': type,
            'value': JSON.stringify(params)
        });
    }
    
    // Custom analytics endpoint (optional)
    // fetch('/api/track-affiliate', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ type, params })
    // });
}

// ========================================
// SEARCH FORM HANDLER
// ========================================

/**
 * Handle search form submission
 * @param {Event} event - Form submit event
 * @param {string} searchType - 'flight' or 'hotel'
 */
function handleAffiliateSearch(event, searchType) {
    event.preventDefault();
    
    const form = event.target;
    let affiliateURL = null;
    let params = {};
    
    // Get form data based on search type
    if (searchType === 'flight') {
        params = {
            origin: form.querySelector('input[placeholder*="Origin"]')?.value,
            destination: form.querySelector('input[placeholder*="Destination"]')?.value,
            departDate: form.querySelector('input[type="date"]')?.value,
            returnDate: form.querySelectorAll('input[type="date"]')[1]?.value,
            passengers: form.querySelector('select')?.value.match(/\d+/)?.[0] || 1
        };
        
        affiliateURL = generateFlightURL(params);
        
    } else if (searchType === 'hotel') {
        params = {
            destination: form.querySelector('input[placeholder*="Destination"]')?.value,
            checkIn: form.querySelector('input[type="date"]')?.value,
            checkOut: form.querySelectorAll('input[type="date"]')[1]?.value,
            guests: form.querySelector('select')?.value.match(/\d+/)?.[0] || 1
        };
        
        affiliateURL = generateHotelURL(params);
    }
    
    // Track the click
    trackAffiliateClick(searchType, params);
    
    // Redirect or show coming soon message
    if (affiliateURL && AFFILIATE_CONFIG.enabled) {
        window.open(affiliateURL, '_blank');
    } else {
        showComingSoonMessage(searchType);
    }
}

/**
 * Show "coming soon" message when affiliate is not enabled
 * @param {string} type - Search type
 */
function showComingSoonMessage(type) {
    const messages = {
        flight: '✈️ Flight booking feature coming soon! We are working on partnering with airlines to bring you the best deals for Sijilmassa and Southeastern Morocco.',
        hotel: '🏨 Hotel booking feature coming soon! We are working on partnering with accommodations in the Tafilalt region.',
        tour: '🗺️ Tour booking feature coming soon! Discover authentic cultural experiences in Sijilmassa.',
        default: '🚀 This feature is coming soon! Stay tuned for updates.'
    };
    
    const message = messages[type] || messages.default;
    
    // Create custom alert modal (better UX than browser alert)
    const modal = document.createElement('div');
    modal.className = 'coming-soon-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <h3>Coming Soon</h3>
            <p>${message}</p>
            <button class="btn-primary" onclick="this.closest('.coming-soon-modal').remove()">Got it</button>
        </div>
    `;
    
    // Add styles
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(modal);
    
    // Close handlers
    modal.querySelector('.modal-close').addEventListener('click', () => modal.remove());
    modal.querySelector('.modal-overlay').addEventListener('click', () => modal.remove());
}

// ========================================
// INITIALIZE AFFILIATE HANDLERS
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Attach to search form
    const searchForm = document.getElementById('search-form');
    
    if (searchForm) {
        searchForm.addEventListener('submit', (e) => {
            // Determine search type (default to flight)
            const searchType = 'flight'; // Can be dynamic based on active tab
            handleAffiliateSearch(e, searchType);
        });
    }
    
    // Log config status
    console.log('📊 Affiliate Config:', {
        enabled: AFFILIATE_CONFIG.enabled,
        testMode: AFFILIATE_CONFIG.testMode,
        programs: Object.keys(AFFILIATE_CONFIG.programs).filter(
            key => AFFILIATE_CONFIG.programs[key].enabled
        )
    });
});

// ========================================
// EXAMPLE CONFIGURATION (UPDATE WHEN READY)
// ========================================

/**
 * EXAMPLE: How to configure when affiliate programs are ready
 * 
 * AFFILIATE_CONFIG.enabled = true;
 * AFFILIATE_CONFIG.testMode = false;
 * 
 * AFFILIATE_CONFIG.programs.flights = {
 *     enabled: true,
 *     provider: 'aviasales',
 *     affiliateId: 'YOUR_AFFILIATE_ID',
 *     baseUrl: 'https://www.aviasales.com/search'
 * };
 * 
 * AFFILIATE_CONFIG.programs.hotels = {
 *     enabled: true,
 *     provider: 'booking',
 *     affiliateId: 'YOUR_BOOKING_AID',
 *     baseUrl: 'https://www.booking.com/searchresults.html'
 * };
 */

// ========================================
// EXPORT FOR TESTING
// ========================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        AFFILIATE_CONFIG,
        generateFlightURL,
        generateHotelURL,
        generateTourURL,
        handleAffiliateSearch
    };
}