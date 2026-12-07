import {Report} from '../models/Report.js';

// Step-by-step fluent builder for constructing Report objects
export class ReportBuilder {
    constructor() {
        this.reset();
    }

    reset() {
        this.report = new Report();
        return this;
    }

    setTitle(title) {
        this.report.title = title;
        return this;
    }

    setAuthor(author) {
        this.report.author = author;
        return this;
    }

    addSection(heading, content) {
        this.report.sections.push({heading, content});
        return this;
    }

    setSummary(summary) {
        this.report.summary = summary;
        return this;
    }

    setFooter(footer) {
        this.report.footer = footer;
        return this;
    }

    build() {
        const result = this.report;
        this.reset();
        return result;
    }
}