/**
 * Store Class
 * Implements a centralized state management system using the Proxy API.
 * 
 * This class acts as the "Single Source of Truth" for the application. 
 * By wrapping the state object in a Proxy, it automatically detects property mutations 
 * and broadcasts a 'stateChange' custom event, allowing the application to react 
 * in real-time to data updates.
 */
export default class Store {
    
    /**
     * Initializes the Store with an initial state.
     * 
     * @param {Object} initialState - The starting data structure for the application state.
     */
    constructor(initialState = {}) {
        /**
         * The reactive state object.
         * The 'set' trap intercepts any assignment to properties of this object,
         * ensuring that every change is captured and propagated via DOM events.
         * 
         * @type {Proxy}
         */
        this.state = new Proxy(initialState, {
            /**
             * Intercepts property assignment to trigger state synchronization.
             * 
             * @param {Object} target - The original state object.
             * @param {string|symbol} key - The property name being modified.
             * @param {*} value - The new value being assigned.
             * @returns {boolean} Returns true to indicate successful assignment.
             */
            set: (target, key, value) => {
                target[key] = value;
                
                // Broadcasts a global event whenever the state is modified.
                // This allows any part of the application (Layouts, Pages, or Persistence layers)
                // to subscribe to changes without tight coupling.
                window.dispatchEvent(new CustomEvent('stateChange', { 
                    detail: { key, value } 
                }));
                
                return true;
            }
        });
    }
}