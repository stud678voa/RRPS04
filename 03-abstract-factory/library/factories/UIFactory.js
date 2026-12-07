// Abstract factory interface for creating families of themed UI components
export class UIFactory {
    createCard() {
        throw new Error('Method createCard() must be implemented.');
    }

    createButton() {
        throw new Error('Method createButton() must be implemented.');
    }

    createAlert() {
        throw new Error('Method createAlert() must be implemented.');
    }
}