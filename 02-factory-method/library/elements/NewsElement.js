import {DOM} from '../DOM.js';
import {PageElement} from './PageElement.js';

export class NewsElement extends PageElement {
    constructor(title, text) {
        super();
        this.title = title;
        this.text = text;
    }

    render() {
        const card = DOM.create('div', 'card');
        card.append(
            DOM.create('h3', '', this.title),
            DOM.create('p', '', this.text)
        );
        return card;
    }
}