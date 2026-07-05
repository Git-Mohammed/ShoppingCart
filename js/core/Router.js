/**
 * Router Class
 * Manages URL synchronization and component mounting.
 */
export default class Router {
    
    /**
     * @param {Array} routes - Configuration array mapping paths to components.
     * @param {Layout} layoutInstance - The active Layout instance to render pages into.
     */
    constructor(routes, layoutInstance) {
        this.routes = routes;
        this.layout = layoutInstance;
        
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

        // Extract the component class from the route config.
        const PageComponent = route.component;
        
        // Update the Layout shell with the new page component.
        this.layout.mountChildren(PageComponent);
    }
}