import {LightThemeFactory} from './library/factories/LightThemeFactory.js';
import {DarkThemeFactory} from './library/factories/DarkThemeFactory.js';
import {DOM} from './library/DOM.js';

const app = document.getElementById('app');

function renderScreen(factory, themeName) {
    const controls = DOM.create('div', 'controls');
    const lightBtn = DOM.create('button', '', 'Світла фабрика');
    const darkBtn = DOM.create('button', '', 'Темна фабрика');

    lightBtn.addEventListener('click', () => renderScreen(new LightThemeFactory(), 'Світла'));
    darkBtn.addEventListener('click', () => renderScreen(new DarkThemeFactory(), 'Темна'));
    controls.append(lightBtn, darkBtn);

    const card = factory.createCard().render(
        `Активна тема: ${themeName}`,
        'Усі компоненти нижче створені однією фабрикою без привʼязки до конкретних класів.'
    );
    const alertBox = factory.createAlert().render('Сповіщення узгоджене з обраним сімейством UI.');
    const actionBtn = factory.createButton().render('Перевірити дію', () => alert(`Тема: ${themeName}`));

    DOM.render(app, [controls, card, alertBox, actionBtn]);
}

renderScreen(new LightThemeFactory(), 'Світла');