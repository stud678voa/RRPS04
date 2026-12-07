// Stores base prototypes and creates new objects by cloning them
export class PrototypeRegistry {
    constructor() {
        this.prototypes = new Map();
    }

    register(key, prototype) {
        this.prototypes.set(key, prototype);
    }

    getPrototype(key) {
        return this.prototypes.get(key);
    }

    createFrom(key) {
        const prototype = this.prototypes.get(key);
        if (!prototype) {
            throw new Error(`Prototype "${key}" not found.`);
        }
        return prototype.clone();
    }
}