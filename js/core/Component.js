import { $ } from '../utils/helpers.js'; // استدعاء دالة الاختيار النظيفة

export default class Component {
    constructor(parentElementSelector) {
        // نستخدم دالة الاختيار المساعدة $
        this.parentElement = $(parentElementSelector);
    }

    render() {
        if (!this.parentElement) {
            console.error(`العنصر الحاضن غير موجود: ${this.parentElementSelector}`);
            return;
        }
        this.parentElement.innerHTML = this.getHTML();
        this.addEventListeners();
    }

    getHTML() { return ``; }
    
    addEventListeners() { /* لتسجيل الأحداث */ }
}