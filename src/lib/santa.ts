export const MAX_LONGITUD_CARTA = 500;
const MAX_CARTAS_RECIENTES = 30;

export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaGuardada extends CartaInput {
  id: string;
  respuesta: string;
  creadaEn: string;
}

type PlantillaRespuesta = (datos: CartaInput) => string;

const PLANTILLAS_RESPUESTA: PlantillaRespuesta[] = [
  ({ nombre, ciudad }) =>
    `Querido/a ${nombre},

¡Jo, jo, jo! Muchas gracias por tu hermosa carta enviada desde ${ciudad}. Esta mañana, mientras nevaba suavemente sobre el taller, los elfos la colocaron en mi escritorio junto a una taza de chocolate caliente.

Rodolfo ya está lustrando su nariz roja y revisando la ruta hacia ${ciudad} para que el trineo no se pierda ni un solo detalle esta Navidad. Sigue llenando tu hogar de alegría, cariño y buenos deseos.

Con todo mi afecto desde el Polo Norte,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `Estimado/a ${nombre} en ${ciudad},

¡Qué alegría tan grande recibir tu carta! Te agradezco de corazón que hayas compartido tus palabras conmigo. En cuanto llegó al buzón central del Polo Norte, mis elfos la leyeron con una enorme sonrisa y la guardaron en el libro dorado de ${ciudad}.

El trineo ya está casi listo, y Rodolfo lidera los ensayos nocturnos bajo la aurora boreal. No olvides dejar un poco de ilusión bajo el árbol; nosotros haremos el resto.

Un abrazo cálido y navideño,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `¡Hola, ${nombre}!

Gracias por escribirme desde ${ciudad}. Tu carta iluminó nuestro taller incluso más que las guirnaldas de la plaza central. Los elfos se pusieron tan contentos al leerla que empezaron a cantar villancicos mientras envolvían los paquetes.

Ten por seguro que ${ciudad} está marcada con una estrella dorada en el mapa del trineo, y Rodolfo ya practica su mejor vuelo para llegar puntual en Nochebuena.

Con mucho cariño y magia navideña,
Santa Claus`,

  ({ nombre, ciudad }) =>
    `Querido/a ${nombre},

Recibí tu carta desde ${ciudad} y quiero agradecerte sinceramente por el tiempo y el cariño que pusiste en cada línea. Aquí en el Polo Norte, los elfos trabajan sin descanso entre lazos rojos y papel de regalo, pero siempre hacemos una pausa para leer mensajes tan especiales como el tuyo.

Mientras preparo el trineo y Rodolfo se asegura de que todas las campanillas suenen afinadas, te envío mis mejores deseos de paz, salud y momentos inolvidables en ${ciudad}.

¡Feliz Navidad!
Santa Claus`,
];

/**
 * Genera la respuesta de Santa a partir de los datos de la carta.
 *
 * Diseñada como una función asíncrona desacoplada para poder reemplazar
 * fácilmente las plantillas locales por una llamada a un modelo de IA
 * en el futuro sin modificar los endpoints ni la interfaz.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: CartaInput): Promise<string> {
  const indice = Math.floor(Math.random() * PLANTILLAS_RESPUESTA.length);
  const plantilla = PLANTILLAS_RESPUESTA[indice];
  return plantilla({ nombre, ciudad, carta });
}

declare global {
  // eslint-disable-next-line no-var
  var __santaCartasStore: CartaGuardada[] | undefined;
}

function obtenerAlmacen(): CartaGuardada[] {
  if (!globalThis.__santaCartasStore) {
    globalThis.__santaCartasStore = [];
  }
  return globalThis.__santaCartasStore;
}

/**
 * Guarda una nueva carta con su respuesta en la lista en memoria del servidor.
 */
export function guardarCarta(
  datos: Omit<CartaGuardada, "id" | "creadaEn">
): CartaGuardada {
  const almacen = obtenerAlmacen();
  const nuevaCarta: CartaGuardada = {
    id: crypto.randomUUID(),
    ...datos,
    creadaEn: new Date().toISOString(),
  };

  almacen.unshift(nuevaCarta);
  if (almacen.length > MAX_CARTAS_RECIENTES) {
    almacen.length = MAX_CARTAS_RECIENTES;
  }

  return nuevaCarta;
}

/**
 * Devuelve la lista de cartas recientes ordenadas de la más nueva a la más antigua.
 */
export function obtenerCartasRecientes(): CartaGuardada[] {
  return [...obtenerAlmacen()];
}
