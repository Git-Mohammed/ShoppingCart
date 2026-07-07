import Component from '../core/Component.js';
import Navbar from "../components/Navbar.js";

/**
 * Layout Class
 * Responsible for orchestrating the global UI structure.
 */
export default class Layout extends Component {
    
    /**
     * @param {string} parentElementSelector - The CSS selector for the mounting point (e.g., '#app').
     */
    constructor(parentElementSelector) {
        
        // Initialize the base Component with the application's root element.
        super(parentElementSelector);
        
        // Instantiate the Navbar component. 
        // We scope it to the '#main-header' container defined in getHTML().
this.navbar = null;
    }

    /**
     * Defines the static shell of the application.
     * This template ensures consistent placement of header, footer, and main sections.
     * @returns {string} The HTML structure.
     */
getHTML() {
    return `
        <!-- The Header is now outside the .container -->
        <header  class="header">
            <div id="main-header" class="container">
                <h2>متجر بن فارس</h2> 
            </div>
        </header>

        <!-- The Main and Footer remain inside the container -->
        <div class="container">
            <main id="main-content">
                <p>Loading content...</p>
            </main>
            <footer id="main-footer" class="footer">
                <p>&copy; 2026 All rights reserved.</p>
            </footer>
        </div>
    `;
}

    /**
     * Orchestrates the rendering of child components.
     * This method separates the 'shell' rendering from the 'page content' rendering.
     * @param {Component} pageComponent - The component class to render in the main area.
     */
    mountChildren(pageComponent) {
        // 2. الآن الـ DOM أصبح يحتوي على #main-header
        // ننشئ الـ Navbar هنا فقط
        this.navbar = new Navbar('#main-header');
        this.navbar.render();
        
        // 2. Conditionally render the active page.
        // We inject the page component into the #main-content container.
        if (pageComponent) {
             const page = new pageComponent('#main-content');
             page.render();
        }
    }

    /**
     * Overrides the base render method to integrate child component management.
     * @param {Component|null} pageComponent - The page to load into the layout.
     */
    render(pageComponent = null) {
        // Step 1: Render the structural shell using the parent's logic.
        super.render(); 
        // 1. ارسم الـ Layout أولاً
        
        // Step 2: Mount children into the shell (Navbar + Active Page).
        this.mountChildren(pageComponent); 
    }
}