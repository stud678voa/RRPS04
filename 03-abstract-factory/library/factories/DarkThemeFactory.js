import {UIFactory} from './UIFactory.js';
import {DarkCard} from '../components/Card.js';
import {DarkButton} from '../components/Button.js';
import {DarkAlert} from '../components/Alert.js';

export class DarkThemeFactory extends UIFactory {
    createCard() {
        return new DarkCard();
    }

    createButton() {
        return new DarkButton();
    }

    createAlert() {
        return new DarkAlert();
    }
}