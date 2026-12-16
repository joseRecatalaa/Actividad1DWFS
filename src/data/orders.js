// Pedidos de prueba (50 pedidos ficticios; id 1-50, ordenados cronológicamente de 2025-01-31 a 2026-09-17)
// Usuarios: 30 usuarios distintos — los 4 principales (id 1-4) tienen 6 pedidos cada uno (24) y otros 26 usuarios tienen 1 pedido
// Libros por pedido: 18 pedidos de 1 solo libro y 32 pedidos de varios libros (2-5 libros distintos, todos con stock disponible)
// Cupones: 29 sin cupón y 21 con cupón -> LECTOR5 (-5%: 7), RELATOS10 (-10%: 5), BIENVENIDA15 (-15%: 7), ENVIOGRATIS (envío 0 €: 2)
// Métodos de envío: "Estándar" (21; 3.95 €, gratis >= 35 €), "Express" (9; 6.95 €), "Recogida en tienda" (8; 0 €), "Digital" (12; 0 €)
export const orders = [
    {
        id: 1,
        fecha: "2025-01-31",
        user: {
            id: 4,
            email: "carlosporcar14@gmail.com",
            nombre: "Carlos",
            apellidos: "Porcar Funes"
        },
        books: [
            {
                id: 421,
                titulo: "Sonetos del viento",
                autor: "Inés Ortega Quintana",
                formato: "Físico",
                precio: 8.99,
                cantidad: 1
            }
        ],
        cuponDescuento: "ENVIOGRATIS",
        datosEntrega: {
            nombre: "Carlos",
            apellidos: "Porcar Funes",
            telefono: "600 44 55 66",
            calle: "Gran Vía 30, 1.º A",
            ciudad: "Bilbao",
            cp: "48009",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 8.99,
        envio: 0,
        total: 8.99
    },
    {
        id: 2,
        fecha: "2025-03-04",
        user: {
            id: 10,
            email: "raul.torres@example.com",
            nombre: "Raúl",
            apellidos: "Torres Quintana"
        },
        books: [
            {
                id: 72,
                titulo: "Javier Iglesias Tapia, memoria de una época",
                autor: "Daniela Núñez Ibáñez",
                formato: "Físico",
                precio: 19.99,
                cantidad: 1
            },
            {
                id: 23,
                titulo: "La huella rota",
                autor: "Emilio Fuentes Lozano",
                formato: "Físico",
                precio: 26.9,
                cantidad: 1
            },
            {
                id: 137,
                titulo: "La colonia de Próxima",
                autor: "Rocío Tapia Olmedo",
                formato: "Digital",
                precio: 8.7,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Raúl",
            apellidos: "Torres Quintana",
            telefono: "600 00 11 22",
            calle: "Plaza del Ayuntamiento 2",
            ciudad: "Alicante",
            cp: "03002",
            pais: "España"
        },
        metodoEnvio: "Recogida en tienda",
        subtotal: 55.59,
        envio: 0,
        total: 55.59
    },
    {
        id: 3,
        fecha: "2025-04-08",
        user: {
            id: 6,
            email: "pablo.sanchez@example.com",
            nombre: "Pablo",
            apellidos: "Sánchez Vidal"
        },
        books: [
            {
                id: 460,
                titulo: "El hospital de los ahogados",
                autor: "Rafael Cabrera Herrera",
                formato: "Físico",
                precio: 24.5,
                cantidad: 2
            }
        ],
        cuponDescuento: "LECTOR5",
        datosEntrega: {
            nombre: "Pablo",
            apellidos: "Sánchez Vidal",
            telefono: "600 66 77 88",
            calle: "Rúa do Vilar 21",
            ciudad: "Santiago de Compostela",
            cp: "15705",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 49,
        envio: 0,
        total: 46.55
    },
    {
        id: 4,
        fecha: "2025-05-15",
        user: {
            id: 12,
            email: "javier.ortega@example.com",
            nombre: "Javier",
            apellidos: "Ortega Molina"
        },
        books: [
            {
                id: 193,
                titulo: "Marcos Valverde Martín: entre dos mundos",
                autor: "Nuria Valverde Cortés",
                formato: "Físico",
                precio: 21.99,
                cantidad: 1
            },
            {
                id: 146,
                titulo: "El cronista del Mediterráneo",
                autor: "Emilio Tapia Salinas",
                formato: "Físico",
                precio: 15.95,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Javier",
            apellidos: "Ortega Molina",
            telefono: "612 23 45 67",
            calle: "Calle Toro 18, 2.º A",
            ciudad: "Salamanca",
            cp: "37002",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 37.94,
        envio: 0,
        total: 37.94
    },
    {
        id: 5,
        fecha: "2025-05-18",
        user: {
            id: 9,
            email: "sofia.romero@example.com",
            nombre: "Sofía",
            apellidos: "Romero Delgado"
        },
        books: [
            {
                id: 26,
                titulo: "La torre legendaria",
                autor: "Inés Robles Ortega",
                formato: "Físico",
                precio: 13.9,
                cantidad: 1
            },
            {
                id: 46,
                titulo: "Por qué importa la ciudad",
                autor: "Teresa Cortés Ibáñez",
                formato: "Físico",
                precio: 14.5,
                cantidad: 2
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Sofía",
            apellidos: "Romero Delgado",
            telefono: "600 99 00 11",
            calle: "Calle San Fernando 3",
            ciudad: "Granada",
            cp: "18001",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 42.9,
        envio: 0,
        total: 42.9
    },
    {
        id: 6,
        fecha: "2025-05-24",
        user: {
            id: 14,
            email: "alejandro.vazquez@example.com",
            nombre: "Alejandro",
            apellidos: "Vázquez Morales"
        },
        books: [
            {
                id: 437,
                titulo: "La jirafa que cambiaba de color",
                autor: "Lucía Robles Fuentes",
                formato: "Digital",
                precio: 6.3,
                cantidad: 1
            },
            {
                id: 145,
                titulo: "La habitación helada",
                autor: "Irene Núñez Herrera",
                formato: "Digital",
                precio: 14.75,
                cantidad: 1
            },
            {
                id: 396,
                titulo: "La puerta cerrada de los susurros",
                autor: "Rafael Cabrera Herrera",
                formato: "Físico",
                precio: 16.9,
                cantidad: 1
            },
            {
                id: 218,
                titulo: "La promesa improbable",
                autor: "Irene Lozano Esteban",
                formato: "Físico",
                precio: 19.95,
                cantidad: 1
            }
        ],
        cuponDescuento: "LECTOR5",
        datosEntrega: {
            nombre: "Alejandro",
            apellidos: "Vázquez Morales",
            telefono: "614 45 67 89",
            calle: "Calle Real 52, 1.º B",
            ciudad: "A Coruña",
            cp: "15003",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 57.9,
        envio: 0,
        total: 55
    },
    {
        id: 7,
        fecha: "2025-05-30",
        user: {
            id: 2,
            email: "antonioabadpro@gmail.com",
            nombre: "Antonio Abad",
            apellidos: "Hernández Gálvez"
        },
        books: [
            {
                id: 284,
                titulo: "La luciérnaga que coleccionaba estrellas",
                autor: "Marcos Aguilar Núñez",
                formato: "Físico",
                precio: 11.95,
                cantidad: 1
            },
            {
                id: 8,
                titulo: "La casa dulce",
                autor: "Irene Lozano Esteban",
                formato: "Físico",
                precio: 24.5,
                cantidad: 1
            }
        ],
        cuponDescuento: "LECTOR5",
        datosEntrega: {
            nombre: "Antonio Abad",
            apellidos: "Hernández Gálvez",
            telefono: "600 22 33 44",
            calle: "Calle Sierpes 8",
            ciudad: "Sevilla",
            cp: "41004",
            pais: "España"
        },
        metodoEnvio: "Recogida en tienda",
        subtotal: 36.45,
        envio: 0,
        total: 34.63
    },
    {
        id: 8,
        fecha: "2025-06-04",
        user: {
            id: 4,
            email: "carlosporcar14@gmail.com",
            nombre: "Carlos",
            apellidos: "Porcar Funes"
        },
        books: [
            {
                id: 108,
                titulo: "La torre sagrada",
                autor: "Sergio Núñez Olmedo",
                formato: "Físico",
                precio: 10.9,
                cantidad: 3
            },
            {
                id: 416,
                titulo: "Fragmentos del viento",
                autor: "Fernando Robles Bravo",
                formato: "Físico",
                precio: 16.9,
                cantidad: 2
            },
            {
                id: 167,
                titulo: "La niebla negra",
                autor: "Sofía Arce Beltrán",
                formato: "Físico",
                precio: 14.5,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Carlos",
            apellidos: "Porcar Funes",
            telefono: "600 44 55 66",
            calle: "Gran Vía 30, 1.º A",
            ciudad: "Bilbao",
            cp: "48009",
            pais: "España"
        },
        metodoEnvio: "Recogida en tienda",
        subtotal: 81,
        envio: 0,
        total: 81
    },
    {
        id: 9,
        fecha: "2025-06-24",
        user: {
            id: 2,
            email: "antonioabadpro@gmail.com",
            nombre: "Antonio Abad",
            apellidos: "Hernández Gálvez"
        },
        books: [
            {
                id: 392,
                titulo: "La espada de la peste",
                autor: "Paula Núñez Zamora",
                formato: "Físico",
                precio: 16.99,
                cantidad: 1
            },
            {
                id: 81,
                titulo: "Breve historia de la duda",
                autor: "Teresa Cortés Ibáñez",
                formato: "Físico",
                precio: 15.95,
                cantidad: 1
            },
            {
                id: 382,
                titulo: "Ensayo sobre la incertidumbre",
                autor: "Teresa Cortés Ibáñez",
                formato: "Digital",
                precio: 8.19,
                cantidad: 1
            },
            {
                id: 336,
                titulo: "El bosque maldito",
                autor: "Carmen Soler Guerrero",
                formato: "Físico",
                precio: 10.95,
                cantidad: 1
            },
            {
                id: 232,
                titulo: "El oso que encontró un mapa",
                autor: "Adriana Iglesias Fuentes",
                formato: "Físico",
                precio: 8.99,
                cantidad: 1
            }
        ],
        cuponDescuento: "BIENVENIDA15",
        datosEntrega: {
            nombre: "Antonio Abad",
            apellidos: "Hernández Gálvez",
            telefono: "600 22 33 44",
            calle: "Calle Sierpes 8",
            ciudad: "Sevilla",
            cp: "41004",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 61.07,
        envio: 0,
        total: 51.91
    },
    {
        id: 10,
        fecha: "2025-07-30",
        user: {
            id: 18,
            email: "hugo.rubio@example.com",
            nombre: "Hugo",
            apellidos: "Rubio Garrido"
        },
        books: [
            {
                id: 73,
                titulo: "Nuria Uribe Uribe, memoria de una época",
                autor: "Alba Iglesias Valverde",
                formato: "Digital",
                precio: 9.3,
                cantidad: 1
            },
            {
                id: 133,
                titulo: "El castillo perdido",
                autor: "Adriana Cabrera Ortega",
                formato: "Físico",
                precio: 11.5,
                cantidad: 1
            },
            {
                id: 69,
                titulo: "Versos del mar",
                autor: "Paula Valverde Uribe",
                formato: "Físico",
                precio: 13.95,
                cantidad: 1
            },
            {
                id: 104,
                titulo: "Elogio del trabajo",
                autor: "Íñigo Cortés Ibáñez",
                formato: "Digital",
                precio: 6.9,
                cantidad: 1
            },
            {
                id: 297,
                titulo: "La trampa oculta de las tres de la madrugada",
                autor: "Paula Ibáñez Ferrer",
                formato: "Digital",
                precio: 7.55,
                cantidad: 1
            }
        ],
        cuponDescuento: "LECTOR5",
        datosEntrega: {
            nombre: "Hugo",
            apellidos: "Rubio Garrido",
            telefono: "618 89 01 23",
            calle: "Calle Dato 15, 2.º Izq.",
            ciudad: "Vitoria-Gasteiz",
            cp: "01005",
            pais: "España"
        },
        metodoEnvio: "Recogida en tienda",
        subtotal: 49.2,
        envio: 0,
        total: 46.74
    },
    {
        id: 11,
        fecha: "2025-08-03",
        user: {
            id: 3,
            email: "precatala.pesudo@gmail.com",
            nombre: "José",
            apellidos: "Recatala Pesudo"
        },
        books: [
            {
                id: 113,
                titulo: "El estandarte de las Indias",
                autor: "Diego Cortés Domínguez",
                formato: "Digital",
                precio: 7.59,
                cantidad: 1
            }
        ],
        cuponDescuento: "BIENVENIDA15",
        datosEntrega: {
            nombre: "José",
            apellidos: "Recatala Pesudo",
            telefono: "600 33 44 55",
            calle: "Avenida del Puerto 45",
            ciudad: "Valencia",
            cp: "46023",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 7.59,
        envio: 0,
        total: 6.45
    },
    {
        id: 12,
        fecha: "2025-08-12",
        user: {
            id: 4,
            email: "carlosporcar14@gmail.com",
            nombre: "Carlos",
            apellidos: "Porcar Funes"
        },
        books: [
            {
                id: 77,
                titulo: "La máquina del último sol",
                autor: "Emilio Escobar Cabrera",
                formato: "Físico",
                precio: 24.99,
                cantidad: 3
            },
            {
                id: 460,
                titulo: "El hospital de los ahogados",
                autor: "Rafael Cabrera Herrera",
                formato: "Físico",
                precio: 24.5,
                cantidad: 1
            },
            {
                id: 407,
                titulo: "Lecciones sobre la duda",
                autor: "Mateo Esteban Soler",
                formato: "Digital",
                precio: 12.3,
                cantidad: 1
            },
            {
                id: 295,
                titulo: "La galaxia sintética",
                autor: "Rocío Tapia Olmedo",
                formato: "Físico",
                precio: 16.95,
                cantidad: 1
            },
            {
                id: 296,
                titulo: "La espada perdida de Eldoria",
                autor: "Ernesto Núñez Tapia",
                formato: "Digital",
                precio: 14.1,
                cantidad: 1
            }
        ],
        cuponDescuento: "BIENVENIDA15",
        datosEntrega: {
            nombre: "Carlos",
            apellidos: "Porcar Funes",
            telefono: "600 44 55 66",
            calle: "Gran Vía 30, 1.º A",
            ciudad: "Bilbao",
            cp: "48009",
            pais: "España"
        },
        metodoEnvio: "Recogida en tienda",
        subtotal: 142.82,
        envio: 0,
        total: 121.4
    },
    {
        id: 13,
        fecha: "2025-08-13",
        user: {
            id: 1,
            email: "dani3sbe@gmail.com",
            nombre: "Daniel",
            apellidos: "Cuesta Santos"
        },
        books: [
            {
                id: 79,
                titulo: "Una filosofía de la atención",
                autor: "Paula Lozano Bravo",
                formato: "Físico",
                precio: 20.95,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Daniel",
            apellidos: "Cuesta Santos",
            telefono: "600 11 22 33",
            calle: "Calle Mayor 12, 3.º B",
            ciudad: "Madrid",
            cp: "28013",
            pais: "España"
        },
        metodoEnvio: "Express",
        subtotal: 20.95,
        envio: 6.95,
        total: 27.9
    },
    {
        id: 14,
        fecha: "2025-08-28",
        user: {
            id: 22,
            email: "david.cortes@example.com",
            nombre: "David",
            apellidos: "Cortés Méndez"
        },
        books: [
            {
                id: 403,
                titulo: "La campana de la Reconquista",
                autor: "Adriana Uribe Esteban",
                formato: "Digital",
                precio: 15.39,
                cantidad: 1
            },
            {
                id: 353,
                titulo: "El bosque muerto",
                autor: "Sofía Arce Beltrán",
                formato: "Físico",
                precio: 25.5,
                cantidad: 1
            },
            {
                id: 55,
                titulo: "La galaxia del vacío",
                autor: "Emilio Escobar Cabrera",
                formato: "Físico",
                precio: 26.9,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "David",
            apellidos: "Cortés Méndez",
            telefono: "622 33 45 67",
            calle: "Calle Ancha 9, 2.º B",
            ciudad: "León",
            cp: "24003",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 67.79,
        envio: 0,
        total: 67.79
    },
    {
        id: 15,
        fecha: "2025-09-22",
        user: {
            id: 1,
            email: "dani3sbe@gmail.com",
            nombre: "Daniel",
            apellidos: "Cuesta Santos"
        },
        books: [
            {
                id: 122,
                titulo: "La trampa inocente del muelle",
                autor: "Lucía Valverde Cabrera",
                formato: "Digital",
                precio: 9.95,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Daniel",
            apellidos: "Cuesta Santos",
            telefono: "600 11 22 33",
            calle: "Calle Mayor 12, 3.º B",
            ciudad: "Madrid",
            cp: "28013",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 9.95,
        envio: 0,
        total: 9.95
    },
    {
        id: 16,
        fecha: "2025-09-26",
        user: {
            id: 2,
            email: "antonioabadpro@gmail.com",
            nombre: "Antonio Abad",
            apellidos: "Hernández Gálvez"
        },
        books: [
            {
                id: 200,
                titulo: "Elogio de la amistad",
                autor: "Tomás Jiménez Domínguez",
                formato: "Físico",
                precio: 11.99,
                cantidad: 1
            },
            {
                id: 458,
                titulo: "Geografía de las horas",
                autor: "Fernando Robles Bravo",
                formato: "Físico",
                precio: 16.5,
                cantidad: 2
            },
            {
                id: 73,
                titulo: "Nuria Uribe Uribe, memoria de una época",
                autor: "Alba Iglesias Valverde",
                formato: "Digital",
                precio: 9.3,
                cantidad: 1
            },
            {
                id: 385,
                titulo: "El pueblo de los espejos",
                autor: "Tomás Ferrer Beltrán",
                formato: "Físico",
                precio: 9.99,
                cantidad: 3
            }
        ],
        cuponDescuento: "RELATOS10",
        datosEntrega: {
            nombre: "Lucía",
            apellidos: "Martín Pérez",
            telefono: "654 12 89 34",
            calle: "Calle de Alcalá 142, 4.º C",
            ciudad: "Madrid",
            cp: "28009",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 84.26,
        envio: 0,
        total: 75.83
    },
    {
        id: 17,
        fecha: "2025-10-05",
        user: {
            id: 4,
            email: "carlosporcar14@gmail.com",
            nombre: "Carlos",
            apellidos: "Porcar Funes"
        },
        books: [
            {
                id: 102,
                titulo: "El pueblo del olvido",
                autor: "Daniel Jiménez Ortega",
                formato: "Físico",
                precio: 13.95,
                cantidad: 2
            },
            {
                id: 141,
                titulo: "La reina antigua",
                autor: "Rocío Domínguez Delgado",
                formato: "Físico",
                precio: 11.9,
                cantidad: 1
            },
            {
                id: 38,
                titulo: "La ballena que aprendió a volar",
                autor: "Emilio Soler Marín",
                formato: "Físico",
                precio: 9.9,
                cantidad: 2
            },
            {
                id: 370,
                titulo: "El oso que hacía magia con la lluvia",
                autor: "Julia Robles Herrera",
                formato: "Físico",
                precio: 13.9,
                cantidad: 1
            },
            {
                id: 61,
                titulo: "Versos de las horas",
                autor: "Fernando Robles Bravo",
                formato: "Físico",
                precio: 15.5,
                cantidad: 1
            }
        ],
        cuponDescuento: "RELATOS10",
        datosEntrega: {
            nombre: "Carlos",
            apellidos: "Porcar Funes",
            telefono: "600 44 55 66",
            calle: "Gran Vía 30, 1.º A",
            ciudad: "Bilbao",
            cp: "48009",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 89,
        envio: 0,
        total: 80.1
    },
    {
        id: 18,
        fecha: "2025-10-08",
        user: {
            id: 4,
            email: "carlosporcar14@gmail.com",
            nombre: "Carlos",
            apellidos: "Porcar Funes"
        },
        books: [
            {
                id: 181,
                titulo: "La habitación cerrada",
                autor: "Rubén Gallardo Gallardo",
                formato: "Digital",
                precio: 7.1,
                cantidad: 1
            },
            {
                id: 451,
                titulo: "Sonetos de la sal",
                autor: "Teresa Iglesias Campos",
                formato: "Físico",
                precio: 17.9,
                cantidad: 1
            },
            {
                id: 1,
                titulo: "El algoritmo del año 3000",
                autor: "Daniela Domínguez Olmedo",
                formato: "Físico",
                precio: 26.9,
                cantidad: 1
            },
            {
                id: 415,
                titulo: "Elogio de la atención",
                autor: "Álvaro Arce Montero",
                formato: "Físico",
                precio: 23.95,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Carlos",
            apellidos: "Porcar Funes",
            telefono: "600 44 55 66",
            calle: "Gran Vía 30, 1.º A",
            ciudad: "Bilbao",
            cp: "48009",
            pais: "España"
        },
        metodoEnvio: "Recogida en tienda",
        subtotal: 75.85,
        envio: 0,
        total: 75.85
    },
    {
        id: 19,
        fecha: "2025-10-16",
        user: {
            id: 2,
            email: "antonioabadpro@gmail.com",
            nombre: "Antonio Abad",
            apellidos: "Hernández Gálvez"
        },
        books: [
            {
                id: 423,
                titulo: "El hospital del lago negro",
                autor: "Rocío Navarro Martín",
                formato: "Físico",
                precio: 11.5,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Andrés",
            apellidos: "Gómez Lara",
            telefono: "667 45 21 90",
            calle: "Avenida de la Constitución 22, 1.º",
            ciudad: "Sevilla",
            cp: "41004",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 11.5,
        envio: 3.95,
        total: 15.45
    },
    {
        id: 20,
        fecha: "2025-11-01",
        user: {
            id: 3,
            email: "precatala.pesudo@gmail.com",
            nombre: "José",
            apellidos: "Recatala Pesudo"
        },
        books: [
            {
                id: 450,
                titulo: "La memoria errante",
                autor: "Daniela Domínguez Olmedo",
                formato: "Físico",
                precio: 10.5,
                cantidad: 1
            },
            {
                id: 483,
                titulo: "La herencia de la peste",
                autor: "Diego Cortés Domínguez",
                formato: "Físico",
                precio: 17.9,
                cantidad: 1
            },
            {
                id: 60,
                titulo: "La máquina apagada del año 3000",
                autor: "Laura Montero Herrera",
                formato: "Físico",
                precio: 19.99,
                cantidad: 3
            },
            {
                id: 49,
                titulo: "El espejo muerto",
                autor: "Rocío Tapia Ortega",
                formato: "Digital",
                precio: 6.5,
                cantidad: 1
            }
        ],
        cuponDescuento: "LECTOR5",
        datosEntrega: {
            nombre: "José",
            apellidos: "Recatala Pesudo",
            telefono: "600 33 44 55",
            calle: "Avenida del Puerto 45",
            ciudad: "Valencia",
            cp: "46023",
            pais: "España"
        },
        metodoEnvio: "Recogida en tienda",
        subtotal: 94.87,
        envio: 0,
        total: 90.13
    },
    {
        id: 21,
        fecha: "2025-11-14",
        user: {
            id: 20,
            email: "sergio.mendoza@example.com",
            nombre: "Sergio",
            apellidos: "Mendoza Prieto"
        },
        books: [
            {
                id: 10,
                titulo: "Lorenzo Cortés Ortega: entre dos mundos",
                autor: "Mateo Herrera Gallardo",
                formato: "Digital",
                precio: 14.1,
                cantidad: 1
            },
            {
                id: 294,
                titulo: "Memoria de la lluvia",
                autor: "Paula Valverde Uribe",
                formato: "Digital",
                precio: 11.15,
                cantidad: 1
            },
            {
                id: 284,
                titulo: "La luciérnaga que coleccionaba estrellas",
                autor: "Marcos Aguilar Núñez",
                formato: "Físico",
                precio: 11.95,
                cantidad: 2
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Sergio",
            apellidos: "Mendoza Prieto",
            telefono: "620 11 23 45",
            calle: "Calle Estafeta 33, 1.º",
            ciudad: "Pamplona",
            cp: "31001",
            pais: "España"
        },
        metodoEnvio: "Express",
        subtotal: 49.15,
        envio: 6.95,
        total: 56.1
    },
    {
        id: 22,
        fecha: "2025-11-16",
        user: {
            id: 3,
            email: "precatala.pesudo@gmail.com",
            nombre: "José",
            apellidos: "Recatala Pesudo"
        },
        books: [
            {
                id: 364,
                titulo: "El castillo herido del Mediterráneo",
                autor: "Diego Cortés Domínguez",
                formato: "Digital",
                precio: 16.59,
                cantidad: 1
            },
            {
                id: 181,
                titulo: "La habitación cerrada",
                autor: "Rubén Gallardo Gallardo",
                formato: "Digital",
                precio: 7.1,
                cantidad: 1
            },
            {
                id: 405,
                titulo: "El guardián olvidado",
                autor: "Carmen Soler Guerrero",
                formato: "Digital",
                precio: 10.5,
                cantidad: 1
            },
            {
                id: 459,
                titulo: "El hechicero roto",
                autor: "Laura Quintana Esteban",
                formato: "Digital",
                precio: 12.39,
                cantidad: 1
            },
            {
                id: 93,
                titulo: "El archivo artificial del último sol",
                autor: "Emilio Escobar Cabrera",
                formato: "Digital",
                precio: 16.55,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "José",
            apellidos: "Recatala Pesudo",
            telefono: "600 33 44 55",
            calle: "Avenida del Puerto 45",
            ciudad: "Valencia",
            cp: "46023",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 63.13,
        envio: 0,
        total: 63.13
    },
    {
        id: 23,
        fecha: "2025-11-20",
        user: {
            id: 1,
            email: "dani3sbe@gmail.com",
            nombre: "Daniel",
            apellidos: "Cuesta Santos"
        },
        books: [
            {
                id: 149,
                titulo: "La bruja rota",
                autor: "Mateo Arce Navarro",
                formato: "Digital",
                precio: 12.3,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Daniel",
            apellidos: "Cuesta Santos",
            telefono: "600 11 22 33",
            calle: "Calle Mayor 12, 3.º B",
            ciudad: "Madrid",
            cp: "28013",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 12.3,
        envio: 0,
        total: 12.3
    },
    {
        id: 24,
        fecha: "2025-11-24",
        user: {
            id: 1,
            email: "dani3sbe@gmail.com",
            nombre: "Daniel",
            apellidos: "Cuesta Santos"
        },
        books: [
            {
                id: 175,
                titulo: "El archivo errante",
                autor: "Elena Marín Ortega",
                formato: "Digital",
                precio: 6.35,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Daniel",
            apellidos: "Cuesta Santos",
            telefono: "600 11 22 33",
            calle: "Calle Mayor 12, 3.º B",
            ciudad: "Madrid",
            cp: "28013",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 6.35,
        envio: 0,
        total: 6.35
    },
    {
        id: 25,
        fecha: "2025-12-06",
        user: {
            id: 2,
            email: "antonioabadpro@gmail.com",
            nombre: "Antonio Abad",
            apellidos: "Hernández Gálvez"
        },
        books: [
            {
                id: 210,
                titulo: "Geografía de las palabras",
                autor: "Andrés Ferrer Campos",
                formato: "Digital",
                precio: 10.55,
                cantidad: 1
            },
            {
                id: 363,
                titulo: "El expediente del muelle",
                autor: "Sergio Lozano Salinas",
                formato: "Digital",
                precio: 15.95,
                cantidad: 1
            }
        ],
        cuponDescuento: "LECTOR5",
        datosEntrega: {
            nombre: "Andrés",
            apellidos: "Gómez Lara",
            telefono: "667 45 21 90",
            calle: "Avenida de la Constitución 22, 1.º",
            ciudad: "Sevilla",
            cp: "41004",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 26.5,
        envio: 0,
        total: 25.17
    },
    {
        id: 26,
        fecha: "2025-12-15",
        user: {
            id: 1,
            email: "dani3sbe@gmail.com",
            nombre: "Daniel",
            apellidos: "Cuesta Santos"
        },
        books: [
            {
                id: 133,
                titulo: "El castillo perdido",
                autor: "Adriana Cabrera Ortega",
                formato: "Físico",
                precio: 11.5,
                cantidad: 1
            },
            {
                id: 334,
                titulo: "La corona eterna",
                autor: "Laura Quintana Esteban",
                formato: "Físico",
                precio: 13.5,
                cantidad: 3
            },
            {
                id: 332,
                titulo: "La bruja de cristal",
                autor: "Mateo Arce Navarro",
                formato: "Digital",
                precio: 16.1,
                cantidad: 1
            },
            {
                id: 374,
                titulo: "La sombra de cristal",
                autor: "Ernesto Valverde Delgado",
                formato: "Digital",
                precio: 7.55,
                cantidad: 1
            },
            {
                id: 116,
                titulo: "El veredicto roto",
                autor: "Sergio Lozano Salinas",
                formato: "Físico",
                precio: 10.95,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Daniel",
            apellidos: "Cuesta Santos",
            telefono: "600 11 22 33",
            calle: "Calle Mayor 12, 3.º B",
            ciudad: "Madrid",
            cp: "28013",
            pais: "España"
        },
        metodoEnvio: "Express",
        subtotal: 86.6,
        envio: 6.95,
        total: 93.55
    },
    {
        id: 27,
        fecha: "2025-12-21",
        user: {
            id: 13,
            email: "carmen.serrano@example.com",
            nombre: "Carmen",
            apellidos: "Serrano Gil"
        },
        books: [
            {
                id: 243,
                titulo: "Versos del viento",
                autor: "Ramón Núñez Navarro",
                formato: "Digital",
                precio: 9.3,
                cantidad: 1
            },
            {
                id: 492,
                titulo: "El visitante abandonado",
                autor: "Rocío Navarro Martín",
                formato: "Físico",
                precio: 24.95,
                cantidad: 1
            },
            {
                id: 406,
                titulo: "La nube que se fue de vacaciones",
                autor: "Mateo Guerrero Campos",
                formato: "Físico",
                precio: 12.5,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Carmen",
            apellidos: "Serrano Gil",
            telefono: "613 34 56 78",
            calle: "Gran Vía Escultor Francisco Salzillo 14",
            ciudad: "Murcia",
            cp: "30004",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 46.75,
        envio: 0,
        total: 46.75
    },
    {
        id: 28,
        fecha: "2026-01-17",
        user: {
            id: 7,
            email: "elena.moreno@example.com",
            nombre: "Elena",
            apellidos: "Moreno Cabrera"
        },
        books: [
            {
                id: 90,
                titulo: "La espada antigua",
                autor: "Adriana Cabrera Ortega",
                formato: "Digital",
                precio: 6.99,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Elena",
            apellidos: "Moreno Cabrera",
            telefono: "600 77 88 99",
            calle: "Calle Larios 17",
            ciudad: "Málaga",
            cp: "29005",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 6.99,
        envio: 0,
        total: 6.99
    },
    {
        id: 29,
        fecha: "2026-02-22",
        user: {
            id: 2,
            email: "antonioabadpro@gmail.com",
            nombre: "Antonio Abad",
            apellidos: "Hernández Gálvez"
        },
        books: [
            {
                id: 411,
                titulo: "El dragón que no quería dormir",
                autor: "Adriana Iglesias Fuentes",
                formato: "Físico",
                precio: 14.99,
                cantidad: 1
            },
            {
                id: 367,
                titulo: "La nube que hacía magia con la lluvia",
                autor: "Adriana Iglesias Fuentes",
                formato: "Físico",
                precio: 6.99,
                cantidad: 2
            },
            {
                id: 220,
                titulo: "Contra la amistad",
                autor: "Álvaro Arce Montero",
                formato: "Físico",
                precio: 24.5,
                cantidad: 3
            },
            {
                id: 342,
                titulo: "Geografía de la casa vacía",
                autor: "Gonzalo Cabrera Lozano",
                formato: "Digital",
                precio: 11.1,
                cantidad: 1
            },
            {
                id: 301,
                titulo: "La civilización infinita",
                autor: "Laura Montero Herrera",
                formato: "Digital",
                precio: 9.39,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Antonio Abad",
            apellidos: "Hernández Gálvez",
            telefono: "600 22 33 44",
            calle: "Calle Sierpes 8",
            ciudad: "Sevilla",
            cp: "41004",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 122.96,
        envio: 0,
        total: 122.96
    },
    {
        id: 30,
        fecha: "2026-03-11",
        user: {
            id: 1,
            email: "dani3sbe@gmail.com",
            nombre: "Daniel",
            apellidos: "Cuesta Santos"
        },
        books: [
            {
                id: 467,
                titulo: "Ensayo sobre el tiempo libre",
                autor: "Andrés Quintana Escobar",
                formato: "Digital",
                precio: 7.55,
                cantidad: 1
            },
            {
                id: 99,
                titulo: "Geografía de la luz de abril",
                autor: "Gonzalo Cabrera Lozano",
                formato: "Físico",
                precio: 8.5,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Daniel",
            apellidos: "Cuesta Santos",
            telefono: "600 11 22 33",
            calle: "Calle Mayor 12, 3.º B",
            ciudad: "Madrid",
            cp: "28013",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 16.05,
        envio: 3.95,
        total: 20
    },
    {
        id: 31,
        fecha: "2026-03-12",
        user: {
            id: 48,
            email: "roberto.leon@example.com",
            nombre: "Roberto",
            apellidos: "León Ibáñez"
        },
        books: [
            {
                id: 478,
                titulo: "El oráculo olvidado del norte",
                autor: "Javier Valverde Esteban",
                formato: "Físico",
                precio: 25.99,
                cantidad: 1
            },
            {
                id: 119,
                titulo: "El androide helado",
                autor: "Tomás Valverde Montero",
                formato: "Físico",
                precio: 10.95,
                cantidad: 3
            },
            {
                id: 474,
                titulo: "La ventana perfecta",
                autor: "Lucía Rojas Esteban",
                formato: "Físico",
                precio: 14.9,
                cantidad: 1
            },
            {
                id: 409,
                titulo: "Elogio del error",
                autor: "Javier Delgado Tapia",
                formato: "Físico",
                precio: 21.5,
                cantidad: 3
            },
            {
                id: 197,
                titulo: "Lecciones sobre la soledad",
                autor: "Teresa Cortés Ibáñez",
                formato: "Digital",
                precio: 6.5,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Roberto",
            apellidos: "León Ibáñez",
            telefono: "648 24 35 46",
            calle: "Calle del Paseo 20, 3.º C",
            ciudad: "Ourense",
            cp: "32003",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 144.74,
        envio: 0,
        total: 144.74
    },
    {
        id: 32,
        fecha: "2026-03-16",
        user: {
            id: 26,
            email: "alvaro.nunez@example.com",
            nombre: "Álvaro",
            apellidos: "Núñez Santana"
        },
        books: [
            {
                id: 329,
                titulo: "El testigo de la frontera",
                autor: "Sergio Lozano Salinas",
                formato: "Digital",
                precio: 15.95,
                cantidad: 1
            },
            {
                id: 22,
                titulo: "La espada de los Austrias",
                autor: "Inés Medina Arce",
                formato: "Digital",
                precio: 9.99,
                cantidad: 1
            },
            {
                id: 145,
                titulo: "La habitación helada",
                autor: "Irene Núñez Herrera",
                formato: "Digital",
                precio: 14.75,
                cantidad: 1
            },
            {
                id: 312,
                titulo: "La casa eterna",
                autor: "Lucía Rojas Esteban",
                formato: "Digital",
                precio: 12.5,
                cantidad: 1
            }
        ],
        cuponDescuento: "LECTOR5",
        datosEntrega: {
            nombre: "María",
            apellidos: "Vidal Serrano",
            telefono: "678 90 12 45",
            calle: "Carrer de Balmes 190, 2.º 1.ª",
            ciudad: "Barcelona",
            cp: "08006",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 53.19,
        envio: 0,
        total: 50.53
    },
    {
        id: 33,
        fecha: "2026-03-28",
        user: {
            id: 33,
            email: "marina.benitez@example.com",
            nombre: "Marina",
            apellidos: "Benítez Roldán"
        },
        books: [
            {
                id: 217,
                titulo: "La máquina helada de Ganímedes",
                autor: "Rocío Tapia Olmedo",
                formato: "Digital",
                precio: 16.55,
                cantidad: 1
            },
            {
                id: 353,
                titulo: "El bosque muerto",
                autor: "Sofía Arce Beltrán",
                formato: "Físico",
                precio: 25.5,
                cantidad: 1
            },
            {
                id: 87,
                titulo: "La playa perfecta en Venecia",
                autor: "Irene Lozano Esteban",
                formato: "Físico",
                precio: 23.99,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Marina",
            apellidos: "Benítez Roldán",
            telefono: "633 54 65 76",
            calle: "Paseo de Almería 31, 4.º B",
            ciudad: "Almería",
            cp: "04001",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 66.04,
        envio: 0,
        total: 66.04
    },
    {
        id: 34,
        fecha: "2026-03-30",
        user: {
            id: 3,
            email: "precatala.pesudo@gmail.com",
            nombre: "José",
            apellidos: "Recatala Pesudo"
        },
        books: [
            {
                id: 211,
                titulo: "El puente del Camino de Santiago",
                autor: "Inés Medina Arce",
                formato: "Físico",
                precio: 14.95,
                cantidad: 2
            }
        ],
        cuponDescuento: "RELATOS10",
        datosEntrega: {
            nombre: "José",
            apellidos: "Recatala Pesudo",
            telefono: "600 33 44 55",
            calle: "Avenida del Puerto 45",
            ciudad: "Valencia",
            cp: "46023",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 29.9,
        envio: 3.95,
        total: 30.86
    },
    {
        id: 35,
        fecha: "2026-04-03",
        user: {
            id: 39,
            email: "rocio.gimenez@example.com",
            nombre: "Rocío",
            apellidos: "Giménez Soto"
        },
        books: [
            {
                id: 243,
                titulo: "Versos del viento",
                autor: "Ramón Núñez Navarro",
                formato: "Digital",
                precio: 9.3,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Rocío",
            apellidos: "Giménez Soto",
            telefono: "639 25 36 47",
            calle: "Calle Real 16, 2.º A",
            ciudad: "Segovia",
            cp: "40001",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 9.3,
        envio: 0,
        total: 9.3
    },
    {
        id: 36,
        fecha: "2026-04-11",
        user: {
            id: 4,
            email: "carlosporcar14@gmail.com",
            nombre: "Carlos",
            apellidos: "Porcar Funes"
        },
        books: [
            {
                id: 109,
                titulo: "La carta en la costa",
                autor: "Lucía Rojas Esteban",
                formato: "Digital",
                precio: 13.7,
                cantidad: 1
            },
            {
                id: 26,
                titulo: "La torre legendaria",
                autor: "Inés Robles Ortega",
                formato: "Físico",
                precio: 13.9,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Carlos",
            apellidos: "Porcar Funes",
            telefono: "600 44 55 66",
            calle: "Gran Vía 30, 1.º A",
            ciudad: "Bilbao",
            cp: "48009",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 27.6,
        envio: 3.95,
        total: 31.55
    },
    {
        id: 37,
        fecha: "2026-04-20",
        user: {
            id: 16,
            email: "adrian.blanco@example.com",
            nombre: "Adrián",
            apellidos: "Blanco Domínguez"
        },
        books: [
            {
                id: 15,
                titulo: "La espada oculta de Granada",
                autor: "Adriana Cabrera Ortega",
                formato: "Digital",
                precio: 8.15,
                cantidad: 1
            },
            {
                id: 258,
                titulo: "El sótano vacío",
                autor: "Rubén Gallardo Gallardo",
                formato: "Digital",
                precio: 15.99,
                cantidad: 1
            }
        ],
        cuponDescuento: "BIENVENIDA15",
        datosEntrega: {
            nombre: "Adrián",
            apellidos: "Blanco Domínguez",
            telefono: "616 67 89 01",
            calle: "Calle Triana 41, 2.º",
            ciudad: "Las Palmas de Gran Canaria",
            cp: "35002",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 24.14,
        envio: 0,
        total: 20.52
    },
    {
        id: 38,
        fecha: "2026-04-24",
        user: {
            id: 11,
            email: "lucia.navarro@example.com",
            nombre: "Lucía",
            apellidos: "Navarro Ruiz"
        },
        books: [
            {
                id: 274,
                titulo: "La mansión de los espejos",
                autor: "Rubén Gallardo Gallardo",
                formato: "Digital",
                precio: 10.59,
                cantidad: 1
            },
            {
                id: 382,
                titulo: "Ensayo sobre la incertidumbre",
                autor: "Teresa Cortés Ibáñez",
                formato: "Digital",
                precio: 8.19,
                cantidad: 1
            }
        ],
        cuponDescuento: "BIENVENIDA15",
        datosEntrega: {
            nombre: "Lucía",
            apellidos: "Navarro Ruiz",
            telefono: "611 12 34 56",
            calle: "Calle Uría 24, 4.º D",
            ciudad: "Oviedo",
            cp: "33003",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 18.78,
        envio: 0,
        total: 15.96
    },
    {
        id: 39,
        fecha: "2026-04-25",
        user: {
            id: 42,
            email: "fernando.morales@example.com",
            nombre: "Fernando",
            apellidos: "Morales Durán"
        },
        books: [
            {
                id: 427,
                titulo: "El reino dormido",
                autor: "Inés Robles Ortega",
                formato: "Físico",
                precio: 18.99,
                cantidad: 1
            },
            {
                id: 150,
                titulo: "El dragón que perdió su sombra",
                autor: "Mateo Guerrero Campos",
                formato: "Digital",
                precio: 5.75,
                cantidad: 1
            },
            {
                id: 362,
                titulo: "La huella de la frontera",
                autor: "Lucía Valverde Cabrera",
                formato: "Físico",
                precio: 17.5,
                cantidad: 1
            },
            {
                id: 324,
                titulo: "El abrazo secreto",
                autor: "Andrés Ferrer Vidal",
                formato: "Digital",
                precio: 9.5,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Fernando",
            apellidos: "Morales Durán",
            telefono: "642 58 69 70",
            calle: "Calle Mayor 39, 3.º C",
            ciudad: "Palencia",
            cp: "34001",
            pais: "España"
        },
        metodoEnvio: "Express",
        subtotal: 51.74,
        envio: 6.95,
        total: 58.69
    },
    {
        id: 40,
        fecha: "2026-05-06",
        user: {
            id: 30,
            email: "ivan.soler@example.com",
            nombre: "Iván",
            apellidos: "Soler Bravo"
        },
        books: [
            {
                id: 205,
                titulo: "El cronista herido",
                autor: "Lucía Olmedo Valverde",
                formato: "Físico",
                precio: 18.9,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Andrés",
            apellidos: "Gómez Lara",
            telefono: "667 45 21 90",
            calle: "Avenida de la Constitución 22, 1.º",
            ciudad: "Sevilla",
            cp: "41004",
            pais: "España"
        },
        metodoEnvio: "Express",
        subtotal: 18.9,
        envio: 6.95,
        total: 25.85
    },
    {
        id: 41,
        fecha: "2026-05-09",
        user: {
            id: 36,
            email: "victor.lorenzo@example.com",
            nombre: "Víctor",
            apellidos: "Lorenzo Sáez"
        },
        books: [
            {
                id: 419,
                titulo: "El zorro que se fue de vacaciones",
                autor: "Irene Medina Iglesias",
                formato: "Físico",
                precio: 12.99,
                cantidad: 2
            }
        ],
        cuponDescuento: "RELATOS10",
        datosEntrega: {
            nombre: "Víctor",
            apellidos: "Lorenzo Sáez",
            telefono: "636 87 98 09",
            calle: "Calle Menacho 28, 2.º C",
            ciudad: "Badajoz",
            cp: "06001",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 25.98,
        envio: 3.95,
        total: 27.33
    },
    {
        id: 42,
        fecha: "2026-05-09",
        user: {
            id: 45,
            email: "raquel.ortiz@example.com",
            nombre: "Raquel",
            apellidos: "Ortiz Mendoza"
        },
        books: [
            {
                id: 85,
                titulo: "Beatriz Aguilar Olmedo: una vida",
                autor: "Alba Iglesias Valverde",
                formato: "Físico",
                precio: 24.9,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Raquel",
            apellidos: "Ortiz Mendoza",
            telefono: "645 81 92 03",
            calle: "Calle El Collado 34, 3.º B",
            ciudad: "Soria",
            cp: "42002",
            pais: "España"
        },
        metodoEnvio: "Recogida en tienda",
        subtotal: 24.9,
        envio: 0,
        total: 24.9
    },
    {
        id: 43,
        fecha: "2026-05-10",
        user: {
            id: 28,
            email: "ruben.fuentes@example.com",
            nombre: "Rubén",
            apellidos: "Fuentes Campos"
        },
        books: [
            {
                id: 186,
                titulo: "El huésped vacío de los ahogados",
                autor: "Rafael Cabrera Herrera",
                formato: "Digital",
                precio: 7.1,
                cantidad: 1
            },
            {
                id: 247,
                titulo: "La corona olvidada",
                autor: "Rocío Domínguez Delgado",
                formato: "Físico",
                precio: 23.99,
                cantidad: 2
            },
            {
                id: 491,
                titulo: "El cuervo eterno",
                autor: "Laura Quintana Esteban",
                formato: "Digital",
                precio: 8.1,
                cantidad: 1
            },
            {
                id: 161,
                titulo: "El planeta helado",
                autor: "Elena Guerrero Fuentes",
                formato: "Digital",
                precio: 15.95,
                cantidad: 1
            }
        ],
        cuponDescuento: "RELATOS10",
        datosEntrega: {
            nombre: "Lucía",
            apellidos: "Martín Pérez",
            telefono: "654 12 89 34",
            calle: "Calle de Alcalá 142, 4.º C",
            ciudad: "Madrid",
            cp: "28009",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 79.13,
        envio: 0,
        total: 71.22
    },
    {
        id: 44,
        fecha: "2026-06-01",
        user: {
            id: 15,
            email: "paula.ramos@example.com",
            nombre: "Paula",
            apellidos: "Ramos Jiménez"
        },
        books: [
            {
                id: 378,
                titulo: "Ensayo sobre el trabajo",
                autor: "Íñigo Cortés Ibáñez",
                formato: "Físico",
                precio: 13.9,
                cantidad: 1
            },
            {
                id: 140,
                titulo: "Rafael Martín Núñez: entre dos mundos",
                autor: "Hugo Rojas Delgado",
                formato: "Físico",
                precio: 21.9,
                cantidad: 1
            },
            {
                id: 190,
                titulo: "El androide errante",
                autor: "Elena Guerrero Fuentes",
                formato: "Digital",
                precio: 14.79,
                cantidad: 1
            },
            {
                id: 352,
                titulo: "La luciérnaga que encontró un mapa",
                autor: "Lucía Robles Fuentes",
                formato: "Físico",
                precio: 6.99,
                cantidad: 3
            },
            {
                id: 344,
                titulo: "La espada herida",
                autor: "Carmen Cabrera Beltrán",
                formato: "Físico",
                precio: 9.95,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Paula",
            apellidos: "Ramos Jiménez",
            telefono: "615 56 78 90",
            calle: "Paseo de Zorrilla 38, 5.º C",
            ciudad: "Valladolid",
            cp: "47006",
            pais: "España"
        },
        metodoEnvio: "Express",
        subtotal: 81.51,
        envio: 6.95,
        total: 88.46
    },
    {
        id: 45,
        fecha: "2026-06-04",
        user: {
            id: 5,
            email: "marta.diaz@example.com",
            nombre: "Marta",
            apellidos: "Díaz Herrera"
        },
        books: [
            {
                id: 470,
                titulo: "Elogio de la belleza",
                autor: "Tomás Jiménez Domínguez",
                formato: "Físico",
                precio: 24.99,
                cantidad: 1
            }
        ],
        cuponDescuento: "ENVIOGRATIS",
        datosEntrega: {
            nombre: "Marta",
            apellidos: "Díaz Herrera",
            telefono: "600 55 66 77",
            calle: "Calle de la Paz 5",
            ciudad: "Zaragoza",
            cp: "50003",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 24.99,
        envio: 0,
        total: 24.99
    },
    {
        id: 46,
        fecha: "2026-07-13",
        user: {
            id: 3,
            email: "precatala.pesudo@gmail.com",
            nombre: "José",
            apellidos: "Recatala Pesudo"
        },
        books: [
            {
                id: 296,
                titulo: "La espada perdida de Eldoria",
                autor: "Ernesto Núñez Tapia",
                formato: "Digital",
                precio: 14.1,
                cantidad: 1
            }
        ],
        cuponDescuento: "BIENVENIDA15",
        datosEntrega: {
            nombre: "José",
            apellidos: "Recatala Pesudo",
            telefono: "600 33 44 55",
            calle: "Avenida del Puerto 45",
            ciudad: "Valencia",
            cp: "46023",
            pais: "España"
        },
        metodoEnvio: "Digital",
        subtotal: 14.1,
        envio: 0,
        total: 11.99
    },
    {
        id: 47,
        fecha: "2026-07-13",
        user: {
            id: 3,
            email: "precatala.pesudo@gmail.com",
            nombre: "José",
            apellidos: "Recatala Pesudo"
        },
        books: [
            {
                id: 234,
                titulo: "La boda entre libros",
                autor: "Ernesto Cortés Arce",
                formato: "Físico",
                precio: 16.95,
                cantidad: 1
            }
        ],
        cuponDescuento: "BIENVENIDA15",
        datosEntrega: {
            nombre: "Lucía",
            apellidos: "Martín Pérez",
            telefono: "654 12 89 34",
            calle: "Calle de Alcalá 142, 4.º C",
            ciudad: "Madrid",
            cp: "28009",
            pais: "España"
        },
        metodoEnvio: "Estándar",
        subtotal: 16.95,
        envio: 3.95,
        total: 18.36
    },
    {
        id: 48,
        fecha: "2026-07-15",
        user: {
            id: 24,
            email: "marcos.herrera@example.com",
            nombre: "Marcos",
            apellidos: "Herrera León"
        },
        books: [
            {
                id: 469,
                titulo: "La frecuencia olvidada",
                autor: "Tomás Valverde Montero",
                formato: "Físico",
                precio: 10.9,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Marcos",
            apellidos: "Herrera León",
            telefono: "624 55 67 89",
            calle: "Calle Cruz Conde 11, 4.º A",
            ciudad: "Córdoba",
            cp: "14008",
            pais: "España"
        },
        metodoEnvio: "Express",
        subtotal: 10.9,
        envio: 6.95,
        total: 17.85
    },
    {
        id: 49,
        fecha: "2026-08-04",
        user: {
            id: 8,
            email: "diego.castro@example.com",
            nombre: "Diego",
            apellidos: "Castro Medina"
        },
        books: [
            {
                id: 287,
                titulo: "La órbita errante",
                autor: "Emilio Escobar Cabrera",
                formato: "Físico",
                precio: 16.5,
                cantidad: 1
            },
            {
                id: 66,
                titulo: "El pingüino que coleccionaba estrellas",
                autor: "Adriana Iglesias Fuentes",
                formato: "Físico",
                precio: 8.99,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Diego",
            apellidos: "Castro Medina",
            telefono: "600 88 99 00",
            calle: "Paseo de Gracia 76, 2.º",
            ciudad: "Barcelona",
            cp: "08008",
            pais: "España"
        },
        metodoEnvio: "Express",
        subtotal: 25.49,
        envio: 6.95,
        total: 32.44
    },
    {
        id: 50,
        fecha: "2026-09-17",
        user: {
            id: 50,
            email: "alberto.pascual@example.com",
            nombre: "Alberto",
            apellidos: "Pascual Domínguez"
        },
        books: [
            {
                id: 308,
                titulo: "Vida de Andrés Navarro Jiménez",
                autor: "Javier Robles Vidal",
                formato: "Digital",
                precio: 8.15,
                cantidad: 1
            },
            {
                id: 71,
                titulo: "Breve historia de la curiosidad",
                autor: "Teresa Cortés Ibáñez",
                formato: "Físico",
                precio: 22.95,
                cantidad: 1
            },
            {
                id: 18,
                titulo: "El bastón de la luna roja",
                autor: "Laura Quintana Esteban",
                formato: "Físico",
                precio: 13.9,
                cantidad: 1
            },
            {
                id: 258,
                titulo: "El sótano vacío",
                autor: "Rubén Gallardo Gallardo",
                formato: "Digital",
                precio: 15.99,
                cantidad: 1
            }
        ],
        cuponDescuento: null,
        datosEntrega: {
            nombre: "Alberto",
            apellidos: "Pascual Domínguez",
            telefono: "650 46 57 68",
            calle: "Calle Serrano 84, 5.º A",
            ciudad: "Madrid",
            cp: "28006",
            pais: "España"
        },
        metodoEnvio: "Express",
        subtotal: 60.99,
        envio: 6.95,
        total: 67.94
    }
];
