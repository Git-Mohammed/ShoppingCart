// إدارة الحالة المركزية
export default class Store {
    constructor(initialState = {}) {
        this.state = new Proxy(initialState, {
            set: (target, key, value) => {
                target[key] = value;
                // إخبار التطبيق أن هناك تغييراً حدث
                window.dispatchEvent(new CustomEvent('stateChange', { detail: { key, value } }));
                return true;
            }
        });
    }
}