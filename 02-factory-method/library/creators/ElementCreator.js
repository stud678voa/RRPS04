import {DOM} from '../DOM.js';

// Base creator declaring the factory method
export class ElementCreator {
    createElement() {
        throw new Error('Method createElement() must be implemented.');
    }

    renderTo(container) {
        const element = this.createElement();
        DOM.append(container, element.render());
    }
}