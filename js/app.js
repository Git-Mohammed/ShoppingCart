/**
 * Application Bootstrapper (app.js)
 * Serves as the primary entry point for the Single Page Application (SPA).
 * Handles global state initialization, routing configuration, and dynamic layout resolution.
 */

// --- 1. Core Dependencies ---
import Store from './core/Store.js';
import Router from './core/Router.js';
import { onReady, getStorage, setStorage } from './utils/helpers.js';

// --- 2. Layouts (UI Shells) ---
// Employs a Dynamic Layout Strategy to wrap pages in specific structural shells.
import MainLayout from './layouts/Layout.js';      // Standard wrapper with Navbar/Footer
import AuthLayout from './layouts/AuthLayout.js';  // Minimalist wrapper for authentication flows

// --- 3. Pages (View Components) ---
import Home from './pages/Home.js';
import Login from './pages/Login.js';
import Register from './pages/Register.js';

// ... (Store configuration and persistence logic remain here) ...

/**
 * Initializes the application architecture.
 * Encapsulates the startup logic to prevent pollution of the global namespace.
 * 
 * @function initApp
 */
function initApp() {
    console.log("App successfully initialized via onReady!");

    /**
     * Route Configuration Map.
     * Defines the navigation tree, mapping URL paths to specific functional components 
     * and their required structural layouts.
     * 
     * @type {Array<{path: string, component: Class, layout: Class}>}
     */
    const routes = [
        { path: '/', component: Home, layout: MainLayout },
        
        // Authentication routes utilize a distinct, distraction-free layout
        { path: '/login', component: Login, layout: AuthLayout },
        { path: '/register', component: Register, layout: AuthLayout }
    ];

    /**
     * Router Initialization.
     * Injects the routing map and the root mounting node ('#app').
     * The Router dynamically instantiates the correct layout rather than receiving a static one.
     */
    const appRouter = new Router(routes, '#app');
}

/**
 * DOM Lifecycle Hook.
 * Defers the execution of initApp until the HTML document is fully parsed.
 * Guarantees that the target root element ('#app') exists in the DOM prior to rendering.
 */
onReady(initApp);