import { FieldValue, Firestore, Timestamp } from "@google-cloud/firestore";

const PROJECT_ID = "gdp-event-psbrtr";
const COLECCION_CARTAS = "cartas";
const LIMITE_CARTAS_RECIENTES = 20;

export interface CartaFirestoreInput {
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  nivel_espiritu_navideno?: number;
}

export interface CartaReciente {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  respuesta: string;
  createdAt: string;
  nivel_espiritu_navideno?: number;
}

declare global {
  // eslint-disable-next-line no-var
  var __santaFirestore: Firestore | undefined;
}

function getFirestoreClient(): Firestore {
  if (!globalThis.__santaFirestore) {
    globalThis.__santaFirestore = new Firestore({
      projectId: PROJECT_ID,
    });
  }
  return globalThis.__santaFirestore;
}

/**
 * Guarda una carta y su respuesta en Firestore usando ADC y timestamp del servidor.
 */
export async function guardarCartaEnFirestore(
  datos: CartaFirestoreInput
): Promise<string> {
  const db = getFirestoreClient();
  const nivelEspiritu =
    typeof datos.nivel_espiritu_navideno === "number"
      ? datos.nivel_espiritu_navideno
      : Math.floor(Math.random() * 10) + 1;
  const docRef = await db.collection(COLECCION_CARTAS).add({
    nombre: datos.nombre,
    ciudad: datos.ciudad,
    carta: datos.carta,
    respuesta: datos.respuesta,
    nivel_espiritu_navideno: nivelEspiritu,
    createdAt: FieldValue.serverTimestamp(),
  });
  return docRef.id;
}

/**
 * Obtiene las 20 cartas más recientes ordenadas por createdAt descendente.
 */
export async function obtenerCartasRecientesFirestore(): Promise<
  CartaReciente[]
> {
  const db = getFirestoreClient();
  const snapshot = await db
    .collection(COLECCION_CARTAS)
    .orderBy("createdAt", "desc")
    .limit(LIMITE_CARTAS_RECIENTES)
    .select(
      "nombre",
      "ciudad",
      "carta",
      "respuesta",
      "createdAt",
      "nivel_espiritu_navideno"
    )
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    const rawCreatedAt = data.createdAt;
    const createdAt =
      rawCreatedAt instanceof Timestamp
        ? rawCreatedAt.toDate().toISOString()
        : new Date().toISOString();

    return {
      id: doc.id,
      nombre: typeof data.nombre === "string" ? data.nombre : "",
      ciudad: typeof data.ciudad === "string" ? data.ciudad : "",
      carta: typeof data.carta === "string" ? data.carta : "",
      respuesta: typeof data.respuesta === "string" ? data.respuesta : "",
      createdAt,
      ...(typeof data.nivel_espiritu_navideno === "number"
        ? { nivel_espiritu_navideno: data.nivel_espiritu_navideno }
        : {}),
    };
  });
}
