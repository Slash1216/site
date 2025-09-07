// Mock data for Clínica Veris

export const clinicData = {
  name: "Clínica Veris",
  slogan: "Transformando cuidados em confiança",
  
  hero: {
    title: "Bem-vindo à Clínica Veris",
    subtitle: "Em cada detalhe da nossa clínica, existe um propósito: proporcionar a você uma experiência acolhedora, segura e transformadora.",
    description: "Aqui, tecnologia e conhecimento caminham lado a lado com empatia, respeito e atenção individualizada. Nosso espaço foi pensado para oferecer conforto e tranquilidade — porque entendemos que saúde também é sentir-se bem, por dentro e por fora.",
    imageUrl: "/api/placeholder/800/600"
  },

  about: {
    title: "Sobre a Clínica",
    subtitle: "Mais do que uma clínica. Um lugar de cuidado verdadeiro.",
    description: "A Clínica Veris nasceu com um propósito claro: oferecer uma medicina que escuta, que acolhe e que transforma vidas. Nossa trajetória é construída sobre pilares sólidos de ética, excelência e dedicação, combinando ciência de ponta com um atendimento profundamente humano.",
    
    mission: "Promover saúde com responsabilidade, escuta ativa e excelência técnica, respeitando a individualidade de cada paciente.",
    
    vision: "Ser referência em cuidado integral e atendimento diferenciado, unindo inovação médica a um olhar humano e acolhedor.",
    
    values: [
      "Empatia e respeito",
      "Compromisso com a qualidade", 
      "Confiança e ética",
      "Discrição e sensibilidade"
    ],
    
    structure: "Ambientes elegantes e acolhedores, pensados para transmitir segurança e conforto. Equipamentos modernos, salas climatizadas, espaços acessíveis e uma atmosfera de serenidade, que convida ao cuidado.",
    
    imageUrl: "/api/placeholder/600/400"
  },

  specialties: [
    {
      id: 1,
      name: "Oftalmologia",
      title: "O olhar é o reflexo da alma — e também da saúde.",
      description: "Oferecemos exames precisos, diagnósticos seguros e tratamentos modernos para cuidar da sua visão com atenção e delicadeza.",
      services: [
        "Exames oftalmológicos completos",
        "Cirurgias de catarata, pterígio e correção visual",
        "Órteses e adaptação visual individualizada"
      ],
      imageUrl: "/api/placeholder/400/300",
      icon: "Eye"
    },
    {
      id: 2,
      name: "Dermatologia", 
      title: "Sua pele fala sobre você — e nós escutamos.",
      description: "Atendimento personalizado para cuidar da saúde da pele, cabelos e unhas com soluções dermatológicas eficazes e elegantes.",
      services: [
        "Consultas e exames especializados",
        "Tratamentos capilares e para doenças de pele",
        "Acompanhamento dermatológico contínuo"
      ],
      imageUrl: "/api/placeholder/400/300",
      icon: "Heart"
    },
    {
      id: 3,
      name: "Estética",
      title: "A beleza que respeita sua essência.",
      description: "Tratamentos estéticos que valorizam a naturalidade e promovem bem-estar, autoestima e harmonia.",
      services: [
        "Botox para linhas de expressão",
        "Preenchimentos faciais com técnica suave",
        "Peelings para renovação e luminosidade da pele"
      ],
      imageUrl: "/api/placeholder/400/300",
      icon: "Sparkles"
    }
  ],

  team: [
    {
      id: 1,
      name: "Dra. Ana Paula Silva",
      specialty: "Oftalmologista",
      crm: "CRM XXXX",
      description: "Especialista em cirurgia de catarata e refração. Referência em tratamentos personalizados para saúde ocular.",
      imageUrl: "/api/placeholder/300/300"
    },
    {
      id: 2,
      name: "Dr. Marcos Oliveira", 
      specialty: "Dermatologista",
      crm: "CRM XXXX",
      description: "Foco em dermatologia clínica e cuidados capilares. Atento aos detalhes, cuidadoso no diagnóstico.",
      imageUrl: "/api/placeholder/300/300"
    },
    {
      id: 3,
      name: "Dra. Juliana Andrade",
      specialty: "Médica Esteta",
      crm: "CRM XXXX", 
      description: "Harmonização facial com sutileza, priorizando resultados naturais e elegantes.",
      imageUrl: "/api/placeholder/300/300"
    }
  ],

  contact: {
    title: "Contato e Agendamento",
    subtitle: "Estamos aqui para você, sempre que precisar.",
    description: "Nosso atendimento é pensado para tornar sua jornada mais simples, leve e segura. Fale conosco, tire suas dúvidas ou agende sua consulta com facilidade.",
    
    address: "Praça da bandeira, nº 123 – centro Pirenópolis/Goiás",
    phone: "(00) 1234-5678",
    email: "contato@clinicaveris.com.br",
    hours: "Segunda a sexta-feira, das 8h às 18h."
  },

  faq: [
    {
      id: 1,
      question: "Como marcar uma consulta?",
      answer: "Você pode agendar sua consulta através do nosso formulário online, por telefone ou WhatsApp. Nossa equipe entrará em contato para confirmar o horário mais adequado para você."
    },
    {
      id: 2,
      question: "Quais convênios são aceitos?",
      answer: "Trabalhamos com os principais convênios médicos. Entre em contato conosco para verificar se seu plano é aceito em nossas especialidades."
    },
    {
      id: 3,
      question: "Preciso de encaminhamento médico?",
      answer: "Para consultas de rotina, não é necessário encaminhamento. Para alguns exames específicos, pode ser solicitado. Nossa equipe esclarecerá todas as dúvidas no agendamento."
    },
    {
      id: 4,
      question: "A clínica oferece estacionamento?",
      answer: "Sim, temos estacionamento próprio e gratuito para nossos pacientes, garantindo comodidade e segurança."
    }
  ],

  testimonials: [
    {
      id: 1,
      name: "Maria Santos",
      text: "Excelente clínica e atendimento de excelência. Me senti muito acolhida desde a recepção até o atendimento médico. Recomendo!",
      rating: 5
    },
    {
      id: 2,
      name: "João Silva",
      text: "Profissionais extremamente competentes e um ambiente muito aconchegante. A Dra. Ana foi muito atenciosa com meu tratamento oftalmológico.",
      rating: 5
    },
    {
      id: 3,
      name: "Ana Costa",
      text: "Clínica moderna com equipamentos de última geração. O Dr. Marcos foi muito cuidadoso no diagnóstico dermatológico. Muito satisfeita!",
      rating: 5
    }
  ],

  socialMedia: {
    instagram: "https://instagram.com/clinicaveris",
    whatsapp: "https://wa.me/5500123456789"
  }
};