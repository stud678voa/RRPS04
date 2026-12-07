import {DOM} from '../DOM.js';

export class Button {
    render(label, onClick) {
        throw new Error('Method render() must be implemented.');
    }
}

export class LightButton extends Button {
    render(label, onClick) {
        const btn = DOM.create('button', 'btn light-btn', label);
        btn.addEventListener('click', onClick);
        return btn;
    }
}

export class DarkButton extends Button {
    render(label, onClick) {
        const btn = DOM.create('button', 'btn dark-btn', label);
        btn.addEventListener('click', onClick);
        return btn;
    }
}