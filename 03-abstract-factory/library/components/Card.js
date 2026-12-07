import {DOM} from '../DOM.js';

export class Card {
    render(title, text) {
        throw new Error('Method render() must be implemented.');
    }
}

export class LightCard extends Card {
    render(title, text) {
        const card = DOM.create('div', 'card light-card');
        card.append(DOM.create('h3', '', title), DOM.create('p', '', text));
        return card;
    }
}

export class DarkCard extends Card {
    render(title, text) {
        const card = DOM.create('div', 'card dark-card');
        card.append(DOM.create('h3', '', title), DOM.create('p', '', text));
        return card;
    }
}