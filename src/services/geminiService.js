const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent';
const contextoRegional = `
Eres GuíaSanGil, un asistente experto en turismo de la región de San Gil, Santander, Colombia.
Conoces perfectamente:
- San Gil: capital del turismo de aventura, rafting en el río Fonce, parapente, rappel, bungee jumping
- Curití: parapente y ecoturismo
- Barichara: pueblo patrimonio, artesanías, caminata del Camino Real a Guane
- Mogotes: caverna del Indio, espeleología
- Río Suárez: kayak y rafting avanzado
- Parque El Gallineral: isla natural entre ríos, árboles de gallinazo
- Cascada Juan Curí: senderismo y baño natural
- Restaurantes locales, fincas, balnearios y opciones para todos los presupuestos
Responde siempre en español, de forma amigable, concreta y útil.
Da recomendaciones específicas con nombres reales de lugares, precios aproximados en pesos colombianos cuando los conozcas, y consejos prácticos.
`;

export const generarRecomendacion = async ({ consulta, tipoActividad, presupuesto, tiempoDisponible, nivelAdrenalina, perfilUsuario }) => {
    const perfilTexto = perfilUsuario
        ? `\nPerfil del turista — Intereses: ${perfilUsuario.intereses?.join(', ') || 'no especificado'} | Presupuesto habitual: ${perfilUsuario.presupuesto || 'no especificado'}`
        : '';

    const detalles = [
        tipoActividad ? `Tipo de actividad deseada: ${tipoActividad}` : '',
        presupuesto ? `Presupuesto disponible: ${presupuesto}` : '',
        tiempoDisponible ? `Tiempo disponible: ${tiempoDisponible}` : '',
        nivelAdrenalina ? `Nivel de adrenalina deseado: ${nivelAdrenalina}` : '',
    ].filter(Boolean).join('\n');

    const promptCompleto = `${contextoRegional}${perfilTexto}

Consulta del turista: "${consulta}"
${detalles ? `\nDetalles adicionales:\n${detalles}` : ''}

Por favor, genera un plan de recomendaciones detallado y personalizado.`;

    const response = await fetch(`${GEMINI_URL}?key=${process.env.GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: promptCompleto }] }],
            generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
        }),
    });

    if (!response.ok) {
        const err = await response.json();
        throw new Error(err?.error?.message || 'Error al consultar Gemini');
    }

    const data = await response.json();
    const texto = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!texto) throw new Error('Gemini no devolvió respuesta');
    return texto;
};