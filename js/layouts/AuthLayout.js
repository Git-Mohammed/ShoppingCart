/**
 * AuthLayout Class
 * Represents a specialized structural shell designed exclusively for authentication pages.
 * 
 * This layout provides a minimalist environment, excluding global navigation elements 
 * (like Navbar or Footer) to minimize user distraction during critical flows 
 * such as login or registration.
 * 
 * @extends Component
 */
import Component from '../core/Component.js';

export default class AuthLayout extends Component {
    
    /**
     * Defines the structural skeleton of the authentication pages.
     * 
     * @returns {string} The HTML template containing the main container.
     */
    getHTML() {
        return `
            <div class="auth-layout-container">
                <!-- The dynamic mounting point for page-specific content -->
                <main id="main-content"></main>
            </div>
        `;
    }

    /**
     * Handles the rendering lifecycle of the layout and the injected page component.
     * 
     * @param {Class|null} pageComponent - The component class to be rendered within the main content area.
     */
    render(pageComponent = null) {
        // Initial render: Injects the layout skeleton into the root element
        super.render(); 
        
        // Dynamic Injection: If a component is provided, instantiate and render it
        // within the designated 'main-content' container.
        if (pageComponent) {
            const page = new pageComponent('#main-content');
            page.render();
        }
    }
}