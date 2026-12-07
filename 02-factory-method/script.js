import {NewsElementCreator} from './library/creators/NewsElementCreator.js';
import {UserElementCreator} from './library/creators/UserElementCreator.js';
import {FormElementCreator} from './library/creators/FormElementCreator.js';

const app = document.getElementById('app');

const creators = [
    new NewsElementCreator('Оновлення платформи', 'Реалізовано модульну структуру генерації елементів.'),
    new UserElementCreator('Олена Коваль', 'Системний аналітик'),
    new FormElementCreator('Введіть повідомлення...', 'Надіслати'),
];

creators.forEach((creator) => creator.renderTo(app));