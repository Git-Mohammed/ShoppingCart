import { $ } from '../utils/helpers.js'; // استدعاء دالة الاختيار النظيفة

export default class Component {
    constructor(parentElementSelector) {
        // نستخدم دالة الاختيار المساعدة $
        console.log("Searching for:", this.parentElementSelector);
        this.parentElementSelector = parentElementSelector; // تأكد من وجود هذا السطر!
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