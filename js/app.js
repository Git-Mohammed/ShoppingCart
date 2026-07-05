// --- Imports ---
// We use ES6 modules to maintain clean namespaces and enable Tree Shaking.
import Store from './core/Store.js';
import { onReady, getStorage, setStorage } from './utils/helpers.js';
import Layout from './components/Layout.js';
import Login from './pages/Login.js';
import Register from './pages/Register.js';
import Router from './core/Router.js';
import Home from './pages/Home.js';
/**
 * 1. State Persistence Strategy
 * We attempt to hydrate the application state from localStorage.
 * If no previous state exists, we initialize with a default object.
 * This pattern ensures that users do not lose their cart data on refresh.
 */
const savedState = getStorage('cart_state') || {
    products: [],
    cart: []
};

/**
 * 2. Global State Initialization
 * We attach the Store to the window object to create a "Single Source of Truth."
 * This allows any component to access the application state reliably.
 */
window.appStore = new Store(savedState);

/**
 * 3. Persistence Middleware (Observer Pattern)
 * By listening to the custom 'stateChange' event, we ensure that every
 * modification to the state is immediately synced to localStorage.
 * This acts as a manual implementation of a data-persistence layer.
 */
window.addEventListener('stateChange', () => {
    setStorage('cart_state', window.appStore.state);
});

/**
 * 4. Application Bootstrapper
 * Encapsulates the startup logic to prevent pollution of the global scope.
 */
function initApp() {
    console.log("App successfully initialized via onReady!");

    // Layout instantiation: Builds the structural shell (Header, Main, Footer).
    const appLayout = new Layout('#app');
    appLayout.render();

    // Route Configuration: Maps URL paths to specific Page Components.
    const routes = [
        {path: '/', component: Home},
        { path: '/login', component: Login },
        { path: '/register', component: Register }

    ];

    // Router Initialization: Connects the layout shell to the navigation logic.
    const appRouter = new Router(routes, appLayout);
}

/**
 * 5. Lifecycle Hook
 * Wraps execution in onReady to ensure DOM elements are available before rendering.
 * This prevents common errors like 'Cannot read property of null'.
 */
onReady(initApp);