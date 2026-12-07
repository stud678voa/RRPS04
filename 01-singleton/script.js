import {AppConfig} from './library/AppConfig.js';
import {DOM} from './library/DOM.js';

const app = document.getElementById('app');
const primaryConfig = AppConfig.getInstance();
const secondaryConfig = AppConfig.getInstance();

function updateView() {
    const {appName, theme, language, changesCount} = secondaryConfig.settings;
    document.body.className = theme === 'dark' ? 'dark' : '';

    const themeBtn = DOM.create('button', '', 'Змінити тему');
    themeBtn.addEventListener('click', () => {
        primaryConfig.toggleTheme();
        updateView();
    });

    const langBtn = DOM.create('button', '', 'Змінити мову');
    langBtn.addEventListener('click', () => {
        primaryConfig.toggleLanguage();
        updateView();
    });

    const card = DOM.create('div', 'card');
    card.append(
        DOM.create('p', '', `Проєкт: ${appName}`),
        DOM.create('p', '', `Тема: ${theme} | Мова: ${language}`),
        DOM.create('p', '', `Кількість змін: ${changesCount}`),
        DOM.create('p', '', `Єдиний екземпляр: ${primaryConfig === secondaryConfig}`)
    );

    DOM.render(app, [themeBtn, langBtn, card]);
}

updateView();