import {DOM} from '../DOM.js';
import {PageElement} from './PageElement.js';

export class FormElement extends PageElement {
    constructor(placeholder, buttonText) {
        super();
        this.placeholder = placeholder;
        this.buttonText = buttonText;
    }

    render() {
        const form = DOM.create('form', 'card');
        const input = DOM.create('input');
        input.placeholder = this.placeholder;

        const button = DOM.create('button', '', this.buttonText);
        button.type = 'submit';

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            if (input.value.trim()) {
                alert(`Надіслано: ${input.value}`);
                input.value = '';
            }
        });

        form.append(input, button);
        return form;
    }
}