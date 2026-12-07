import {ElementCreator} from './ElementCreator.js';
import {NewsElement} from '../elements/NewsElement.js';

export class NewsElementCreator extends ElementCreator {
    constructor(title, text) {
        super();
        this.title = title;
        this.text = text;
    }

    createElement() {
        return new NewsElement(this.title, this.text);
    }
}