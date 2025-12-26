// Estrategia base (puedes crear más como esta para BD o Facebook)
const estrategiaLocal = {
    validar: (user, pass) => user === "admin" && pass === "12345"
};

class Autenticador {
    constructor(estrategia) {
        this.estrategia = estrategia;
    }

    // El motor de login no cambia aunque cambies el método de validación
    intentarLogin(usuario, password) {
        if (this.estrategia.validar(usuario, password)) {
            return "Acceso concedido";
        }
        return "Credenciales incorrectas";
    }
}

module.exports = { Autenticador, estrategiaLocal };