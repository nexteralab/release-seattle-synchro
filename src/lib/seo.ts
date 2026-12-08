// JSON-LD FAQPage a partir de pares pregunta/respuesta. Las respuestas pueden traer
// HTML del CMS: se quita para que el schema lleve texto plano.
export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    type: 'application/ld+json',
    children: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: items.map((i) => ({
        '@type': 'Question',
        name: i.question,
        acceptedAnswer: { '@type': 'Answer', text: i.answer.replace(/<[^>]+>/g, '').trim() },
      })),
    }),
  }
}
