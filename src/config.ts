export interface GalleryItem {
    title: string;
    category: string;
    image: string;
}

export interface ProductItem {
    id: string;
    name: string;
    price: string;
    desc: string;
    image: string;
}

export interface ServiceItem {
    id: string;
    icon: string;
    title: string;
    problem: string;
    agitation: string;
    solve: string;
    price: string;
}

export interface TestimonialItem {
    name: string;
    role: string;
    text: string;
    tags: string[];
}

export interface Config {
    branding: {
        name: string;
        slogan: string;
        logo: string;
        trade: string;
    };
    supabase: {
        url: string;
        anonKey: string;
    };
    analytics: {
        webhookUrl: string;
    };
    bookingUrl: string;
    paymentLink: string;
    googleMapsReviewUrl: string;
    dynamicContent: {
        city: string;
        localAnchor: string;
        stats: {
            projectsDone: number;
            experienceYears: number;
            happyClients: number;
            m2Built?: string;
        };
        specialization: {
            title: string;
            pain: string;
            ego: string;
            hook: string;
        };
        roadmap: Array<{
            step: string;
            title: string;
            desc: string;
        }>;
        pricing: {
            basic: string;
            comprehensive: string;
            retainer: string;
        };
    };
    services: ServiceItem[];
    testimonials: TestimonialItem[];
    demoUser: {
        name: string;
        email: string;
        whatsapp: string;
    };
    features: {
        showGallery: boolean;
        showProducts: boolean;
        showTestimonials: boolean;
        showFAQ: boolean;
        showStats: boolean;
    };
    contact: {
        address: string;
        phone: string;
        email: string;
        googleMapsEmbed?: string;
    };
    team: {
        leadDoctors: string;
        badgeText: string;
    };
    gallery: GalleryItem[];
    products: ProductItem[];
}

export const config: Config = {
    branding: {
        name: "Smile Designers",
        slogan: "Tu sonrisa merece especialistas certificados",
        logo: "Smile Designers",
        trade: "Clínica Dental Especializada",
    },
    supabase: {
        url: "",
        anonKey: "",
    },
    analytics: {
        webhookUrl: "",
    },
    bookingUrl: "/contact",
    paymentLink: "",
    googleMapsReviewUrl: "",
    dynamicContent: {
        city: "Zacatecas",
        localAnchor: "Colinas",
        stats: {
            projectsDone: 3500,
            experienceYears: 10,
            happyClients: 100,
            m2Built: "100%"
        },
        specialization: {
            title: "Odontología Integral",
            pain: "Miedo al dentista",
            ego: "Sonrisa Perfecta",
            hook: "Resultados Garantizados"
        },
        roadmap: [
            {
                step: "01",
                title: "Diagnóstico Integral",
                desc: "Evaluación completa con especialistas certificados."
            },
            {
                step: "02",
                title: "Plan de Protección",
                desc: "Propuesta de tratamiento y opciones de ahorro."
            },
            {
                step: "03",
                title: "Sonrisa Saludable",
                desc: "Ejecución ética y profesional de tu tratamiento."
            }
        ],
        pricing: {
            basic: "Consulta",
            comprehensive: "Tratamiento",
            retainer: "Seguimiento"
        }
    },
    services: [
        {
            id: "01",
            icon: "🦷",
            title: "Ortodoncia",
            problem: "Alineación",
            agitation: "Mejora la estética y función de tu mordida.",
            solve: "Brackets y alineadores de última generación.",
            price: "Valoración"
        },
        {
            id: "02",
            icon: "🧸",
            title: "Odontopediatría",
            problem: "Salud Infantil",
            agitation: "Cuidado especializado para los más pequeños.",
            solve: "Tratamientos preventivos y correctivos.",
            price: "Valoración"
        },
        {
            id: "03",
            icon: "⚡",
            title: "Endodoncia",
            problem: "Dolor Dental",
            agitation: "Salva tus dientes naturales sin dolor.",
            solve: "Tratamiento de conductos avanzado.",
            price: "Valoración"
        },
        {
            id: "04",
            icon: "🛡️",
            title: "Protección Dental",
            problem: "Prevención",
            agitation: "Mantén tu salud bucal a largo plazo.",
            solve: "Programa integral de higiene y prevención.",
            price: "Valoración"
        }
    ],
    testimonials: [
        {
            name: "Diana Marcos",
            role: "Paciente",
            text: "Excelente servicio, personal amable y profesional.",
            tags: ["Servicio", "Amabilidad"]
        },
        {
            name: "Javier Cervantes",
            role: "Paciente",
            text: "Experiencia impecable en endodoncia, altamente capacitados.",
            tags: ["Endodoncia", "Calidad"]
        }
    ],
    demoUser: {
        name: "Recepción",
        email: "contacto@smiledesigners.mx",
        whatsapp: "+524921115603"
    },
    features: {
        showGallery: false,
        showProducts: false,
        showTestimonials: true,
        showFAQ: true,
        showStats: true
    },
    contact: {
        address: "Av. Cumbres, Del Vergel Nuevo 216, Col. Colinas, 98085 Zacatecas, Zac.",
        phone: "+52 492 111 5603",
        email: "contacto@smiledesigners.mx",
        googleMapsEmbed: "https://www.google.com/maps/place/Smile+Designers/@22.747162,-102.5945585,17z"
    },
    team: {
        leadDoctors: "nuestro equipo certificado",
        badgeText: "Smile Designers",
    },
    gallery: [],
    products: []
};