import {DOM} from '../DOM.js';

export class Report {
    constructor() {
        this.title = '';
        this.author = '';
        this.sections = [];
        this.summary = '';
        this.footer = '';
    }

    render() {
        const card = DOM.create('div', 'card');
        card.append(DOM.create('h3', '', this.title));

        if (this.author) {
            card.append(DOM.create('p', '', `Автор: ${this.author}`));
        }

        this.sections.forEach((section) => {
            card.append(
                DOM.create('strong', '', section.heading),
                DOM.create('p', '', section.content)
            );
        });

        if (this.summary) {
            card.append(DOM.create('p', '', `Висновок: ${this.summary}`));
        }

        if (this.footer) {
            card.append(DOM.create('small', '', this.footer));
        }

        return card;
    }
}