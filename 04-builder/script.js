import {ReportBuilder} from './library/builders/ReportBuilder.js';
import {ReportDirector} from './library/builders/ReportDirector.js';
import {DOM} from './library/DOM.js';

const app = document.getElementById('app');
const builder = new ReportBuilder();
const director = new ReportDirector();

function showReport(report) {
    const controls = DOM.create('div', 'controls');

    const briefBtn = DOM.create('button', '', 'Короткий звіт');
    briefBtn.addEventListener('click', () => showReport(director.buildBriefReport(builder)));

    const fullBtn = DOM.create('button', '', 'Повний звіт');
    fullBtn.addEventListener('click', () => showReport(director.buildFullReport(builder)));

    const customBtn = DOM.create('button', '', 'Кастомний звіт');
    customBtn.addEventListener('click', () => {
        const customReport = builder
            .setTitle('Кастомний звіт без Director')
            .setAuthor('Розробник')
            .addSection('Примітка', 'Зібрано напряму через ланцюжок методів ReportBuilder.')
            .setSummary('Гнучке налаштування кроків побудови.')
            .build();
        showReport(customReport);
    });

    controls.append(briefBtn, fullBtn, customBtn);
    DOM.render(app, [controls, report.render()]);
}

showReport(director.buildBriefReport(builder));