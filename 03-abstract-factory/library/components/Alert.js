import {DOM} from '../DOM.js';

export class Alert {
    render(message) {
        throw new Error('Method render() must be implemented.');
    }
}

export class LightAlert extends Alert {
    render(message) {
        return DOM.create('div', 'alert light-alert', message);
    }
}

export class DarkAlert extends Alert {
    render(message) {
        return DOM.create('div', 'alert dark-alert', message);
    }
}