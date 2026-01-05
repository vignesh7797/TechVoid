export type Language = 'en' | 'fr' | 'ar' | 'zh' | 'ur';

export interface Translations {
  // Navigation
  nav: {
    home: string;
    about: string;
    services: string;
    solutions: string;
    blog: string;
    contact: string;
    getStarted: string;
  };
  // Home page variants
  homeVariants: {
    modern: string;
    futuristic: string;
    corporate: string;
    creative: string;
  };
  // Common
  common: {
    learnMore: string;
    readMore: string;
    viewAll: string;
    getInTouch: string;
    requestConsultation: string;
    viewCaseStudy: string;
    loadMore: string;
  };
  // Footer
  footer: {
    company: string;
    services: string;
    resources: string;
    legal: string;
    email: string;
    phone: string;
    office: string;
    allRightsReserved: string;
  };
  // About page
  about: {
    title: string;
    heroTitle: string;
    heroSubtitle: string;
    mission: string;
    missionDesc: string;
    vision: string;
    visionDesc: string;
    values: string;
    valuesDesc: string;
    clients: string;
    projects: string;
    team: string;
    teamDesc: string;
    years: string;
    ctaTitle: string;
    ctaSubtitle: string;
  };
  // Services page
  services: {
    title: string;
    heroTitle: string;
    heroSubtitle: string;
  };
  // Solutions page
  solutions: {
    title: string;
    heroTitle: string;
    heroSubtitle: string;
  };
  // Blog page
  blog: {
    title: string;
    heroTitle: string;
    heroSubtitle: string;
    readMore: string;
  };
  // Contact page
  contact: {
    title: string;
    heroTitle: string;
    heroSubtitle: string;
  };
  // Pages content (legacy)
  pages: {
    home: {
      hero: {
        title: string;
        subtitle: string;
        description: string;
      };
      services: {
        title: string;
        subtitle: string;
      };
      whyChoose: {
        title: string;
        description: string;
      };
      testimonials: {
        title: string;
        subtitle: string;
      };
      cta: {
        title: string;
        description: string;
      };
    };
    about: {
      title: string;
      subtitle: string;
      story: string;
      values: string;
      team: string;
    };
    services: {
      title: string;
      subtitle: string;
    };
    solutions: {
      title: string;
      subtitle: string;
    };
    blog: {
      title: string;
      subtitle: string;
    };
    contact: {
      title: string;
      subtitle: string;
      form: {
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        company: string;
        service: string;
        message: string;
        sendMessage: string;
      };
    };
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      about: 'About',
      services: 'Services',
      solutions: 'Solutions',
      blog: 'Blog',
      contact: 'Contact',
      getStarted: 'Get Started',
    },
    homeVariants: {
      modern: 'Modern',
      futuristic: 'Futuristic',
      corporate: 'Corporate',
      creative: 'Creative',
    },
    common: {
      learnMore: 'Learn More',
      readMore: 'Read More',
      viewAll: 'View All',
      getInTouch: 'Get in Touch',
      requestConsultation: 'Request Consultation',
      viewCaseStudy: 'View Case Study',
      loadMore: 'Load More Articles',
    },    about: {
      title: 'About Us',
      heroTitle: 'Pioneering Technology Solutions',
      heroSubtitle: 'We are a team of passionate innovators dedicated to transforming businesses through cutting-edge technology solutions.',
      mission: 'Our Mission',
      missionDesc: 'To empower businesses with innovative technology solutions that drive growth and efficiency.',
      vision: 'Our Vision',
      visionDesc: 'To be the global leader in technology innovation, transforming industries worldwide.',
      values: 'Our Values',
      valuesDesc: 'Integrity, innovation, and customer success drive everything we do.',
      clients: 'Happy Clients',
      projects: 'Projects Completed',
      team: 'Our Team',
      teamDesc: 'Meet the experts behind our success',
      years: 'Years Experience',
      ctaTitle: 'Ready to Transform Your Business?',
      ctaSubtitle: 'Let\'s discuss how we can help you achieve your goals',
    },
    services: {
      title: 'Our Services',
      heroTitle: 'Comprehensive Technology Solutions',
      heroSubtitle: 'From cloud infrastructure to AI-powered applications, we provide end-to-end technology services.',
    },
    solutions: {
      title: 'Our Solutions',
      heroTitle: 'Proven Solutions for Complex Challenges',
      heroSubtitle: 'Explore our portfolio of successful projects and discover how we help businesses thrive.',
    },
    blog: {
      title: 'Blog & Insights',
      heroTitle: 'Latest Technology Insights',
      heroSubtitle: 'Stay informed with our latest articles, trends, and industry insights.',
      readMore: 'Read More',
    },
    contact: {
      title: 'Contact Us',
      heroTitle: 'Get in Touch',
      heroSubtitle: 'Let\'s discuss how we can help transform your business',
    },    footer: {
      company: 'Company',
      services: 'Services',
      resources: 'Resources',
      legal: 'Legal',
      email: 'Email',
      phone: 'Phone',
      office: 'Office',
      allRightsReserved: 'All rights reserved',
    },
    pages: {
      home: {
        hero: {
          title: 'Transform Your Business with Modern IT Solutions',
          subtitle: 'Empowering enterprises with innovative technology',
          description: 'Empowering enterprises with innovative technology, expert consulting, and seamless digital transformation.',
        },
        services: {
          title: 'Our Services',
          subtitle: 'Comprehensive IT solutions tailored to drive your business forward',
        },
        whyChoose: {
          title: 'Why Choose TechVoid',
          description: 'We combine deep technical expertise with a client-first approach to deliver exceptional results.',
        },
        testimonials: {
          title: 'Client Testimonials',
          subtitle: 'Hear what our clients say about working with us',
        },
        cta: {
          title: 'Ready to Transform Your Business?',
          description: "Let's discuss how we can help you achieve your technology goals",
        },
      },
      about: {
        title: 'About TechVoid',
        subtitle: 'Empowering businesses through innovative technology solutions since 2009',
        story: 'Our Story',
        values: 'Our Values',
        team: 'Leadership Team',
      },
      services: {
        title: 'Our Services',
        subtitle: 'Comprehensive IT solutions designed to drive your business forward',
      },
      solutions: {
        title: 'Our Solutions',
        subtitle: 'Real results from real projects. See how we\'ve helped businesses transform.',
      },
      blog: {
        title: 'Tech Insights',
        subtitle: 'Expert insights, industry trends, and technical guides from the TechVoid team',
      },
      contact: {
        title: 'Get in Touch',
        subtitle: "Let's discuss how we can help transform your business",
        form: {
          firstName: 'First Name',
          lastName: 'Last Name',
          email: 'Email',
          phone: 'Phone',
          company: 'Company',
          service: 'Service Interested In',
          message: 'Message',
          sendMessage: 'Send Message',
        },
      },
    },
  },
  fr: {
    nav: {
      home: 'Accueil',
      about: 'À propos',
      services: 'Services',
      solutions: 'Solutions',
      blog: 'Blog',
      contact: 'Contact',
      getStarted: 'Commencer',
    },
    homeVariants: {
      modern: 'Moderne',
      futuristic: 'Futuriste',
      corporate: 'Entreprise',
      creative: 'Créatif',
    },
    common: {
      learnMore: 'En savoir plus',
      readMore: 'Lire la suite',
      viewAll: 'Voir tout',
      getInTouch: 'Nous contacter',
      requestConsultation: 'Demander une consultation',
      viewCaseStudy: 'Voir l\'étude de cas',
      loadMore: 'Charger plus d\'articles',
    },
    about: {
      title: 'À propos de nous',
      heroTitle: 'Solutions technologiques pionnières',
      heroSubtitle: 'Nous sommes une équipe d\'innovateurs passionnés dédiés à la transformation des entreprises grâce à des solutions technologiques de pointe.',
      mission: 'Notre Mission',
      missionDesc: 'Permettre aux entreprises de bénéficier de solutions technologiques innovantes qui favorisent la croissance et l\'efficacité.',
      vision: 'Notre Vision',
      visionDesc: 'Être le leader mondial de l\'innovation technologique, en transformant les industries du monde entier.',
      values: 'Nos Valeurs',
      valuesDesc: 'L\'intégrité, l\'innovation et la réussite des clients guident tout ce que nous faisons.',
      clients: 'Clients satisfaits',
      projects: 'Projets réalisés',
      team: 'Notre équipe',
      teamDesc: 'Rencontrez les experts derrière notre succès',
      years: 'Années d\'expérience',
      ctaTitle: 'Prêt à transformer votre entreprise?',
      ctaSubtitle: 'Discutons de la façon dont nous pouvons vous aider à atteindre vos objectifs',
    },
    services: {
      title: 'Nos services',
      heroTitle: 'Solutions technologiques complètes',
      heroSubtitle: 'De l\'infrastructure cloud aux applications basées sur l\'IA, nous fournissons des services technologiques de bout en bout.',
    },
    solutions: {
      title: 'Nos solutions',
      heroTitle: 'Solutions éprouvées pour des défis complexes',
      heroSubtitle: 'Explorez notre portefeuille de projets réussis et découvrez comment nous aidons les entreprises à prospérer.',
    },
    blog: {
      title: 'Blog et insights',
      heroTitle: 'Dernières perspectives technologiques',
      heroSubtitle: 'Restez informé avec nos derniers articles, tendances et perspectives de l\'industrie.',
      readMore: 'Lire la suite',
    },
    contact: {
      title: 'Contactez-nous',
      heroTitle: 'Entrer en contact',
      heroSubtitle: 'Discutons de la façon dont nous pouvons aider à transformer votre entreprise',
    },
    footer: {
      company: 'Entreprise',
      services: 'Services',
      resources: 'Ressources',
      legal: 'Juridique',
      email: 'E-mail',
      phone: 'Téléphone',
      office: 'Bureau',
      allRightsReserved: 'Tous droits réservés',
    },
    pages: {
      home: {
        hero: {
          title: 'Transformez votre entreprise avec des solutions IT modernes',
          subtitle: 'Responsabiliser les entreprises avec une technologie innovante',
          description: 'Responsabiliser les entreprises avec une technologie innovante, des conseils d\'experts et une transformation numérique transparente.',
        },
        services: {
          title: 'Nos Services',
          subtitle: 'Des solutions informatiques complètes conçues pour faire avancer votre entreprise',
        },
        whyChoose: {
          title: 'Pourquoi choisir TechVoid',
          description: 'Nous combinons une expertise technique approfondie avec une approche axée sur le client pour obtenir des résultats exceptionnels.',
        },
        testimonials: {
          title: 'Témoignages de clients',
          subtitle: 'Découvrez ce que nos clients disent de notre collaboration',
        },
        cta: {
          title: 'Prêt à transformer votre entreprise?',
          description: 'Discutons de la façon dont nous pouvons vous aider à atteindre vos objectifs technologiques',
        },
      },
      about: {
        title: 'À propos de TechVoid',
        subtitle: 'Autonomiser les entreprises grâce à des solutions technologiques innovantes depuis 2009',
        story: 'Notre Histoire',
        values: 'Nos Valeurs',
        team: 'Équipe de direction',
      },
      services: {
        title: 'Nos Services',
        subtitle: 'Des solutions informatiques complètes conçues pour faire avancer votre entreprise',
      },
      solutions: {
        title: 'Nos Solutions',
        subtitle: 'De vrais résultats de vrais projets. Voyez comment nous avons aidé les entreprises à se transformer.',
      },
      blog: {
        title: 'Perspectives Technologiques',
        subtitle: 'Perspectives d\'experts, tendances du secteur et guides techniques de l\'équipe TechVoid',
      },
      contact: {
        title: 'Contactez-nous',
        subtitle: 'Discutons de la façon dont nous pouvons aider à transformer votre entreprise',
        form: {
          firstName: 'Prénom',
          lastName: 'Nom',
          email: 'E-mail',
          phone: 'Téléphone',
          company: 'Entreprise',
          service: 'Service d\'intérêt',
          message: 'Message',
          sendMessage: 'Envoyer le message',
        },
      },
    },
  },
  ar: {
    nav: {
      home: 'الرئيسية',
      about: 'معلومات عنا',
      services: 'الخدمات',
      solutions: 'الحلول',
      blog: 'المدونة',
      contact: 'اتصل بنا',
      getStarted: 'ابدأ الآن',
    },
    homeVariants: {
      modern: 'عصري',
      futuristic: 'مستقبلي',
      corporate: 'شركات',
      creative: 'إبداعي',
    },
    common: {
      learnMore: 'اعرف المزيد',
      readMore: 'اقرأ المزيد',
      viewAll: 'عرض الكل',
      getInTouch: 'تواصل معنا',
      requestConsultation: 'طلب استشارة',
      viewCaseStudy: 'عرض دراسة الحالة',
      loadMore: 'تحميل المزيد من المقالات',
    },
    about: {
      title: 'معلومات عنا',
      heroTitle: 'حلول تقنية رائدة',
      heroSubtitle: 'نحن فريق من المبتكرين المتحمسين المكرسين لتحويل الأعمال من خلال حلول تقنية متطورة.',
      mission: 'مهمتنا',
      missionDesc: 'تمكين الشركات بحلول تقنية مبتكرة تدفع النمو والكفاءة.',
      vision: 'رؤيتنا',
      visionDesc: 'أن نكون الرائد العالمي في الابتكار التقني، ونحول الصناعات في جميع أنحاء العالم.',
      values: 'قيمنا',
      valuesDesc: 'النزاهة والابتكار ونجاح العملاء تقود كل ما نقوم به.',
      clients: 'عملاء سعداء',
      projects: 'مشاريع مكتملة',
      team: 'فريقنا',
      teamDesc: 'تعرف على الخبراء وراء نجاحنا',
      years: 'سنوات الخبرة',
      ctaTitle: 'هل أنت مستعد لتحويل عملك؟',
      ctaSubtitle: 'دعنا نناقش كيف يمكننا مساعدتك في تحقيق أهدافك',
    },
    services: {
      title: 'خدماتنا',
      heroTitle: 'حلول تقنية شاملة',
      heroSubtitle: 'من البنية التحتية السحابية إلى التطبيقات المدعومة بالذكاء الاصطناعي، نقدم خدمات تقنية من البداية إلى النهاية.',
    },
    solutions: {
      title: 'حلولنا',
      heroTitle: 'حلول مثبتة للتحديات المعقدة',
      heroSubtitle: 'استكشف محفظة مشاريعنا الناجحة واكتشف كيف نساعد الشركات على الازدهار.',
    },
    blog: {
      title: 'المدونة والرؤى',
      heroTitle: 'أحدث الرؤى التقنية',
      heroSubtitle: 'ابق على اطلاع بأحدث مقالاتنا واتجاهاتنا ورؤى الصناعة.',
      readMore: 'اقرأ المزيد',
    },
    contact: {
      title: 'اتصل بنا',
      heroTitle: 'تواصل معنا',
      heroSubtitle: 'دعنا نناقش كيف يمكننا المساعدة في تحويل عملك',
    },
    footer: {
      company: 'الشركة',
      services: 'الخدمات',
      resources: 'الموارد',
      legal: 'القانونية',
      email: 'البريد الإلكتروني',
      phone: 'الهاتف',
      office: 'المكتب',
      allRightsReserved: 'جميع الحقوق محفوظة',
    },
    pages: {
      home: {
        hero: {
          title: 'حوّل عملك بحلول تقنية معلومات حديثة',
          subtitle: 'تمكين المؤسسات بالتكنولوجيا المبتكرة',
          description: 'تمكين المؤسسات بالتكنولوجيا المبتكرة والاستشارات المتخصصة والتحول الرقمي السلس.',
        },
        services: {
          title: 'خدماتنا',
          subtitle: 'حلول تقنية معلومات شاملة مصممة لدفع عملك للأمام',
        },
        whyChoose: {
          title: 'لماذا تختار TechVoid',
          description: 'نجمع بين الخبرة التقنية العميقة ونهج يركز على العميل لتقديم نتائج استثنائية.',
        },
        testimonials: {
          title: 'شهادات العملاء',
          subtitle: 'اسمع ما يقوله عملاؤنا عن العمل معنا',
        },
        cta: {
          title: 'هل أنت مستعد لتحويل عملك؟',
          description: 'دعنا نناقش كيف يمكننا مساعدتك في تحقيق أهدافك التقنية',
        },
      },
      about: {
        title: 'عن TechVoid',
        subtitle: 'تمكين الشركات من خلال حلول تقنية مبتكرة منذ عام 2009',
        story: 'قصتنا',
        values: 'قيمنا',
        team: 'فريق القيادة',
      },
      services: {
        title: 'خدماتنا',
        subtitle: 'حلول تقنية معلومات شاملة مصممة لدفع عملك للأمام',
      },
      solutions: {
        title: 'حلولنا',
        subtitle: 'نتائج حقيقية من مشاريع حقيقية. شاهد كيف ساعدنا الشركات على التحول.',
      },
      blog: {
        title: 'رؤى تقنية',
        subtitle: 'رؤى الخبراء واتجاهات الصناعة والأدلة الفنية من فريق TechVoid',
      },
      contact: {
        title: 'تواصل معنا',
        subtitle: 'دعنا نناقش كيف يمكننا المساعدة في تحويل عملك',
        form: {
          firstName: 'الاسم الأول',
          lastName: 'اسم العائلة',
          email: 'البريد الإلكتروني',
          phone: 'الهاتف',
          company: 'الشركة',
          service: 'الخدمة المهتم بها',
          message: 'الرسالة',
          sendMessage: 'إرسال الرسالة',
        },
      },
    },
  },
  zh: {
    nav: {
      home: '首页',
      about: '关于我们',
      services: '服务',
      solutions: '解决方案',
      blog: '博客',
      contact: '联系我们',
      getStarted: '开始使用',
    },
    homeVariants: {
      modern: '现代',
      futuristic: '未来',
      corporate: '企业',
      creative: '创意',
    },
    common: {
      learnMore: '了解更多',
      readMore: '阅读更多',
      viewAll: '查看全部',
      getInTouch: '联系我们',
      requestConsultation: '请求咨询',
      viewCaseStudy: '查看案例研究',
      loadMore: '加载更多文章',
    },
    about: {
      title: '关于我们',
      heroTitle: '开创性技术解决方案',
      heroSubtitle: '我们是一支充满热情的创新团队，致力于通过尖端技术解决方案改变企业。',
      mission: '我们的使命',
      missionDesc: '通过创新的技术解决方案赋能企业，推动增长和效率。',
      vision: '我们的愿景',
      visionDesc: '成为技术创新的全球领导者，改变全球行业。',
      values: '我们的价值观',
      valuesDesc: '诚信、创新和客户成功驱动我们所做的一切。',
      clients: '满意客户',
      projects: '完成项目',
      team: '我们的团队',
      teamDesc: '认识我们成功背后的专家',
      years: '年经验',
      ctaTitle: '准备好转变您的业务了吗？',
      ctaSubtitle: '让我们讨论如何帮助您实现目标',
    },
    services: {
      title: '我们的服务',
      heroTitle: '全面的技术解决方案',
      heroSubtitle: '从云基础设施到人工智能应用程序，我们提供端到端的技术服务。',
    },
    solutions: {
      title: '我们的解决方案',
      heroTitle: '针对复杂挑战的成熟解决方案',
      heroSubtitle: '探索我们成功项目的组合，了解我们如何帮助企业蓬勃发展。',
    },
    blog: {
      title: '博客与见解',
      heroTitle: '最新技术见解',
      heroSubtitle: '通过我们最新的文章、趋势和行业见解保持了解。',
      readMore: '阅读更多',
    },
    contact: {
      title: '联系我们',
      heroTitle: '取得联系',
      heroSubtitle: '让我们讨论如何帮助转变您的业务',
    },
    footer: {
      company: '公司',
      services: '服务',
      resources: '资源',
      legal: '法律',
      email: '电子邮件',
      phone: '电话',
      office: '办公室',
      allRightsReserved: '版权所有',
    },
    pages: {
      home: {
        hero: {
          title: '用现代IT解决方案改变您的业务',
          subtitle: '通过创新技术赋能企业',
          description: '通过创新技术、专家咨询和无缝数字化转型赋能企业。',
        },
        services: {
          title: '我们的服务',
          subtitle: '为推动您的业务发展而量身定制的全面IT解决方案',
        },
        whyChoose: {
          title: '为什么选择TechVoid',
          description: '我们将深厚的技术专长与以客户为先的方法相结合，以提供卓越的成果。',
        },
        testimonials: {
          title: '客户评价',
          subtitle: '听听我们的客户对与我们合作的评价',
        },
        cta: {
          title: '准备好转变您的业务了吗？',
          description: '让我们讨论如何帮助您实现技术目标',
        },
      },
      about: {
        title: '关于TechVoid',
        subtitle: '自2009年以来通过创新技术解决方案赋能企业',
        story: '我们的故事',
        values: '我们的价值观',
        team: '领导团队',
      },
      services: {
        title: '我们的服务',
        subtitle: '为推动您的业务发展而设计的全面IT解决方案',
      },
      solutions: {
        title: '我们的解决方案',
        subtitle: '真实项目的真实结果。了解我们如何帮助企业转型。',
      },
      blog: {
        title: '技术洞察',
        subtitle: '来自TechVoid团队的专家见解、行业趋势和技术指南',
      },
      contact: {
        title: '联系我们',
        subtitle: '让我们讨论如何帮助转变您的业务',
        form: {
          firstName: '名',
          lastName: '姓',
          email: '电子邮件',
          phone: '电话',
          company: '公司',
          service: '感兴趣的服务',
          message: '消息',
          sendMessage: '发送消息',
        },
      },
    },
  },
  ur: {
    nav: {
      home: 'ہوم',
      about: 'ہمارے بارے میں',
      services: 'خدمات',
      solutions: 'حل',
      blog: 'بلاگ',
      contact: 'رابطہ کریں',
      getStarted: 'شروع کریں',
    },
    homeVariants: {
      modern: 'جدید',
      futuristic: 'مستقبل',
      corporate: 'کارپوریٹ',
      creative: 'تخلیقی',
    },
    common: {
      learnMore: 'مزید جانیں',
      readMore: 'مزید پڑھیں',
      viewAll: 'سب دیکھیں',
      getInTouch: 'رابطہ کریں',
      requestConsultation: 'مشاورت کی درخواست کریں',
      viewCaseStudy: 'کیس اسٹڈی دیکھیں',
      loadMore: 'مزید مضامین لوڈ کریں',
    },
    about: {
      title: 'ہمارے بارے میں',
      heroTitle: 'نئی ٹیکنالوجی حل کی پیشکش',
      heroSubtitle: 'ہم پرجوش جدت پسندوں کی ایک ٹیم ہیں جو جدید ٹیکنالوجی حل کے ذریعے کاروبار کو تبدیل کرنے کے لیے وقف ہیں۔',
      mission: 'ہمارا مشن',
      missionDesc: 'کاروباروں کو جدید ٹیکنالوجی حل سے بااختیار بنانا جو ترقی اور کارکردگی کو آگے بڑھاتے ہیں۔',
      vision: 'ہمارا وژن',
      visionDesc: 'ٹیکنالوجی جدت میں عالمی رہنما بننا، دنیا بھر میں صنعتوں کو تبدیل کرنا۔',
      values: 'ہماری اقدار',
      valuesDesc: 'دیانتداری، جدت اور کلائنٹ کی کامیابی ہمارے ہر کام کو آگے بڑھاتے ہیں۔',
      clients: 'خوش کلائنٹس',
      projects: 'مکمل منصوبے',
      team: 'ہماری ٹیم',
      teamDesc: 'ہماری کامیابی کے پیچھے ماہرین سے ملیں',
      years: 'سال تجربہ',
      ctaTitle: 'اپنے کاروبار کو تبدیل کرنے کے لیے تیار ہیں؟',
      ctaSubtitle: 'آئیے بات کریں کہ ہم آپ کے اہداف کو حاصل کرنے میں کیسے مدد کر سکتے ہیں',
    },
    services: {
      title: 'ہماری خدمات',
      heroTitle: 'جامع ٹیکنالوجی حل',
      heroSubtitle: 'کلاؤڈ انفراسٹرکچر سے لے کر AI سے چلنے والی ایپلیکیشنز تک، ہم شروع سے آخر تک ٹیکنالوجی خدمات فراہم کرتے ہیں۔',
    },
    solutions: {
      title: 'ہمارے حل',
      heroTitle: 'پیچیدہ چیلنجز کے لیے ثابت شدہ حل',
      heroSubtitle: 'ہمارے کامیاب منصوبوں کے پورٹ فولیو کو دریافت کریں اور جانیں کہ ہم کاروباروں کو کامیاب ہونے میں کیسے مدد کرتے ہیں۔',
    },
    blog: {
      title: 'بلاگ اور بصیرت',
      heroTitle: 'تازہ ترین ٹیکنالوجی بصیرت',
      heroSubtitle: 'ہمارے تازہ ترین مضامین، رجحانات، اور صنعت کی بصیرت کے ساتھ باخبر رہیں۔',
      readMore: 'مزید پڑھیں',
    },
    contact: {
      title: 'ہم سے رابطہ کریں',
      heroTitle: 'رابطے میں رہیں',
      heroSubtitle: 'آئیے بات کریں کہ ہم آپ کے کاروبار کو تبدیل کرنے میں کیسے مدد کر سکتے ہیں',
    },
    footer: {
      company: 'کمپنی',
      services: 'خدمات',
      resources: 'وسائل',
      legal: 'قانونی',
      email: 'ای میل',
      phone: 'فون',
      office: 'دفتر',
      allRightsReserved: 'تمام حقوق محفوظ ہیں',
    },
    pages: {
      home: {
        hero: {
          title: 'جدید IT حل کے ساتھ اپنے کاروبار کو تبدیل کریں',
          subtitle: 'جدید ٹیکنالوجی سے کاروبار کو بااختیار بنانا',
          description: 'جدید ٹیکنالوجی، ماہرانہ مشاورت، اور ہموار ڈیجیٹل تبدیلی کے ساتھ کاروبار کو بااختیار بنانا۔',
        },
        services: {
          title: 'ہماری خدمات',
          subtitle: 'آپ کے کاروبار کو آگے بڑھانے کے لیے مکمل IT حل',
        },
        whyChoose: {
          title: 'TechVoid کیوں منتخب کریں',
          description: 'ہم گہری تکنیکی مہارت کو کلائنٹ پہلے نقطہ نظر کے ساتھ ملاتے ہیں تاکہ غیر معمولی نتائج فراہم کریں۔',
        },
        testimonials: {
          title: 'کلائنٹ کی رائے',
          subtitle: 'سنیں کہ ہمارے کلائنٹس ہمارے ساتھ کام کرنے کے بارے میں کیا کہتے ہیں',
        },
        cta: {
          title: 'اپنے کاروبار کو تبدیل کرنے کے لیے تیار ہیں؟',
          description: 'آئیے بات کریں کہ ہم آپ کے ٹیکنالوجی اہداف کو حاصل کرنے میں کیسے مدد کر سکتے ہیں',
        },
      },
      about: {
        title: 'TechVoid کے بارے میں',
        subtitle: '2009 سے جدید ٹیکنالوجی حل کے ذریعے کاروبار کو بااختیار بنانا',
        story: 'ہماری کہانی',
        values: 'ہماری اقدار',
        team: 'قیادت ٹیم',
      },
      services: {
        title: 'ہماری خدمات',
        subtitle: 'آپ کے کاروبار کو آگے بڑھانے کے لیے ڈیزائن کردہ مکمل IT حل',
      },
      solutions: {
        title: 'ہمارے حل',
        subtitle: 'حقیقی منصوبوں سے حقیقی نتائج۔ دیکھیں کہ ہم نے کاروباروں کی تبدیلی میں کیسے مدد کی ہے۔',
      },
      blog: {
        title: 'ٹیک بصیرت',
        subtitle: 'TechVoid ٹیم سے ماہرین کی بصیرت، صنعت کے رجحانات، اور تکنیکی گائیڈز',
      },
      contact: {
        title: 'رابطہ کریں',
        subtitle: 'آئیے بات کریں کہ ہم آپ کے کاروبار کی تبدیلی میں کیسے مدد کر سکتے ہیں',
        form: {
          firstName: 'پہلا نام',
          lastName: 'آخری نام',
          email: 'ای میل',
          phone: 'فون',
          company: 'کمپنی',
          service: 'دلچسپی کی خدمت',
          message: 'پیغام',
          sendMessage: 'پیغام بھیجیں',
        },
      },
    },
  },
};

export const languageNames: Record<Language, string> = {
  en: 'English',
  fr: 'Français',
  ar: 'العربية',
  zh: '中文',
  ur: 'اردو',
};

export const rtlLanguages: Language[] = ['ar', 'ur'];
