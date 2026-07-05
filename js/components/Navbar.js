import Component from '../core/Component.js';

/**
 * Navbar Class
 * Renders the global navigation header.
 */
export default class Navbar extends Component {
    
    /**
     * @param {string} parentElementSelector - The CSS selector where the navbar should be mounted.
     */
    constructor(parentElementSelector) {
        // Debugging hook to verify the injection point at runtime.
        console.log("Navbar Selector:", parentElementSelector);
        
        // Pass the selector to the base Component class for DOM attachment.
        super(parentElementSelector);
    }

    /**
     * Defines the component's HTML structure.
     * @returns {string} The navigation bar HTML template.
     */
    getHTML() {
        return `
            <nav class="navbar">
                <div class="brand">بن فارس للحلول التقنية</div>
                <ul class="nav-links">
                    <!-- 
                       The [data-link] attribute is a custom attribute used by the Router.
                       It identifies these links as internal SPA routes, preventing 
                       the browser's default page-refresh behavior.
                    -->
                    <li><a href="/" data-link>الرئيسية</a></li>
                    <div class="auth-links">
                                        <li><a href="/login" data-link>تسجيل الدخول</a></li>
                    <li><a href="/register" data-link>إنشاء حساب</a></li>
                    </div>
                </ul>
            </nav>
        `;
    }
}