import Store from './core/Store.js';
import { onReady, getStorage, setStorage } from './utils/helpers.js';

// 1. محاولة جلب الحالة السابقة من LocalStorage، أو استخدام حالة ابتدائية
const savedState = getStorage('cart_state') || {
    products: [],
    cart: []
};

// 2. تهيئة الحالة الأساسية للتطبيق
window.appStore = new Store(savedState);

// 3. الاستماع لتغيرات الحالة لحفظها تلقائياً (Persistence)
window.addEventListener('stateChange', () => {
    setStorage('cart_state', window.appStore.state);
});

// 4. دالة التشغيل الأولية (Bootstrapping)
function initApp() {
    console.log("تم تشغيل التطبيق بنجاح عبر onReady!");
    // هنا سنستدعي Layout.js لاحقاً
}

// 5. استخدام دالة المساعدة onReady بدلاً من كتابة الحدث يدوياً
onReady(initApp);