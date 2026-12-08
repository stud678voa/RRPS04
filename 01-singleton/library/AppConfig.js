// Ensures a single shared configuration instance across the application
export class AppConfig {
    static #instance = null;

    constructor() {
        if (AppConfig.#instance) {
            throw new Error('Use AppConfig.getInstance() instead of new.');
        }
        this.settings = {
            appName: 'Patterns',
            theme: 'light',
            language: 'uk',
            changesCount: 0,
        };
        AppConfig.#instance = this;
    }

    static getInstance() {
        if (!AppConfig.#instance) {
            AppConfig.#instance = new AppConfig();
        }
        return AppConfig.#instance;
    }

    toggleTheme() {
        this.settings.theme = this.settings.theme === 'light' ? 'dark' : 'light';
        this.settings.changesCount += 1;
    }

    toggleLanguage() {
        this.settings.language = this.settings.language === 'uk' ? 'en' : 'uk';
        this.settings.changesCount += 1;
    }
}