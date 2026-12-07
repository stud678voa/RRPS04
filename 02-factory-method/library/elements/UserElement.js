import {DOM} from '../DOM.js';
import {PageElement} from './PageElement.js';

export class UserElement extends PageElement {
    constructor(name, role) {
        super();
        this.name = name;
        this.role = role;
    }

    render() {
        const card = DOM.create('div', 'card');
        card.append(
            DOM.create('strong', '', this.name),
            DOM.create('p', '', `Роль: ${this.role}`)
        );
        return card;
    }
}