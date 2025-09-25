import { faker } from '@faker-js/faker';

export class DataGenerator {
    static generateRandomEmail(): string {
        return faker.internet.email();
    }

    static generateRandomName(): string {
        return faker.person.fullName();
    }

    static generateRandomPassword(): string {
        return faker.internet.password({ length: 12, memorable: true });
    }

    static generatePhoneNumber(): string {
        return faker.phone.number();
    }

    static generateAddress(): {
        street: string;
        city: string;
        state: string;
        zipCode: string;
        country: string;
    } {
        return {
            street: faker.location.streetAddress(),
            city: faker.location.city(),
            state: faker.location.state(),
            zipCode: faker.location.zipCode(),
            country: faker.location.country()
        };
    }

    static generateCompanyInfo(): {
        name: string;
        catchPhrase: string;
        description: string;
    } {
        return {
            name: faker.company.name(),
            catchPhrase: faker.company.catchPhrase(),
            description: faker.company.buzzPhrase()
        };
    }

    static generateRandomDate(start: Date = new Date(2000, 0, 1), end: Date = new Date()): Date {
        return faker.date.between({ from: start, to: end });
    }

    static generateRandomNumber(min: number = 0, max: number = 100): number {
        return faker.number.int({ min, max });
    }
}
