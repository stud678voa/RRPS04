export class DOM {
    static create(tag, className = '', text = '') {
        const el = document.createElement(tag);
        if (className) el.className = className;
        if (text) el.textContent = text;
        return el;
    }

    static render(container, elements) {
        container.replaceChildren(...elements);
    }
}