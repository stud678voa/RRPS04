// Encapsulates standard build sequences using a ReportBuilder
export class ReportDirector {
    buildBriefReport(builder) {
        return builder
            .reset()
            .setTitle('Короткий статус-звіт')
            .addSection('Поточний стан', 'Модулі пройшли базову перевірку без критичних помилок.')
            .setFooter('Згенеровано: Director (Brief)')
            .build();
    }

    buildFullReport(builder) {
        return builder
            .reset()
            .setTitle('Повний технічний звіт')
            .setAuthor('Команда розробки')
            .addSection('Архітектура', 'Використано чисті ES6 модулі без зовнішніх залежностей.')
            .addSection('Тестування', 'Покрито основні сценарії створення конфігурацій.')
            .setSummary('Система готова до наступного етапу інтеграції.')
            .setFooter('Згенеровано: Director (Full)')
            .build();
    }
}