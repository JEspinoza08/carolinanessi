import invisalign from "@/assets/blog-invisalign.jpg";
import brackets from "@/assets/blog-brackets.jpg";
import design from "@/assets/blog-smile-design.jpg";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  date: string;
  cover: string;
  content: string[];
};

export const posts: Post[] = [
  {
    slug: "invisalign-vs-brackets",
    title: "Invisalign vs Brackets: ¿cuál es el indicado para ti?",
    excerpt:
      "Analizamos las diferencias clave entre alineadores invisibles y brackets tradicionales para que tomes la mejor decisión.",
    category: "Ortodoncia",
    readTime: "6 min",
    date: "2025-03-12",
    cover: invisalign,
    content: [
      "Decidir entre Invisalign y brackets es una de las preguntas más comunes que recibo en consulta. Ambos son tratamientos excelentes, pero responden a necesidades distintas.",
      "Invisalign destaca por su discreción y comodidad: son alineadores transparentes y removibles, ideales para pacientes adultos o adolescentes con un estilo de vida activo. Permiten cepillarse con normalidad y comer sin restricciones.",
      "Los brackets, por su parte, son altamente versátiles y permiten resolver casos complejos con gran precisión. Hoy contamos con versiones estéticas en cerámica o zafiro que reducen al mínimo su visibilidad.",
      "En la evaluación inicial realizamos un escaneo 3D y un análisis facial completo para recomendarte el tratamiento que mejor se ajuste a tu anatomía, objetivos y rutina.",
    ],
  },
  {
    slug: "cuidados-con-brackets",
    title: "5 cuidados esenciales si usas brackets",
    excerpt:
      "Pequeños hábitos diarios que protegen tu tratamiento y aceleran los resultados de tu ortodoncia.",
    category: "Cuidados",
    readTime: "4 min",
    date: "2025-02-20",
    cover: brackets,
    content: [
      "El éxito de tu tratamiento depende en gran parte de tu higiene y hábitos diarios. Aquí te comparto los cinco cuidados imprescindibles.",
      "1. Cepilla después de cada comida con un cepillo ortodóntico y usa hilo o cepillos interproximales.",
      "2. Evita alimentos muy duros o pegajosos: caramelos, hielo, frutos secos enteros.",
      "3. Usa enjuague con flúor para prevenir manchas y caries.",
      "4. Asiste puntualmente a tus controles mensuales.",
      "5. Si sientes molestia o se desprende un bracket, contáctanos de inmediato.",
    ],
  },
  {
    slug: "diseno-de-sonrisa-paso-a-paso",
    title: "Diseño de sonrisa: el proceso paso a paso",
    excerpt:
      "Conoce cómo planificamos digitalmente cada caso para lograr sonrisas armónicas y naturales.",
    category: "Estética",
    readTime: "7 min",
    date: "2025-01-30",
    cover: design,
    content: [
      "El diseño de sonrisa es mucho más que estética: busca armonía entre tus dientes, encías, labios y facciones.",
      "Comenzamos con un análisis facial y fotográfico detallado. Luego escaneamos tu boca en 3D y simulamos digitalmente el resultado.",
      "Una vez aprobado el diseño, planificamos las etapas: ortodoncia si es necesaria, blanqueamiento, contorneado o carillas.",
      "Cada paso se ejecuta con materiales premium y tecnología de precisión, asegurando un resultado natural y duradero.",
    ],
  },
];
