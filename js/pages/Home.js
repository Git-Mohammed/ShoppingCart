
import Component from '../core/Component.js';

export default class Home extends Component {
    constructor(parentElementSelector){
        super(parentElementSelector);
    }

    getHTML(){
        return `
            <div class="home-page">
                <h1>مرحباً بك في شركة بن فارس</h1>
                <p>تصفح منتجاتنا وخدماتنا واستمتع بتجربة  رائعة!</p>
            </div>
        `;
    }


}