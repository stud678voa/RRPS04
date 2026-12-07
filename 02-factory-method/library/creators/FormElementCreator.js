import {ElementCreator} from './ElementCreator.js';
import {FormElement} from '../elements/FormElement.js';

export class FormElementCreator extends ElementCreator {
    constructor(placeholder, buttonText) {
        super();
        this.placeholder = placeholder;
        this.buttonText = buttonText;
    }

    createElement() {
        return new FormElement(this.placeholder, this.buttonText);
    }
}