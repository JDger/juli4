class Casino {
    constructor(nombre, capacidad, secciones) {
        this.nombre = nombre;
        this.capacidad = capacidad;
        this.secciones = secciones;
        this.juegos = [];
        this.camara = [];
    }
    agregarJuego(JuegosDeCasino) {
        this.juegos.push(JuegosDeCasino);
    }
    agregarCamara(Camaras) {
        this.camara.push(Camaras)
        console.log(`se ha instalado camaras de ${Camaras.marca} en el ${this.marca} ${this.tipo}`);
    }
}
class Camaras {
    constructor(marca, tipo) {
        this.marca = marca;
        this.tipo = tipo;
    }
}
class JuegosDeCasino {
    constructor(seccion, mesas) {
        this.seccion = seccion;
        this.mesas = mesas;
    }
    // agregarBlackJack(BlackJack) {
    //     this.black.push(BlackJack);
    // }
    // agregarRuleta(Ruleta) {
    //     this.ruleta.push(Ruleta);
    // }
    // agregarTragamonedas(Tragamonedas) {
    //     this.monedas.push(Tragamonedas);
    // }
}
class BlackJack extends JuegosDeCasino {
    constructor(jugadoresPorMesa, apuestaMinima, seccion, mesas) {
        super(seccion, mesas)
        this.jugadoresPorMesa = jugadoresPorMesa;
        this.apuestaMinima = apuestaMinima;
    }
}
class Ruleta extends JuegosDeCasino {
    constructor(jugadoresPorMesa, apuestaMaxima, seccion, mesas) {
        super(seccion, mesas)
        this.jugadoresPorMesa = jugadoresPorMesa;
        this.apuestaMaxima = apuestaMaxima;
    }
}
class Tragamonedas extends JuegosDeCasino {
    constructor(jugadoresPorMesa, premioMayor, seccion, mesas) {
        super(seccion, mesas)
        this.jugadoresPorMesa = jugadoresPorMesa;
        this.premioMayor = premioMayor;
    }
}
const CAS = new Casino('CAS', 50, 'normar y vip');
const camara1 = new Camaras('mirac', 'senital');
const black1 = new BlackJack('normal', 4, 3, '$25');
const ruleta1 = new Ruleta('vip', 3, 1, '$1000');
const monedas1 = new Tragamonedas('normal', 30, 1, '$5000000');
CAS.agregarJuego(black1);
CAS.agregarJuego(ruleta1);
CAS.agregarJuego(monedas1);
CAS.agregarCamara(camara1);
console.log(CAS);