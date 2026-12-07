import {DOM} from '../DOM.js';

// Supports deep cloning so cloned instances do not mutate the original template
export class DocumentPrototype {
    constructor(title, category, tags = [], metadata = {}) {
        this.title = title;
        this.category = category;
        this.tags = [...tags];
        this.metadata = {...metadata};
    }

    clone() {
        return new DocumentPrototype(
            this.title,
            this.category,
            [...this.tags],
            {...this.metadata}
        );
    }

    render(badge = 'Клон') {
        const card = DOM.create('div', 'card');
        card.append(
            DOM.create('h3', '', `[${badge}] ${this.title}`),
            DOM.create('p', '', `Категорія: ${this.category}`),
            DOM.create('p', '', `Теги: ${this.tags.join(', ')}`),
            DOM.create('p', '', `Пріоритет: ${this.metadata.priority || 'normal'}`)
        );
        return card;
    }
}