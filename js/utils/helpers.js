/**
 * ============================================================================
 * UTILITY HELPERS (The Framework Toolkit)
 * ============================================================================
 * A collection of helper functions to keep the codebase DRY, safe, and clean.
 */

// ----------------------------------------------------------------------------
// 1. DOM SELECTION & MANIPULATION
// ----------------------------------------------------------------------------

/**
 * Selects the first element that matches a CSS selector.
 * @param {string} selector - The CSS selector.
 * @param {Element|Document} parent - The parent element to search within.
 * @returns {Element|null}
 */
export const $ = (selector, parent = document) => parent.querySelector(selector);

/**
 * Selects all elements that match a CSS selector and returns them as an Array.
 * @param {string} selector - The CSS selector.
 * @param {Element|Document} parent - The parent element to search within.
 * @returns {Array} Array of DOM elements.
 */
export const $$ = (selector, parent = document) => Array.from(parent.querySelectorAll(selector));

/**
 * Executes a callback when the DOM is ready.
 * 
 * Logic:
 * - If the document is already in an interactive or complete state,
 *   the DOM is safe to manipulate, so we execute immediately.
 * - If the document is still 'loading', we wait for the 
 *   'DOMContentLoaded' event, which fires as soon as the HTML is parsed.
 * 
 * @param {Function} callback - The function to run once the DOM is ready.
 */
export const onReady = (callback) => {
    if (document.readyState !== 'loading') {
        callback();
    } else {
        document.addEventListener('DOMContentLoaded', callback);
    }
};

/**
 * Creates a new DOM element with specified attributes and classes.
 * @param {string} tag - The HTML tag name (e.g., 'div', 'span').
 * @param {Object} attributes - Key-value pairs of attributes (e.g., { class: 'btn', id: 'my-btn' }).
 * @returns {Element} The created DOM element.
 */
export const createElement = (tag, attributes = {}) => {
    const element = document.createElement(tag);
    for (const [key, value] of Object.entries(attributes)) {
        if (key === 'class') element.className = value;
        else if (key === 'text') element.textContent = value;
        else element.setAttribute(key, value);
    }
    return element;
};

// ----------------------------------------------------------------------------
// 2. EVENT HANDLING
// ----------------------------------------------------------------------------

/**
 * Attaches an event listener to an element.
 * @param {Element|Window} target - The target element.
 * @param {string} type - The event type (e.g., 'click').
 * @param {Function} handler - The event handler function.
 */
export const on = (target, type, handler) => {
    target.addEventListener(type, handler);
};

/**
 * Event Delegation: Listens for events on a parent element, but only triggers
 * if the event originated from a specific child selector. (Crucial for memory performance).
 * @param {Element} parent - The parent container.
 * @param {string} type - The event type.
 * @param {string} selector - The child CSS selector.
 * @param {Function} handler - The callback function.
 */
export const delegate = (parent, type, selector, handler) => {
    parent.addEventListener(type, (event) => {
        const targetElement = event.target.closest(selector);
        if (targetElement && parent.contains(targetElement)) {
            handler.call(targetElement, event, targetElement);
        }
    });
};

// ----------------------------------------------------------------------------
// 3. SECURITY & RENDERING
// ----------------------------------------------------------------------------

/**
 * Sanitizes a string to prevent Cross-Site Scripting (XSS) attacks.
 * Converts dangerous characters into safe HTML entities.
 * @param {string} str - The unsafe string.
 * @returns {string} The sanitized, safe string.
 */
export const escapeHTML = (str) => {
    if (!str) return '';
    return str.replace(/[&<>'"]/g, 
        tag => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            "'": '&#39;',
            '"': '&quot;'
        }[tag] || tag)
    );
};

// ----------------------------------------------------------------------------
// 4. LOCAL STORAGE MANAGEMENT
// ----------------------------------------------------------------------------

/**
 * Safely saves data to localStorage (auto-stringifies objects).
 * @param {string} key - The storage key.
 * @param {any} value - The data to store.
 */
export const setStorage = (key, value) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
        console.error('Error saving to localStorage', e);
    }
};

/**
 * Safely retrieves and parses data from localStorage.
 * @param {string} key - The storage key.
 * @returns {any|null} The parsed data or null if not found.
 */
export const getStorage = (key) => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : null;
    } catch (e) {
        console.error('Error reading from localStorage', e);
        return null;
    }
};

/**
 * Removes a specific item from localStorage.
 * @param {string} key - The storage key.
 */
export const removeStorage = (key) => localStorage.removeItem(key);

// ----------------------------------------------------------------------------
// 5. FORMATTING (Important for Shopping Cart)
// ----------------------------------------------------------------------------

/**
 * Formats a number as currency (e.g., $1,234.56).
 * @param {number} amount - The amount to format.
 * @param {string} currency - The currency code (default: 'USD').
 * @returns {string} Formatted currency string.
 */
export const formatCurrency = (amount, currency = 'USD') => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: currency
    }).format(amount);
};

/**
 * Truncates a long string and appends '...' if it exceeds the max length.
 * @param {string} str - The text to truncate.
 * @param {number} maxLength - Maximum allowed characters.
 * @returns {string} Truncated string.
 */
export const truncateText = (str, maxLength = 50) => {
    return str.length > maxLength ? str.substring(0, maxLength) + '...' : str;
};

// ----------------------------------------------------------------------------
// 6. PERFORMANCE & TIMING
// ----------------------------------------------------------------------------

/**
 * Debounces a function: Ensures it is only called after a certain amount 
 * of time has passed without it being called. (Great for Search Inputs).
 * @param {Function} func - The function to debounce.
 * @param {number} delay - Delay in milliseconds.
 * @returns {Function}
 */
export const debounce = (func, delay = 300) => {
    let timeoutId;
    return (...args) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
};

/**
 * Throttles a function: Ensures it is called at most once every `limit` milliseconds.
 * (Great for Scroll or Resize events).
 * @param {Function} func - The function to throttle.
 * @param {number} limit - The time limit in milliseconds.
 * @returns {Function}
 */
export const throttle = (func, limit = 300) => {
    let inThrottle;
    return (...args) => {
        if (!inThrottle) {
            func(...args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// ----------------------------------------------------------------------------
// 7. DATA MANIPULATION & UTILITIES
// ----------------------------------------------------------------------------

/**
 * Generates a universally unique identifier (UUID).
 * @returns {string} A unique ID string.
 */
export const generateId = () => {
    return crypto.randomUUID 
        ? crypto.randomUUID() 
        : Date.now().toString(36) + Math.random().toString(36).substring(2);
};

/**
 * Creates a deep copy of an object or array (prevents State reference mutations).
 * @param {Object|Array} obj - The object to clone.
 * @returns {Object|Array} The cloned object.
 */
export const deepClone = (obj) => JSON.parse(JSON.stringify(obj));

/**
 * Checks if an object, array, or string is empty.
 * @param {any} value - The value to check.
 * @returns {boolean} True if empty, false otherwise.
 */
export const isEmpty = (value) => {
    if (value == null) return true;
    if (typeof value === 'string' || Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false;
};

// ----------------------------------------------------------------------------
// 8. CSS CLASS MANIPULATION
// ----------------------------------------------------------------------------

/**
 * Adds a class to a DOM element safely.
 * @param {Element} element - The DOM element.
 * @param {string} className - The class to add.
 */
export const addClass = (element, className) => element && element.classList.add(className);

/**
 * Removes a class from a DOM element safely.
 * @param {Element} element - The DOM element.
 * @param {string} className - The class to remove.
 */
export const removeClass = (element, className) => element && element.classList.remove(className);

/**
 * Toggles a class on a DOM element.
 * @param {Element} element - The DOM element.
 * @param {string} className - The class to toggle.
 */
export const toggleClass = (element, className) => element && element.classList.toggle(className);