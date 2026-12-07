import {UIFactory} from './UIFactory.js';
import {LightCard} from '../components/Card.js';
import {LightButton} from '../components/Button.js';
import {LightAlert} from '../components/Alert.js';

export class LightThemeFactory extends UIFactory {
    createCard() {
        return new LightCard();
    }

    createButton() {
        return new LightButton();
    }

    createAlert() {
        return new LightAlert();
    }
}