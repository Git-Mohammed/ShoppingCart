import Component from '../core/Component.js';
import { $ } from '../utils/helpers.js';

export default class Login extends Component {
    constructor(parentElementSelector) {
        super(parentElementSelector);
    }

    // 1. التصميم
    getHTML() {
        return `
            <div class="auth-page">
                <h1>تسجيل الدخول</h1>
                <form id="login-form">
                    <input type="email" id="email" placeholder="البريد الإلكتروني" required>
                    <input type="password" id="password" placeholder="كلمة المرور" required>
                    <button type="submit">دخول</button>
                </form>
            </div>
        `;
    }

    // 2. الأحداث (التفاعل)
    addEventListeners() {
        // نستخدم this.parentElement لضمان البحث داخل هذا المكون فقط
        const form = $('#login-form', this.parentElement);
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = $('#email', this.parentElement).value;
            const password = $('#password', this.parentElement).value;
            
            console.log("محاولة تسجيل دخول:", email, password);
            // هنا سنتصل لاحقاً بالـ API للتحقق
        });
    }
}