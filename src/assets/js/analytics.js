// assets/js/analytics.js
(function() {
    const gaId = 'G-YLGBHPCRX0';

    // 1. Create and inject the script tag
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
    document.head.appendChild(script);

    // 2. Initialize the dataLayer and gtag function
    window.dataLayer = window.dataLayer || [];
    function gtag(){ window.dataLayer.push(arguments); }
    
    gtag('js', new Date());
    gtag('config', gaId);
    
    // Make gtag globally accessible for custom event tracking
    window.gtag = gtag;
})();