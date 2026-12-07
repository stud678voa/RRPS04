import {ElementCreator} from './ElementCreator.js';
import {UserElement} from '../elements/UserElement.js';

export class UserElementCreator extends ElementCreator {
    constructor(name, role) {
        super();
        this.name = name;
        this.role = role;
    }

    createElement() {
        return new UserElement(this.name, this.role);
    }
}