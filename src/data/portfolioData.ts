export const BRAND = {
  name: 'BLESSIATECH',
  tagline: 'SMART SOLUTIONS',
  subtitle: 'Soluciones tecnológicas impulsadas por Inteligencia Artificial',
  portfolioUrl: 'portafolio.blessiatech.com',
  whatsappMain: '573042147440',
  whatsappMainDisplay: '+57 304 214 7440',
  whatsappAlt: '573044418996',
  whatsappAltDisplay: '+57 304 441 8996',
  coverage: 'Colombia · Panamá · Estados Unidos · Latinoamérica',
};

export const WHO_WE_ARE = [
  'BLESSIATECH SMART SOLUTIONS es una agencia especializada en soluciones tecnológicas impulsadas por inteligencia artificial, enfocadas en optimizar procesos, aumentar ventas y potenciar el crecimiento empresarial.',
  'Desarrollamos agentes comerciales inteligentes que automatizan la atención al cliente 24/7, ventas y procesos comerciales, combinando IA conversacional, automatización y análisis de datos para crear sistemas que aprenden y evolucionan continuamente.',
  'Ofrecemos un ecosistema digital integral que incluye desarrollo web, software a la medida, marketing digital estratégico y agentes de voz con IA, diseñados para mejorar la eficiencia y escalar los resultados de nuestros clientes.',
];

export const OUR_OBJECTIVE = [
  'En BLESSIATECH creemos en el poder de la tecnología para crear soluciones prácticas y efectivas que generan ventajas competitivas reales. Nuestra misión es convertirnos en el aliado estratégico de las empresas que desean dar el salto hacia la nueva era de la automatización inteligente.',
  'Nuestro objetivo es ayudar a las empresas a reducir costos operativos, automatizar tareas y aumentar la productividad, implementando soluciones tecnológicas que trabajan de forma autónoma, escalable y personalizada.',
];

export const AGENT_CAPABILITIES = [
  'Responder clientes automáticamente 24/7.',
  'Calificar prospectos y filtrar oportunidades reales.',
  'Agendar citas, enviar recordatorios y hacer seguimientos.',
  'Conectar con WhatsApp, Correo Electrónico, CRM, Base de Datos, Tienda Online, Página Web, Redes Sociales, Inventarios y más.',
  'Asistir a tu equipo interno con tareas repetitivas.',
  'Aprender de tus datos y mejorar cada semana.',
];

export const AGENTS_INTRO = [
  'Entendemos que cada empresa tiene necesidades y retos diferentes. Por eso hemos diseñado una oferta flexible de agentes que se adaptan al tamaño, objetivos y nivel de automatización que tu empresa requiera.',
  'Cada agente está pensado para brindar el equilibrio perfecto entre tecnología, eficiencia y escalabilidad, asegurando que solo pagues por lo que realmente necesitas, con la posibilidad de crecer junto con tu empresa.',
  'Ya sea que estés dando tus primeros pasos en la automatización o que busques una solución avanzada para integrar ventas, procesos administrativos, comerciales y servicio al cliente en un mismo ecosistema inteligente.',
];

export interface AgentTier {
  id: 'junior' | 'master' | 'premium' | 'avanzado';
  label: string;
  name: string;
  role: string;
  accentHex: string;
  tintBg: string;
  agentsIncluded: string;
  focusCount: string;
  focusDetail: string;
  interprets: string;
  tasksCount: string;
  tasks: string[];
  integrationsCount: string;
  integrationsDetail: string;
  supportLevel: string;
  supportDetail: string;
  conversationsNote: string;
  customProcessNote?: string[];
}

export const AGENT_TIERS: AgentTier[] = [
  {
    id: 'junior',
    label: 'Junior',
    name: 'AGENTE JUNIOR',
    role: 'Especialista en Servicio al Cliente',
    accentHex: '#0284C7',
    tintBg: '#F0F9FF',
    agentsIncluded: '1',
    focusCount: '1',
    focusDetail: 'Servicio al Cliente',
    interprets: 'Texto + Audio',
    tasksCount: 'Hasta 3',
    tasks: ['Servicio al Cliente 24/7', 'Agendamiento de Citas', 'Recordatorios'],
    integrationsCount: '1 Canal',
    integrationsDetail: 'WhatsApp',
    supportLevel: 'Básico',
    supportDetail: 'Correo Electrónico + WhatsApp (8 requerimientos)',
    conversationsNote:
      'El paquete de conversaciones queda ABIERTO para que ustedes solo paguen mensualmente lo que consuman en mensajes de texto con el AGENTE IA.',
  },
  {
    id: 'master',
    label: 'Master',
    name: 'AGENTE MASTER',
    role: 'Especialista en Servicio al Cliente & Ventas',
    accentHex: '#0E9886',
    tintBg: '#ECFDF5',
    agentsIncluded: '1',
    focusCount: '2',
    focusDetail: 'Servicio al Cliente + Ventas',
    interprets: 'Texto + Audio + Imágenes',
    tasksCount: 'Hasta 6',
    tasks: [
      'Servicio al Cliente 24/7',
      'Agendamientos + Recordatorios',
      'Envío de Portafolios + Precios + Descripciones + Medios de Pago',
    ],
    integrationsCount: '2 Canales',
    integrationsDetail: 'WhatsApp + Página Web',
    supportLevel: 'Prioritario',
    supportDetail: 'Correo Electrónico + WhatsApp (10 requerimientos)',
    conversationsNote:
      'El paquete de conversaciones queda ABIERTO para que ustedes solo paguen mensualmente lo que consuman en mensajes de texto con el AGENTE IA.',
  },
  {
    id: 'premium',
    label: 'Premium',
    name: 'AGENTE PREMIUM',
    role: 'Especialista en Servicio al Cliente, Ventas & Remarketing',
    accentHex: '#D97706',
    tintBg: '#FFFBEB',
    agentsIncluded: '1',
    focusCount: '3',
    focusDetail: 'Servicio al Cliente + Ventas + CRM',
    interprets: 'Texto + Audio + Imágenes',
    tasksCount: 'Hasta 10',
    tasks: [
      'Servicio al Cliente 24/7 + Agendamientos + Recordatorios',
      'Envío de Portafolios + Precios + Descripciones + Medios de Pago',
      'Captura LEADS + CRM + Remarketing (WhatsApp)',
    ],
    integrationsCount: '3 Canales',
    integrationsDetail: 'WhatsApp + Página Web + CRM',
    supportLevel: 'Prioritario',
    supportDetail: 'Correo Electrónico + WhatsApp + Reuniones (15 requerimientos)',
    conversationsNote:
      'El paquete de conversaciones queda ABIERTO para que ustedes solo paguen mensualmente lo que consuman en mensajes de texto con el AGENTE IA.',
  },
  {
    id: 'avanzado',
    label: 'Avanzado',
    name: 'AGENTE AVANZADO',
    role: 'Especialista en Procesos Personalizados',
    accentHex: '#E11D48',
    tintBg: '#FFF1F2',
    agentsIncluded: 'Ilimitado',
    focusCount: 'A la Medida',
    focusDetail: 'Arquitectura Multi-Agente Personalizada',
    interprets: 'Texto + Audio + Imágenes + APIs',
    tasksCount: 'Ilimitado',
    tasks: [
      'Flujos administrativos, comerciales y operativos personalizados',
      'Conexión con ERP, bases de datos propias e inventarios',
      'Reglas de negocio avanzadas y automatización integral',
    ],
    integrationsCount: 'Ilimitado',
    integrationsDetail: 'Canales propios + CRM + ERP + APIs',
    supportLevel: 'Premium',
    supportDetail: 'Acompañamiento dedicado con equipo de ingeniería',
    conversationsNote:
      'El paquete de conversaciones queda ABIERTO para que ustedes solo paguen mensualmente lo que consuman en mensajes de texto con el AGENTE IA.',
    customProcessNote: [
      'Para el desarrollo de este tipo de agentes personalizados con tareas muy específicas, se debe programar una reunión virtual o presencial para conocer más a fondo cuáles son sus requerimientos, necesidades, procesos administrativos y comerciales.',
      'De acuerdo a la información que se recopile en la reunión se procederá a realizar un análisis completo con nuestro equipo de desarrolladores y programadores para poder darles una respuesta y enviarles la propuesta económica.',
    ],
  },
];

export const WHY_CHOOSE_US = [
  '+90% de reducción en tiempos de respuesta.',
  'Hasta 5X más conversiones (ventas) con atención 24/7.',
  'Integración sin fricción con tus herramientas actuales.',
  'Entrenamiento y mejora constante de los agentes.',
  'Actualizaciones, pruebas y soporte incluidos.',
  'Optimización de recursos.',
  'Reducción de costos operativos.',
  'Aumento de la productividad de tu empresa.',
];

export const VALUE_PROPOSITION = [
  {
    title: 'Automatizar Procesos',
    description: 'Comerciales, administrativos, ventas y servicio al cliente.',
  },
  {
    title: 'Agentes Conversacionales',
    description: 'No solo atienden, sino que aprenden del negocio para vender, responder y tomar decisiones inteligentes.',
  },
  {
    title: 'Escalabilidad',
    description: 'La solución crece con la empresa, sin aumentar costos de personal.',
  },
  {
    title: 'Eficiencia + Personalización',
    description: 'Reducción de tiempos y respuestas adaptadas al cliente final.',
  },
];

export type ServiceSlug =
  | 'branding'
  | 'desarrollo-web'
  | 'software-medida'
  | 'marketing-digital'
  | 'agentes-voz'
  | 'agentes-ia';

export interface ServiceStyleExample {
  id: string;
  label: string;
  note: string;
}

export interface PortfolioService {
  id: ServiceSlug;
  number: string;
  eyebrow: string;
  title: string;
  image: string;
  paragraphs: string[];
  styles: ServiceStyleExample[];
}

export const PORTFOLIO_SERVICES: PortfolioService[] = [
  {
    id: 'branding',
    number: '01',
    eyebrow: 'BRANDING',
    title: 'DE MARCA',
    image: '/images/branding-studio.jpg',
    paragraphs: [
      'Nuestro servicio de branding va más allá del diseño de un logo: desarrollamos una identidad corporativa completa que incluye concepto de marca, paleta de colores, tipografías, estilo visual y lineamientos estratégicos que garantizan coherencia en todos tus canales de comunicación.',
      'Trabajamos para que tu empresa proyecte profesionalismo, confianza y diferenciación en el mercado, posicionándote de manera clara frente a tu competencia. Convierte tu negocio en una marca con identidad, propósito y presencia.',
    ],
    styles: [
      { id: 'corporativo', label: 'Corporativo Sobrio', note: 'Azul marino, acento dorado y tipografía editorial de autoridad.' },
      { id: 'tech', label: 'Tecnológico Minimal', note: 'Líneas limpias, paleta fría esmeralda/pizarra y retícula modular.' },
      { id: 'comercial', label: 'Comercial Cálido', note: 'Estética cercana de alto contraste pensada para consumo y retail.' },
    ],
  },
  {
    id: 'desarrollo-web',
    number: '02',
    eyebrow: 'DESARROLLO',
    title: 'WEB',
    image: '/images/web-dev.jpg',
    paragraphs: [
      'Impulsamos la presencia digital de tu empresa con soluciones web modernas, funcionales y orientadas a resultados. Desarrollamos páginas web corporativas, tiendas online y landing pages diseñadas estratégicamente para atraer clientes, generar confianza y aumentar tus ventas.',
      'Nos enfocamos en crear experiencias digitales optimizadas, adaptables a todos los dispositivos y alineadas con la identidad de tu marca, con panel de autogestión y 3 años de hosting y dominio incluidos.',
    ],
    styles: [
      { id: 'landing', label: 'Landing de Captación', note: 'Recorrido directo de una página enfocado en convertir visitas en citas por WhatsApp.' },
      { id: 'corporativa', label: 'Web Corporativa', note: 'Sitio multi-sección con servicios, casos y autoridad institucional.' },
      { id: 'ecommerce', label: 'Tienda Online', note: 'Catálogo de productos, carrito de compra, pagos en línea y control de stock.' },
    ],
  },
  {
    id: 'software-medida',
    number: '03',
    eyebrow: 'SOFTWARE A LA',
    title: 'MEDIDA',
    image: '/images/custom-software.jpg',
    paragraphs: [
      'Diseñamos y desarrollamos software personalizado adaptado a las necesidades específicas de tu empresa, optimizando procesos, mejorando la productividad y potenciando el crecimiento de tu negocio.',
      'Creamos herramientas digitales únicas que se ajustan a tu operación, eliminando limitaciones de sistemas genéricos y permitiéndote tener el control total de tus procesos y la toma de decisiones mediante datos.',
    ],
    styles: [
      { id: 'crm', label: 'CRM & Pipeline Comercial', note: 'Seguimiento automático de prospectos por etapa con historial unificado.' },
      { id: 'dashboard', label: 'Tablero Gerencial BI', note: 'Indicadores financieros, operativos y de inventario en tiempo real.' },
      { id: 'flujos', label: 'Orquestador de Flujos', note: 'Automatización entre WhatsApp, bases de datos, agenda y facturación.' },
    ],
  },
  {
    id: 'marketing-digital',
    number: '04',
    eyebrow: 'MARKETING',
    title: 'DIGITAL',
    image: '/images/marketing-growth.jpg',
    paragraphs: [
      'Impulsamos el crecimiento de tu empresa a través de estrategias de marketing digital diseñadas para posicionar tu marca, atraer clientes potenciales y aumentar tus ventas.',
      'Desarrollamos y ejecutamos campañas efectivas en redes sociales enfocadas en dar visibilidad a tus productos y servicios frente a la audiencia correcta, combinando creatividad, análisis de datos y automatización.',
    ],
    styles: [
      { id: 'whatsapp', label: 'Click-to-WhatsApp', note: 'Anuncio segmentado que lleva prospectos directo a tu agente IA.' },
      { id: 'reels', label: 'Video & Reels Ads', note: 'Piezas verticales diseñadas para retener atención y educar al cliente.' },
      { id: 'remarketing', label: 'Remarketing Activo', note: 'Secuencia de seguimiento para recuperar visitantes que no compraron al primer contacto.' },
    ],
  },
  {
    id: 'agentes-voz',
    number: '05',
    eyebrow: 'AGENTES DE',
    title: 'VOZ',
    image: '/images/voice-ai.jpg',
    paragraphs: [
      'Desarrollamos soluciones de voz impulsadas por inteligencia artificial capaces de atender llamadas, responder consultas, gestionar solicitudes, agendar citas y brindar información en tiempo real, las 24 horas del día, los 7 días de la semana, sin interrupciones.',
      'Nuestros agentes están entrenados para mantener conversaciones naturales, comprender las necesidades del cliente y ofrecer respuestas precisas, reduciendo significativamente los tiempos de respuesta y costos operativos.',
    ],
    styles: [
      { id: 'recepcion', label: 'Recepcionista 24/7', note: 'Atiende llamadas entrantes, responde dudas frecuentes y agenda en calendario.' },
      { id: 'calificador', label: 'Calificador Comercial', note: 'Evalúa necesidades del prospecto y transfiere oportunidades calificadas.' },
      { id: 'confirmacion', label: 'Confirmación de Citas', note: 'Llamadas proactivas para confirmar asistencia y reducir cancelaciones.' },
    ],
  },
  {
    id: 'agentes-ia',
    number: '06',
    eyebrow: 'AGENTES',
    title: 'COMERCIALES IA',
    image: '/images/agents-lineup.jpg',
    paragraphs: [
      'Automatiza la atención al cliente, calificación de leads y cierre comercial en WhatsApp y tu sitio web con agentes capaces de interpretar texto, notas de voz e imágenes.',
      'Cada conversación se registra y sincroniza automáticamente con tu agenda, catálogo y CRM, brindando una experiencia natural y consistente a cualquier hora.',
    ],
    styles: [
      { id: 'clinica', label: 'Salud & Citas', note: 'Interpreta audios de pacientes, cotiza valoración y agenda automáticamente.' },
      { id: 'inmobiliaria', label: 'Inmobiliaria & B2B', note: 'Filtra presupuesto y zona, envía portafolio PDF y registra en CRM.' },
      { id: 'retail', label: 'Catálogo & Pagos', note: 'Reconoce fotos de productos, valida inventario y envía enlace de pago.' },
    ],
  },
];
