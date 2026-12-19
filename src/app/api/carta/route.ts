import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";
import {
  MAX_LONGITUD_CARTA,
  guardarCarta,
  obtenerCartasRecientes,
} from "@/lib/santa";
import { guardarCartaEnFirestore } from "@/lib/firestore";

const MODEL_ID = "gemini-3.8-flash";
const PROJECT_ID = "gdp-event-psbrtr";
const LOCATION = "global";

const ai = new GoogleGenAI({
  vertexai: true,
  project: PROJECT_ID,
  location: LOCATION,
});

export async function GET() {
  const cartas = obtenerCartasRecientes();
  return NextResponse.json({ cartas }, { status: 200 });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "El cuerpo de la solicitud debe ser JSON válido." },
      { status: 400 }
    );
  }

  if (typeof body !== "object" || body === null) {
    return NextResponse.json(
      { error: "Datos de carta inválidos." },
      { status: 400 }
    );
  }

  const { nombre, ciudad, carta } = body as Record<string, unknown>;

  const nombreLimpio = typeof nombre === "string" ? nombre.trim() : "";
  const ciudadLimpia = typeof ciudad === "string" ? ciudad.trim() : "";
  const cartaLimpia = typeof carta === "string" ? carta.trim() : "";

  if (!nombreLimpio || !ciudadLimpia || !cartaLimpia) {
    return NextResponse.json(
      {
        error:
          "Por favor completa tu nombre, tu ciudad y tu carta para Santa.",
      },
      { status: 400 }
    );
  }

  if (cartaLimpia.length > MAX_LONGITUD_CARTA) {
    return NextResponse.json(
      {
        error: `Tu carta no puede superar los ${MAX_LONGITUD_CARTA} caracteres.`,
      },
      { status: 400 }
    );
  }

  let respuesta: string;
  try {
    const result = await ai.models.generateContent({
      model: MODEL_ID,
      config: {
        systemInstruction:
          "Eres Santa Claus respondiendo cartas desde el Polo Norte en español. Escribe una postal navideña sarcastica, alegre con humor negro, ironica y personalizada que mencione el nombre de quien escribe, su ciudad y detalles específicos de su carta. Usa un tono divertido, envolvente y festivo pero con sacrasmo aunque se debe notar cariño (como los elfos, Rodolfo y el trineo), sin markdown ni encabezados, y despídete como Santa Claus.",
      },
      contents: `Nombre: ${nombreLimpio}\nCiudad: ${ciudadLimpia}\nCarta:\n${cartaLimpia}`,
    });

    const texto = result.text?.trim();
    if (!texto) {
      return NextResponse.json(
        {
          error:
            "Santa no pudo terminar de escribir la respuesta. Intenta nuevamente.",
        },
        { status: 502 }
      );
    }
    respuesta = texto;
  } catch (error) {
    console.error("Error al generar respuesta de Santa con Vertex AI:", error);
    return NextResponse.json(
      {
        error:
          "Los elfos tuvieron un problema al contactar al taller de Santa. Intenta de nuevo en un momento.",
      },
      { status: 502 }
    );
  }

  const registro = guardarCarta({
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    carta: cartaLimpia,
    respuesta,
  });

  const nivelEspirituNavideno = Math.floor(Math.random() * 10) + 1;

  try {
    await guardarCartaEnFirestore({
      nombre: nombreLimpio,
      ciudad: ciudadLimpia,
      carta: cartaLimpia,
      respuesta,
      nivel_espiritu_navideno: nivelEspirituNavideno,
    });
  } catch (error) {
    console.error("Error al guardar la carta en Firestore:", error);
  }

  return NextResponse.json(
    {
      carta: { ...registro, nivel_espiritu_navideno: nivelEspirituNavideno },
      respuesta: registro.respuesta,
    },
    { status: 201 }
  );
}
