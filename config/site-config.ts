export const siteConfig = {
  business: {
    name: "FABRIKA ROOM",
    description: "Underground Electronic Culture. Fortaleza/CE.",
    address: "Local Secreto - Revelado no dia do evento",
    email: "contato@fabrika.com",
    whatsapp: "+558586709350", 
  },
  navItems: [
    { label: "LINE-UP", href: "/#lineup" }, 
    { label: "LOCAL", href: "/location" },  
    { label: "INGRESSOS", href: "/tickets" }, 
    { label: "MERCH", href: "/#merch" },    
  ],
  artists: [
    // status: "REVEALED" OR "LOCKED" (para artistas que ainda não foram revelados)

    {
      name: "EVERON DJ",
      genre: "HARD TECHNO / INDUSTRIAL",
      description: "Batidas retas, BPM elevado e sintetizadores distorcidos. Everon transforma a pista em uma verdadeira máquina de compressão industrial.",
      image: "../artists/everon.webp",
      status: "REVEALED",
      special: false,
      socials: {
        instagram: "https://www.instagram.com/everonmusic/",
        spotify: "" 
      }
    },
    {
      name: "LOLA GARCIA",
      genre: "LIVE ELECTRONIC BAND / DEEP TECH",
      description: "Músico e produtor, residente dos maiores clubes underground. Sua performance mistura vocais ao vivo, guitarras elétricas e sintetizadores analógicos criando uma atmosfera densa e imersiva.",
      image: "../artists/lolagarcia.webp", 
      status: "REVEALED",
      special: true,
      socials: {
        instagram: "https://www.instagram.com/lolagarrrcia/",
        spotify: "https://open.spotify.com/intl-pt/artist/4hDykpnFgCQILEmS8PsBqv?si=non2Q3_-QEW0FEq_VTnMTQ"
      }
    },
    {
      name: "samillak_",
      genre: "BERLIN SOUND",
      description: "CLASSIFIED DATA. Acesso restrito até a liberação do lote 2.",
      image: "../artists/samila.webp",
      status: "REVEALED",
      special: true,
      socials: { 
        instagram: "https://www.instagram.com/samillak_/", 
        spotify: "" }
    },
    {
      name: "RODRIGO LOBÃO",
      genre: "DARK WAVE",
      description: "CLASSIFIED DATA. Acesso restrito até a liberação do lote 2.",
      image: "../artists/lobao.webp",
      status: "REVEALED",
      special: true,
      socials: { 
        instagram: "https://www.instagram.com/rodrigolobbao/",
        spotify: "https://open.spotify.com/intl-pt/artist/57cspveL8eZtAXZ38sfSQl?si=h6Cet6mbTaqkmUmdu1UfYA" }
    }
  ],

  // 👇 NOVA CONFIGURAÇÃO DA SEÇÃO LOCATION 👇
  location: {
    zone: "ZONA INDUSTRIAL",
    titlePart1: "HANGAR",
    titlePart2: "44",
    description: "Estrutura bruta. 2.000m² de concreto e aço. O ponto de encontro para quem busca o verdadeiro som. Estacionamento privativo e segurança armada.",
    addressDecoded: "AV. INDUSTRIAL, 000 - ZONA NORTE, FORTALEZA",
    coordsDecoded: "COORD: 3°43'S 38°32'W (GPS)",
    mapIframeUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3981.3323062325324!2d-38.5267!3d-3.7319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zM8KwNDMnNTQuOCJTIDM4wrAzMSczNi4xIlc!5e0!3m2!1sen!2sbr!4v1618005182384!5m2!1sen!2sbr",
    uberLink: "https://m.uber.com/ul/?action=setPickup&pickup=my_location&dropoff[latitude]=-3.7319&dropoff[longitude]=-38.5267",
    wazeLink: "https://waze.com/ul?ll=-3.7319,-38.5267&navigate=yes"
  },

  // 👇 NOVA CONFIGURAÇÃO DA SEÇÃO HISTORY 👇
  history: {
    titlePart1: "Nós Ocupamos",
    titlePart2: "O Esquecido.",
    subtitle: "A FABRIKA não acontece em clubes. Nós ressignificamos a arquitetura morta da cidade.",
    editions: [
      {
        title: "Edição 01:",
        highlight: "O Prédio abandonado",
        date: "OUTUBRO 2024",
        description: "Ocupamos os últimos 3 andares de um prédio comercial abandonado no Centro. 12 horas de som ininterrupto com vista panorâmica para o caos urbano e sistemas de som pesados rasgando a neblina da manhã.",
        location: "Rua Major Facundo, Centro",
        image: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1000&auto=format&fit=crop"
      },
      {
        title: "Edição 02:",
        highlight: "O Túnel",
        date: "DEZEMBRO 2025",
        description: "Uma experiência subterrânea. Transformamos um túnel de drenagem desativado em um bunker de luz e som. Acústica natural de concreto cru, umidade controlada e lasers cortando a escuridão absoluta.",
        location: "Via Expressa, Papicu",
        image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop"
      }

      
      
    ]
    
    
  },
  tickets: [
    {
      id: 1,
      name: "LOTE PROMOCIONAL (EARLY BIRD)",
      price: "R$ 60,00",
      status: "SOLD_OUT", // Status: AVAILABLE, SELLING_FAST, SOLD_OUT
      stockRemaining: 0,
      features: ["Acesso Pista", "Copo Eco Grátis", "Entrada Preferencial"],
      link: "#"
    },
    {
      id: 2,
      name: "2º LOTE (GENERAL ACCESS)",
      price: "R$ 90,00",
      status: "SELLING_FAST",
      stockRemaining: 14, 
      features: ["Acesso Pista", "Bar Exclusivo", "Área de Descompressão"],
      link: "https://suaplataforma.com/checkout/2"
    },
    {
      id: 3,
      name: "BACKSTAGE / VIP (LIMITED)",
      price: "R$ 250,00",
      status: "AVAILABLE",
      stockRemaining: 50,
      features: ["Acesso ao Palco", "Banheiros Premium", "Bar Exclusivo", "Kit FABRIKA"],
      link: "https://suaplataforma.com/checkout/vip"
    }
  ],
  merch: [
    {
      id: 1,
      name: "T-SHIRT OVERSIZED 'CHAOS'",
      price: "R$ 120,00",
      // Quando for usar suas fotos, mude para: image: "/merch/tshirt-chaos.jpg"
      image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop",
      status: "AVAILABLE", // Status: AVAILABLE, LIMITED, SOLD_OUT
      sizes: ["P", "M", "G", "GG"]
    },
    {
      id: 2,
      name: "HOODIE 'UNDERGROUND' BLACK",
      price: "R$ 280,00",
      image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop",
      status: "LIMITED",
      sizes: ["M", "G"]
    },
    {
      id: 3,
      name: "CAP 'FABRIKA' LOGO",
      price: "R$ 80,00",
      image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600&auto=format&fit=crop",
      status: "SOLD_OUT",
      sizes: ["ÚNICO"]
    }
  ],
  instaFeed: {
    username: "@fabrika_room",
    url: "https://instagram.com/fabrika_room",
    posts: [
      {
        id: 1,
        image: "https://images.unsplash.com/photo-1574155376612-bfa63eb4eb96?q=80&w=1000&auto=format&fit=crop",
        likes: "4.2K",
        comments: "128",
        status: "VERIFIED"
      },
      {
        id: 2,
        image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop",
        likes: "1.8K",
        comments: "42",
        status: "UPLOADED"
      },
      {
        id: 3,
        image: "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=800&auto=format&fit=crop",
        likes: "2.1K",
        comments: "84",
        status: "ENCRYPTED"
      },
      {
        id: 4,
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=800&auto=format&fit=crop",
        likes: "950",
        comments: "16",
        status: "UPLOADED"
      },
      {
        id: 5,
        image: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=800&auto=format&fit=crop",
        likes: "3.7K",
        comments: "210",
        status: "VERIFIED"
      }
    ]
  },
  faq: [
    {
      tag: "SYS.ENTRY",
      question: "Qual a classificação etária do evento?",
      answer: "Evento estritamente para maiores de 18 anos. Obrigatória apresentação de documento original com foto na entrada (RG, CNH ou Passaporte)."
    },
    {
      tag: "SYS.LOGISTICS",
      question: "O local possui estacionamento?",
      answer: "Sim, haverá estacionamento terceirizado no local com segurança, sujeito à lotação. Recomendamos o uso de aplicativos de transporte para maior conforto e segurança."
    },
    {
      tag: "SYS.TICKETS",
      question: "Posso transferir meu ingresso?",
      answer: "Sim. A troca de titularidade pode ser feita uma única vez até 48h antes do evento através da plataforma de vendas oficial."
    },
    {
      tag: "SYS.SECURITY",
      question: "É permitido levar câmeras profissionais?",
      answer: "Não. Para manter a privacidade e a imersão da pista, câmeras profissionais não são permitidas. A FABRIKA possui uma política de 'Low Photo' na pista de dança."
    },
    {
      tag: "SYS.RULES",
      question: "Haverá guarda-volumes?",
      answer: "Sim, teremos guarda-volumes pago para mochilas e itens pessoais. A organização não se responsabiliza por itens deixados fora do guarda-volumes."
    }
  ], 
  footer: {
    concept: "Ressignificando espaços esquecidos através de som e luz.",
    links: [
      { label: "Início", href: "/" },
      { label: "Line-up", href: "/#lineup" },
      { label: "Ingressos", href: "/tickets" },
      { label: "Localização", href: "/location" },
    ],
    securitySeal: {
      title: "Secure Ticket",
      description: "Plataforma oficial de vendas. Evite cambistas. Apresentação de documento obrigatória."
    },
    copyright: "© 2026 FABRIKA ROOM.",
    developer: "Designed by David Denis"
  },
  hero: {
    title: "FABRIKA ROOM",
    // Configure a data alvo do evento (Formato: YYYY-MM-DDTHH:mm:ss)
    targetDate: "2026-10-31T23:59:59", 
    hudInfo: [
      "BPM: 135",
      "STATUS: LOCKED",
      "CAPACITY: 800",
      "SYS: ONLINE"
    ],
    postZeroMessage: "[ SYSTEM OPEN - ACCESS TICKETS ]"
  }
};


  

  