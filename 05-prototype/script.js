import {DocumentPrototype} from './library/prototypes/DocumentPrototype.js';
import {PrototypeRegistry} from './library/prototypes/PrototypeRegistry.js';
import {DOM} from './library/DOM.js';

const app = document.getElementById('app');
const registry = new PrototypeRegistry();

registry.register(
    'bug',
    new DocumentPrototype('Шаблон баг-репорту', 'QA', ['bug', 'triage'], {priority: 'high'})
);
registry.register(
    'task',
    new DocumentPrototype('Шаблон задачі спринту', 'Development', ['feature'], {priority: 'normal'})
);

const createdClones = [];

function updateView() {
    const controls = DOM.create('div', 'controls');

    const cloneBugBtn = DOM.create('button', '', 'Клонувати баг-репорт');
    cloneBugBtn.addEventListener('click', () => {
        const copy = registry.createFrom('bug');
        copy.title = `Баг #${createdClones.length + 1}: помилка валідації`;
        copy.tags.push('frontend');
        createdClones.push(copy);
        updateView();
    });

    const cloneTaskBtn = DOM.create('button', '', 'Клонувати задачу');
    cloneTaskBtn.addEventListener('click', () => {
        const copy = registry.createFrom('task');
        copy.title = `Задача #${createdClones.length + 1}: оновлення API`;
        copy.metadata.priority = 'medium';
        createdClones.push(copy);
        updateView();
    });

    controls.append(cloneBugBtn, cloneTaskBtn);

    const basePrototypes = [
        registry.getPrototype('bug').render('Оригінал прототипу'),
        registry.getPrototype('task').render('Оригінал прототипу'),
    ];

    const cloneCards = createdClones.map((item) => item.render('Клон'));
    DOM.render(app, [controls, ...basePrototypes, ...cloneCards]);
}

updateView();