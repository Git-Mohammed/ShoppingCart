/**
 * Router Class
 * Manages URL synchronization, layout switching, and component mounting.
 */
export default class Router {
    
    /**
     * @param {Array} routes - Configuration array mapping paths to components and layouts.
     * @param {string} rootElementSelector - The CSS selector for the main app container (e.g., '#app').
     */
    constructor(routes, rootElementSelector) {
        this.routes = routes;
        // بدلاً من استقبال layout جاهز، نستقبل مكان الرسم الجذري
        this.rootElementSelector = rootElementSelector; 
        
        // Initialize event listeners and perform the first route check.
        this.initEvents();
        this.handleRoute();
    }

    /**
     * Sets up global navigation listeners.
     */
    initEvents() {
        // Listen for browser back/forward button events.
        window.addEventListener('popstate', () => {
            this.handleRoute();
        });

        // Event Delegation: Global click listener to intercept navigation attempts.
        document.body.addEventListener('click', e => {
            // Check if the clicked element is marked with 'data-link'.
            if (e.target.matches('[data-link]')) {
                e.preventDefault(); // Stop native browser reload.
                this.navigate(e.target.href);
            }
        });
    }

    /**
     * Programmatically updates the URL and triggers a re-render.
     * @param {string} url - The target URL path.
     */
    navigate(url) {
        // Use History API to update the browser address bar without reloading.
        history.pushState(null, null, url);
        this.handleRoute();
    }

    /**
     * Matches the current browser path to a component and triggers UI update.
     */
    handleRoute() {
        const currentPath = window.location.pathname;

        // Resolve route or fallback to home path.
        let route = this.routes.find(r => r.path === currentPath) 
                 || this.routes.find(r => r.path === '/');

        if (!route) return; // حماية إضافية لتجنب الأخطاء

        // Extract the component class and layout class from the route config.
        const PageComponent = route.component;
        const LayoutClass = route.layout; // جلب التخطيط المخصص لهذا المسار
        
        // Instantiate the specific layout for this route
        const currentLayout = new LayoutClass(this.rootElementSelector);

        // Update the Layout shell with the new page component.
        // تأكد أن الكلاس Layout الخاص بك يستخدم الدالة render لاستقبال الصفحة أو mountChildren
        currentLayout.render(PageComponent); 
    }
}