const { esPrimo } = require('./primos');
const { Autenticador, estrategiaLocal } = require('./login');

describe('Pruebas SOLID - Números Primos', () => {
    test('Debe identificar números primos correctamente', () => {
        expect(esPrimo(7)).toBe(true);
        expect(esPrimo(10)).toBe(false);
    });
});

describe('Pruebas SOLID - Login (Open/Closed)', () => {
    const auth = new Autenticador(estrategiaLocal);

    test('Debe funcionar con la estrategia local', () => {
        expect(auth.intentarLogin("admin", "12345")).toBe("Acceso concedido");
        expect(auth.intentarLogin("hacker", "0000")).toBe("Credenciales incorrectas");
    });
});