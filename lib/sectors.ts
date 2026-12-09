export type Sector = {
  slug: string;
  name: string;
  short: string;
  /** Texto para la página del sector (una o dos frases). */
  intro: string;
  /** Negocio ficticio usado en los ejemplos de este sector. */
  ejemplo: string;
  awning: [string, string];
  banner: { title: string; body: string; cta: string };
};

export const SECTORS: Sector[] = [
  {
    slug: 'restaurantes',
    name: 'Restaurantes y food trucks',
    short: 'Restaurantes',
    intro:
      'Menú que se lee en el teléfono, horario que no confunde, ubicación del food truck del día y un botón de WhatsApp para pedir. Prompts pensados para que la gente pase de mirar a pedir.',
    ejemplo: 'Arepera La Ceiba (negocio ficticio)',
    awning: ['#C8102E', '#FFFFFF'],
    banner: {
      title: 'Tu web ya enseña el menú. ¿Quién contesta los pedidos cuando la cocina está llena?',
      body: 'ForgeFlow responde los mensajes de WhatsApp y las llamadas perdidas de tu restaurante para que ningún pedido se quede sin respuesta.',
      cta: 'Ver cómo funciona en ForgeFlow',
    },
  },
  {
    slug: 'contratistas',
    name: 'Contratistas: techos, aire acondicionado y plomería',
    short: 'Contratistas',
    intro:
      'Servicios claros, zonas que cubres, licencia y seguro a la vista y un formulario para pedir cotización con fotos. Prompts para empresas de servicios que trabajan en la calle y no pueden contestar cada llamada.',
    ejemplo: 'Servicios Oriol (negocio ficticio)',
    awning: ['#1D4ED8', '#FFFFFF'],
    banner: {
      title: 'Una llamada perdida en plena obra es un trabajo que se lleva otro.',
      body: 'ForgeFlow le contesta al cliente con un mensaje al instante, le pide los datos de la emergencia y te pasa el trabajo listo para cotizar.',
      cta: 'Ver cómo funciona en ForgeFlow',
    },
  },
  {
    slug: 'inmobiliarias',
    name: 'Realtors e inmobiliarias',
    short: 'Realtors',
    intro:
      'Tu presentación como agente, propiedades destacadas, zonas que conoces y una forma fácil de pedir una cita. Prompts para realtors que quieren una web propia y no solo un perfil en un portal.',
    ejemplo: 'Casa Brisa Realty (negocio ficticio)',
    awning: ['#0F766E', '#FFFFFF'],
    banner: {
      title: 'Los compradores escriben a las 10 de la noche. ¿Quién les contesta?',
      body: 'ForgeFlow responde a los interesados por WhatsApp, hace las primeras preguntas y te deja la cita lista para que solo tengas que confirmar.',
      cta: 'Ver cómo funciona en ForgeFlow',
    },
  },
  {
    slug: 'barberias',
    name: 'Barberías y salones de belleza',
    short: 'Barberías',
    intro:
      'Servicios con precio y duración, fotos de trabajos reales, reseñas y un botón para reservar. Prompts para barberías y salones que quieren llenar la agenda sin soltar las tijeras.',
    ejemplo: 'Barbería El Filo (negocio ficticio)',
    awning: ['#B45309', '#FFFFFF'],
    banner: {
      title: 'Que tus clientes reserven sin que sueltes la máquina.',
      body: 'ForgeFlow contesta los mensajes y las llamadas perdidas de tu barbería o salón y ayuda a llenar los huecos de la agenda.',
      cta: 'Ver cómo funciona en ForgeFlow',
    },
  },
];

export function getSector(slug: string): Sector | undefined {
  return SECTORS.find((s) => s.slug === slug);
}
