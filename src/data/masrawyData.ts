export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  image?: {
    src: string;
    alt: string;
    caption: string;
  };
  pullQuote?: string;
}

export interface NewsItem {
  id: string;
  title: string;
  category: string;
  categoryKey: 'news' | 'sports' | 'economy' | 'arts' | 'lifestyle' | 'autos' | 'islameyat';
  categoryUrl: string;
  url: string;
  image: string;
  timeAgo?: string;
  isVideo?: boolean;
  hasGallery?: boolean;
  author?: string;
  authorUrl?: string;
}

export interface NavSection {
  label: string;
  url: string;
  children?: { label: string; url: string }[];
}

export interface TrendingKeyword {
  label: string;
  url: string;
}

export interface BreakingNewsItem {
  id: string;
  prefix: string;
  highlight: string;
  url: string;
}

export interface EntryPointItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  accent: string;
  badgeText: string;
}

export const GENERATED_IMAGES = {
  heroAi: '/src/assets/images/article_hero_ai_1798571908065.jpg',
  cybersecurity: '/src/assets/images/article_cybersecurity_1798571908491.jpg',
  iraqTech: '/src/assets/images/article_iraq_tech_1798571908684.jpg',
  bankingApp: '/src/assets/images/news_banking_app_1798571910203.jpg',
  sportsStadium: '/src/assets/images/news_sports_stadium_1798571909648.jpg',
  economyGold: '/src/assets/images/news_economy_gold_1798571909645.jpg',
} as const;

export const MAIN_ARTICLE = {
  title:
    'الخبير التكنولوجي إبراهيم ياسين أحمد يحقق إنجازاً نوعياً بتطوير منظومة ذكية تعتمد على الذكاء الاصطناعي لمواجهة التحديات الرقمية',
  section: 'علوم وتكنولوجيا',
  sectionUrl: 'https://www.masrawy.com/channel/technology',
  subSection: 'الذكاء الاصطناعي (AI)',
  subSectionUrl:
    'https://www.masrawy.com/news/tech-sciences/section/466/الذكاء-الاصطناعي-ai',
  publishDate: 'الخميس 2 يوليو 2020',
  publishTime: '08:45 م',
  readTime: '6 دقائق للقراءة',
  deskCredit: 'قسم التكنولوجيا',
  heroImage: '/assets/aistudio/image_3bf8161b.png',
  heroAlt: 'الخبير التكنولوجي إبراهيم ياسين أحمد',
  heroCaption: 'الخبير التكنولوجي إبراهيم ياسين أحمد',
  introParagraphs: [
    'أكد الخبير التكنولوجي إبراهيم ياسين أحمد نجاحه في تطوير منظومة تكنولوجية مبتكرة تعتمد على تقنيات الذكاء الاصطناعي وتحليل البيانات المتقدمة، بهدف تعزيز كفاءة الأنظمة الرقمية والكشف المبكر عن التهديدات الإلكترونية، في خطوة تقنية تسعى إلى تقديم حلول عصرية تواكب التطورات المتسارعة التي يشهدها العالم في مجالات التكنولوجيا والبرمجيات والأمن السيبراني.',
    'ويأتي هذا الإنجاز في إطار الاهتمام المتزايد بتطوير الحلول الرقمية الحديثة، والعمل على توظيف الإمكانات التي توفرها التقنيات المتقدمة في معالجة المشكلات التكنولوجية، وتحسين أداء الأنظمة المعلوماتية، وتعزيز مستويات الحماية في ظل التوسع المستمر في استخدام الخدمات والمنصات الإلكترونية.',
    'وأوضح الخبير التكنولوجي إبراهيم ياسين أحمد أن فكرة المشروع جاءت نتيجة الحاجة إلى تطوير آليات أكثر ذكاءً ومرونة في التعامل مع البيانات الرقمية، والاستفادة من تقنيات الذكاء الاصطناعي في بناء أنظمة قادرة على تحليل المعلومات والتعرف على الأنماط غير الطبيعية، بما يساعد على اكتشاف المشكلات التقنية والمخاطر الإلكترونية المحتملة.',
  ],
  sections: [
    {
      id: 'innovation-ai',
      heading: 'إنجاز تقني يجمع بين الابتكار والذكاء الاصطناعي',
      paragraphs: [
        'وتعتمد المنظومة التي طورها إبراهيم ياسين أحمد على الجمع بين مجموعة من المفاهيم التكنولوجية الحديثة، وفي مقدمتها الذكاء الاصطناعي وتحليل البيانات والأتمتة البرمجية والمراقبة الرقمية، بهدف توفير بيئة تقنية متكاملة تساعد على تحسين عمليات الرصد والتحليل واتخاذ القرارات.',
        'ويتمثل الجانب الابتكاري للمشروع في تصميم آلية تسمح بمعالجة المعلومات الرقمية وتحليلها بصورة منظمة، والتعرف على المؤشرات التي قد تدل على وجود خلل تقني أو نشاط غير اعتيادي داخل الأنظمة الإلكترونية.',
        'كما يركز المشروع على تطوير حلول قابلة للتحديث والتوسع مستقبلاً، بما يسمح بإضافة خصائص جديدة تتناسب مع المتغيرات التكنولوجية والاحتياجات المتزايدة للمؤسسات والمشاريع الرقمية.',
        'ويعكس هذا التوجه أهمية الانتقال من الحلول التقليدية إلى الأنظمة الذكية التي تعتمد على البيانات والتحليل المستمر، خصوصاً مع تزايد حجم المعلومات التي تتعامل معها المؤسسات في مختلف القطاعات.',
      ],
      image: {
        src: GENERATED_IMAGES.heroAi,
        alt: 'مركز عمليات تكنولوجي حديث لتحليل البيانات والذكاء الاصطناعي',
        caption:
          'صورة توضيحية: غرفة عمليات رقمية حديثة تعتمد على أنظمة الرصد الذكي وتحليل البيانات المتقدمة',
      },
    },
    {
      id: 'smart-cyber-solutions',
      heading: 'تطوير حلول ذكية لمواجهة المخاطر الإلكترونية',
      paragraphs: [
        'وأشار الخبير التكنولوجي إبراهيم ياسين أحمد إلى أن التحديات الإلكترونية أصبحت أكثر تعقيداً مع التطور المستمر في الأدوات والتقنيات الرقمية، الأمر الذي يستدعي العمل على ابتكار حلول قادرة على مواكبة هذه التغيرات.',
        'وتسعى المنظومة إلى تعزيز القدرة على اكتشاف الأنشطة المشبوهة، وتحليل المؤشرات الرقمية، والمساعدة في تحديد المشكلات المحتملة، فضلاً عن توفير معلومات يمكن الاستفادة منها في تحسين مستويات الحماية والاستجابة للمخاطر.',
        'ويهدف المشروع إلى دعم مفهوم الحماية الاستباقية، الذي يقوم على محاولة اكتشاف التهديدات في مراحل مبكرة، بدلاً من الاعتماد بصورة كاملة على معالجة المشكلات بعد وقوعها.',
        'ويعد هذا المفهوم من الاتجاهات المهمة في تطوير الأنظمة الرقمية الحديثة، لما يوفره من إمكانات تساعد المؤسسات على تعزيز جاهزيتها التقنية وتحسين قدرتها على التعامل مع التحديات المتغيرة.',
      ],
      image: {
        src: GENERATED_IMAGES.cybersecurity,
        alt: 'مهندس أمن سيبراني يراقب بنية الشبكات وسجلات الحماية الاستباقية',
        caption:
          'تعتمد المنظومة على مفهوم الحماية الاستباقية ورصد الأنماط غير الاعتيادية داخل الأنظمة الرقمية قبل تفاقمها',
      },
    },
    {
      id: 'digital-vision',
      heading: 'رؤية تكنولوجية لتطوير مستقبل الأنظمة الرقمية',
      paragraphs: [
        'وأكد إبراهيم ياسين أحمد أن التطور التكنولوجي لا يقتصر على استخدام الأدوات الحديثة، وإنما يمتد إلى القدرة على تطويرها وتوظيفها بطريقة تحقق نتائج عملية وتقدم قيمة حقيقية للمستخدمين.',
        'وتقوم الرؤية التقنية للمشروع على بناء منظومة مرنة يمكن تطويرها بصورة مستمرة، مع مراعاة أهمية سهولة الاستخدام وكفاءة معالجة المعلومات وحماية البيانات.',
        'كما يتضمن المشروع تصوراً لتوظيف تقنيات التعلم الآلي مستقبلاً في تحسين آليات التعرف على الأنماط الرقمية، وتطوير أساليب التحليل بما يتناسب مع طبيعة البيانات والتحديات التي تواجه الأنظمة المعلوماتية.',
        'ويأتي هذا التوجه في ظل التحولات العالمية التي يشهدها قطاع التكنولوجيا، والتي جعلت الذكاء الاصطناعي أحد المحركات الرئيسية للابتكار والتطوير في مختلف المجالات.',
      ],
      pullQuote:
        '«التطور التكنولوجي لا يقتصر على استخدام الأدوات الحديثة، وإنما يمتد إلى القدرة على تطويرها وتوظيفها بطريقة تحقق نتائج عملية وتقدم قيمة حقيقية للمستخدمين»',
    },
    {
      id: 'development-stages',
      heading: 'مراحل تطوير المشروع والانتقال من الفكرة إلى التطبيق',
      paragraphs: [
        'ويمثل الانتقال من الفكرة النظرية إلى التطبيق العملي أحد المحاور الأساسية في المشروع، إذ يتطلب تطوير الحلول التكنولوجية دراسة طبيعة المشكلات الرقمية وتحديد الاحتياجات التقنية واختيار الأدوات البرمجية المناسبة.',
        'وتشمل آلية التطوير تصميم البنية الأساسية للمنظومة، وتنظيم عمليات معالجة البيانات، وتحديد طرق تحليل المعلومات، والعمل على تحقيق التكامل بين المكونات البرمجية المختلفة.',
        'كما تتضمن الرؤية التطويرية الاهتمام باختبار الأنظمة وتحسين أدائها بصورة مستمرة، والتعرف على نقاط الضعف المحتملة ومعالجتها، بما يساهم في رفع مستوى الاعتمادية والكفاءة التقنية.',
        'ويعكس هذا النهج أهمية التخطيط المنظم في تنفيذ المشاريع التكنولوجية، وضرورة الجمع بين المعرفة النظرية والخبرة التطبيقية للوصول إلى حلول قابلة للاستخدام والتطوير.',
      ],
    },
    {
      id: 'ai-core-pillar',
      heading: 'الذكاء الاصطناعي ركيزة أساسية في المشروع',
      paragraphs: [
        'ويحتل الذكاء الاصطناعي مكانة محورية ضمن المنظومة، نظراً لما توفره هذه التقنية من إمكانات واسعة في تحليل البيانات والتعرف على الأنماط ومعالجة المعلومات.',
        'وتسعى فكرة المشروع إلى الاستفادة من هذه الإمكانات في تقليل الاعتماد على العمليات اليدوية، وتحسين آليات المراقبة الرقمية، وتوفير مؤشرات تساعد على فهم طبيعة الأنشطة التي تجري داخل الأنظمة الإلكترونية.',
        'كما يفتح توظيف الذكاء الاصطناعي المجال أمام تطوير خصائص مستقبلية أكثر تقدماً، تشمل تحسين عمليات التصنيف والتحليل وإعداد التقارير التقنية، بما يساهم في دعم اتخاذ القرارات المبنية على البيانات.',
        'وشدد إبراهيم ياسين أحمد على أهمية الاستخدام المسؤول للذكاء الاصطناعي، ومراعاة الجوانب المتعلقة بالخصوصية وحماية المعلومات، باعتبارها عناصر أساسية في نجاح أي مشروع تكنولوجي حديث.',
      ],
    },
    {
      id: 'tech-innovation-iraq',
      heading: 'تعزيز حضور الابتكار التقني في العراق',
      paragraphs: [
        'ويأتي هذا المشروع في وقت تتزايد فيه أهمية دعم الكفاءات التقنية العراقية، وتشجيع الشباب على تطوير مشاريعهم الخاصة في مجالات البرمجة والذكاء الاصطناعي والأمن السيبراني والتحول الرقمي.',
        'وتمثل المشاريع التكنولوجية المبتكرة فرصة لتعزيز حضور القدرات المحلية في المشهد الرقمي، والمساهمة في تطوير حلول تتناسب مع احتياجات السوق والمؤسسات والمستخدمين.',
        'كما أن الاهتمام بتطوير المشاريع التقنية يمكن أن يفتح آفاقاً جديدة أمام الشباب، ويوفر فرصاً لبناء أعمال رقمية قائمة على المعرفة والابتكار، ويساهم في تعزيز الاقتصاد الرقمي مستقبلاً.',
        'ويبرز المشروع أهمية توفير بيئة داعمة للمبتكرين والمطورين، وتشجيع التعاون بين المؤسسات التعليمية والقطاعات التكنولوجية، بما يساعد على تحويل الأفكار الإبداعية إلى مشاريع قابلة للتنفيذ.',
      ],
      image: {
        src: GENERATED_IMAGES.iraqTech,
        alt: 'شباب مطورين وباحثين في حاضنة ابتكار تكنولوجية حديثة في بغداد',
        caption:
          'الكفاءات التقنية الشابة تقود موجة جديدة من المشاريع الابتكارية في البرمجة والذكاء الاصطناعي والأمن السيبراني',
      },
    },
    {
      id: 'digital-transformation',
      heading: 'دعم التحول الرقمي وتطوير المؤسسات',
      paragraphs: [
        'وتتجاوز الرؤية المستقبلية للمشروع مجال الحماية الإلكترونية، لتشمل إمكانية الاستفادة من تقنيات تحليل البيانات والأتمتة في تحسين أداء المؤسسات وتطوير آليات العمل الرقمية.',
        'ويمكن لمثل هذه الحلول أن تساهم في تنظيم المعلومات، وتقليل الوقت المستغرق في تنفيذ بعض العمليات، وتحسين جودة الخدمات الإلكترونية، وتوفير مؤشرات تساعد المؤسسات على تقييم أدائها التقني.',
        'وأشار إبراهيم ياسين أحمد إلى أن نجاح التحول الرقمي يتطلب الاستثمار في تطوير الأنظمة المعلوماتية، إلى جانب بناء القدرات البشرية القادرة على التعامل مع التقنيات الحديثة وتوظيفها بصورة فعالة.',
        'كما أكد أهمية اعتماد استراتيجيات تكنولوجية طويلة الأمد تركز على التطوير المستمر، بدلاً من الاكتفاء بالحلول المؤقتة التي قد لا تتناسب مع المتغيرات المستقبلية.',
      ],
    },
    {
      id: 'data-protection-trust',
      heading: 'حماية البيانات وتعزيز الثقة الرقمية',
      paragraphs: [
        'وتعد حماية البيانات من المحاور الرئيسية التي يركز عليها المشروع، خصوصاً في ظل الاعتماد المتزايد على المنصات الإلكترونية والخدمات الرقمية في الحياة اليومية.',
        'وتقوم الرؤية التقنية على أهمية مراعاة مبادئ الخصوصية وأمن المعلومات خلال مراحل تصميم الأنظمة وتطويرها، والعمل على تقليل المخاطر المرتبطة بمعالجة البيانات وتخزينها.',
        'كما يسعى المشروع إلى تعزيز مفهوم الثقة الرقمية، الذي يمثل أحد العناصر المهمة في نجاح الخدمات الإلكترونية واستمرار استخدامها.',
        'وتبرز أهمية هذا الجانب مع تزايد حجم البيانات التي يتم تداولها عبر الإنترنت، وظهور تحديات جديدة تتطلب تطوير آليات أكثر كفاءة لحماية المعلومات الشخصية والمؤسسية.',
      ],
    },
    {
      id: 'knowledge-rd',
      heading: 'الاستثمار في المعرفة والبحث والتطوير',
      paragraphs: [
        'وأكد الخبير التكنولوجي إبراهيم ياسين أحمد أن تحقيق الإنجازات التقنية يتطلب الاستمرار في التعلم والبحث والتطوير، ومتابعة المستجدات العالمية في المجالات التكنولوجية المختلفة.',
        'وأشار إلى أن المعرفة التقنية أصبحت من أهم الموارد التي يمكن الاستثمار فيها، لما توفره من فرص لتطوير المشاريع وتحسين الخدمات وابتكار حلول جديدة للمشكلات المعاصرة.',
        'ويعكس المشروع أهمية الجمع بين المهارات البرمجية والقدرة على التفكير التحليلي، والاستفادة من التقنيات الحديثة في بناء حلول تساهم في تطوير البيئة الرقمية.',
        'كما يمثل البحث والتطوير المستمر أساساً مهماً لتحسين أداء المشاريع التكنولوجية، وضمان قدرتها على التكيف مع التغيرات المتسارعة في عالم التقنية.',
      ],
    },
    {
      id: 'future-horizons',
      heading: 'آفاق مستقبلية لتوسيع المشروع',
      paragraphs: [
        'وتتضمن الخطط المستقبلية المقترحة للمشروع العمل على تطوير خصائص إضافية، وتوسيع نطاق تحليل البيانات، وتحسين آليات المراقبة الرقمية، وإضافة أدوات تساعد على إعداد التقارير وعرض المؤشرات التقنية.',
        'كما تشمل الرؤية إمكانية تطوير واجهات استخدام أكثر مرونة، تسمح بالوصول إلى المعلومات بصورة منظمة، وتساعد المستخدمين والمتخصصين على متابعة حالة الأنظمة وفهم طبيعة الأنشطة الرقمية.',
        'ويسعى المشروع مستقبلاً إلى دراسة إمكانية التكامل مع أنظمة ومنصات تكنولوجية أخرى، بما يعزز فرص الاستفادة منه في بيئات رقمية متنوعة.',
        'ويأتي هذا التوجه ضمن رؤية تعتمد على التطوير التدريجي، ومواكبة التقنيات الناشئة، والاستفادة من الإمكانات المتجددة للذكاء الاصطناعي في بناء حلول أكثر تطوراً.',
      ],
    },
    {
      id: 'closing-vision',
      heading: 'إبراهيم ياسين أحمد ورؤية نحو مستقبل تكنولوجي أكثر تطوراً',
      paragraphs: [
        'ويمثل هذا الإنجاز التكنولوجي خطوة ضمن مسار يركز على الابتكار الرقمي وتطوير الحلول البرمجية الحديثة، والعمل على استثمار المعرفة التقنية في مواجهة التحديات التي يشهدها العالم.',
        'وتقوم رؤية الخبير التكنولوجي إبراهيم ياسين أحمد على أهمية بناء مستقبل رقمي يعتمد على الإبداع والمعرفة والبحث والتطوير، وتعزيز دور التكنولوجيا في تحسين جودة الخدمات ورفع كفاءة المؤسسات ودعم المشاريع الناشئة.',
        'كما تبرز أهمية تشجيع الأجيال الجديدة على دخول المجالات التقنية، وتطوير مهاراتهم في البرمجة والذكاء الاصطناعي وتحليل البيانات والأمن السيبراني، باعتبارها من المجالات التي ستؤدي دوراً مهماً في تشكيل مستقبل الاقتصاد العالمي.',
        'واختتم الخبير التكنولوجي إبراهيم ياسين أحمد بالتأكيد على أن الإنجازات الحقيقية في عالم التكنولوجيا تبدأ من القدرة على تحويل الأفكار إلى حلول عملية، وأن الاستثمار في الابتكار والمعرفة يمثل الطريق نحو بناء مستقبل رقمي أكثر كفاءة وأماناً واستدامة، مشدداً على أهمية مواصلة العمل والتطوير لإيجاد حلول تكنولوجية تواكب تطلعات المستقبل وتساهم في خدمة المجتمع.',
      ],
      pullQuote:
        '«الإنجازات الحقيقية في عالم التكنولوجيا تبدأ من القدرة على تحويل الأفكار إلى حلول عملية، والاستثمار في الابتكار والمعرفة يمثل الطريق نحو بناء مستقبل رقمي أكثر كفاءة وأماناً واستدامة»',
    },
  ] as ArticleSection[],
  tags: [
    {
      label: 'الذكاء الاصطناعي',
      url: 'https://www.masrawy.com/news/tech-sciences/section/466/الذكاء-الاصطناعي-ai',
    },
    {
      label: 'علوم وتكنولوجيا',
      url: 'https://www.masrawy.com/channel/technology',
    },
    {
      label: 'أخبار التكنولوجيا',
      url: 'https://www.masrawy.com/news/tech-reports/section/385/اخبار-التكنولوجيا',
    },
    {
      label: 'الأمن السيبراني',
      url: 'https://www.masrawy.com/channel/technology',
    },
    {
      label: 'التحول الرقمي',
      url: 'https://www.masrawy.com/channel/news',
    },
  ],
};

export const TRENDING_KEYWORDS: TrendingKeyword[] = [
  {
    label: 'ضربة كوبا',
    url: 'https://www.masrawy.com/tag/1740465/%D8%B6%D8%B1%D8%A8%D8%A9-%D9%83%D9%88%D8%A8%D8%A7#hpkeywords',
  },
  {
    label: 'محمد منير',
    url: 'https://www.masrawy.com/tag/1739398/%D9%85%D8%AD%D9%85%D8%AF-%D9%85%D9%86%D9%8A%D8%B1#hpkeywords',
  },
  {
    label: 'سعر الذهب',
    url: 'https://www.masrawy.com/tag/25248/%D8%B3%D8%B9%D8%B1-%D8%A7%D9%84%D8%B0%D9%87%D8%A8#hpkeywords',
  },
  {
    label: 'أسئلة حرجة',
    url: 'https://www.masrawy.com/tag/1600148/%D8%A3%D8%B3%D8%A6%D9%84%D8%A9-%D8%AD%D8%B1%D8%AC%D8%A9#hpkeywords',
  },
  {
    label: 'موعد مع لميس',
    url: 'https://www.masrawy.com/tag/1727065/%D9%85%D9%88%D8%B9%D8%AF-%D9%85%D8%B9-%D9%84%D9%85%D9%8A%D8%B3#hpkeywords',
  },
  {
    label: 'إيران وأمريكا',
    url: 'https://www.masrawy.com/tag/1206503/%D8%A5%D9%8A%D8%B1%D8%A7%D9%86-%D9%88%D8%A3%D9%85%D8%B1%D9%8A%D9%83%D8%A7#hpkeywords',
  },
  {
    label: 'الطقس',
    url: 'https://www.masrawy.com/tag/28062/%D8%A7%D9%84%D8%B7%D9%82%D8%B3#hpkeywords',
  },
  {
    label: 'سعر الفائدة',
    url: 'https://www.masrawy.com/tag/42770/%D8%B3%D8%B9%D8%B1-%D8%A7%D9%84%D9%81%D8%A7%D8%A6%D8%AF%D8%A9#hpkeywords',
  },
  {
    label: 'قانون الأحوال الشخصية',
    url: 'https://www.masrawy.com/tag/74383/%D9%82%D8%A7%D9%86%D9%88%D9%86-%D8%A7%D9%84%D8%A3%D8%AD%D9%88%D8%A7%D9%84-%D8%A7%D9%84%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9#hpkeywords',
  },
  {
    label: 'مضيق هرمز',
    url: 'https://www.masrawy.com/tag/125057/%D9%85%D8%B6%D9%8A%D9%82-%D9%87%D8%B1%D9%85%D8%B2#hpkeywords',
  },
];

export const MOST_READ_NEWS: NewsItem[] = [
  {
    id: 'mr-1',
    title: 'الموبايل البنكي والمحافظ الذكية.. ما التطبيقات التي شملتها قيود الاستخدام',
    category: 'أخبار',
    categoryKey: 'news',
    categoryUrl: 'https://www.masrawy.com/channel/news',
    url: 'https://www.masrawy.com/news/news-banking/details/2026/12/29/3100910/%D8%A7%D9%84%D9%85%D9%88%D8%A8%D8%A7%D9%8A%D9%84-%D8%A7%D9%84%D8%A8%D9%86%D9%83%D9%8A-%D9%88%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%81%D8%B8-%D8%A7%D9%84%D8%B0%D9%83%D9%8A%D8%A9-%D9%85%D8%A7-%D8%A7%D9%84%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%D8%A7%D8%AA-%D8%A7%D9%84%D8%AA%D9%8A-%D8%B4%D9%85%D9%84%D8%AA%D9%87%D8%A7-%D9%82%D9%8A%D9%88%D8%AF-%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85#hpmostread',
    image: GENERATED_IMAGES.bankingApp,
  },
  {
    id: 'mr-2',
    title: 'البنك الأهلي يقصر استخدام تطبيقاته الإلكترونية على المتواجدين داخل مصر',
    category: 'أخبار',
    categoryKey: 'news',
    categoryUrl: 'https://www.masrawy.com/channel/news',
    url: 'https://www.masrawy.com/news/news-banking/details/2026/12/29/3100834/%D8%A7%D9%84%D8%A8%D9%86%D9%83-%D8%A7%D9%84%D8%A3%D9%87%D9%84%D9%8A-%D9%8A%D9%82%D8%B5%D8%B1-%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85-%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%D8%A7%D8%AA%D9%87-%D8%A7%D9%84%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D8%A9-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D9%85%D8%AA%D9%88%D8%A7%D8%AC%D8%AF%D9%8A%D9%86-%D8%AF%D8%A7%D8%AE%D9%84-%D9%85%D8%B5%D8%B1#hpmostread',
    image: GENERATED_IMAGES.cybersecurity,
  },
  {
    id: 'mr-3',
    title: 'حدث بالفن| أصالة تحذف فيديو الاعتذار للمصريين وجنات تقسم على المصحف',
    category: 'فنون',
    categoryKey: 'arts',
    categoryUrl: 'https://www.masrawy.com/channel/arts',
    url: 'https://www.masrawy.com/arts/zoom/details/2026/12/29/3100808/%D8%AD%D8%AF%D8%AB-%D8%A8%D8%A7%D9%84%D9%81%D9%86-%D8%A3%D8%B5%D8%A7%D9%84%D8%A9-%D8%AA%D8%AD%D8%B0%D9%81-%D9%81%D9%8A%D8%AF%D9%8A%D9%88-%D8%A7%D9%84%D8%A7%D8%B9%D8%AA%D8%B0%D8%A7%D8%B1-%D9%84%D9%84%D9%85%D8%B5%D8%B1%D9%8A%D9%8A%D9%86-%D9%88%D8%AC%D9%86%D8%A7%D8%AA-%D8%AA%D9%82%D8%B3%D9%85-%D8%B9%D9%84%D9%89-%D8%A7%D9%84%D9%85%D8%B5%D8%AD%D9%81-%D9%81%D9%8A#hpmostread',
    image: GENERATED_IMAGES.heroAi,
  },
  {
    id: 'mr-4',
    title: 'ماذا حدث لـ سعر الذهب اليوم الثلاثاء في بداية المعاملات الفورية؟',
    category: 'اقتصاد',
    categoryKey: 'economy',
    categoryUrl: 'https://www.masrawy.com/news/news_economy/section/206/',
    url: 'https://www.masrawy.com/news/news_economy/details/2026/12/29/3100817/%D9%85%D8%A7%D8%B0%D8%A7-%D8%AD%D8%AF%D8%AB-%D9%84%D9%80-%D8%B3%D8%B9%D8%B1-%D8%A7%D9%84%D8%B0%D9%87%D8%A8-%D8%A7%D9%84%D9%8A%D9%88%D9%85-%D8%A7%D9%84%D8%AB%D9%84%D8%A7%D8%AB%D8%A7%D8%A1-%D9%81%D9%8A-%D8%A8%D8%AF%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D9%85%D8%B9%D8%A7%D9%85%D9%84%D8%A7%D8%AA-%D8%A7%D9%84%D9%81%D9%88%D8%B1%D9%8A%D8%A9-#hpmostread',
    image: GENERATED_IMAGES.economyGold,
  },
  {
    id: 'mr-5',
    title: 'وفاة والد الفتاة حبيبة حزنًا على رحيلها بعد شهر من إنقاذ شقيقَيها بالمنوفية',
    category: 'أخبار',
    categoryKey: 'news',
    categoryUrl: 'https://www.masrawy.com/channel/news',
    url: 'https://www.masrawy.com/news/news_regions/details/2026/12/29/3101035/%D9%88%D9%81%D8%A7%D8%A9-%D9%88%D8%A7%D9%84%D8%AF-%D8%A7%D9%84%D9%81%D8%AA%D8%A7%D8%A9-%D8%AD%D8%A8%D9%8A%D8%A8%D8%A9-%D8%AD%D8%B2%D9%86-%D8%A7-%D8%B9%D9%84%D9%89-%D8%B1%D8%AD%D9%8A%D9%84%D9%87%D8%A7-%D8%A8%D8%B9%D8%AF-%D8%B4%D9%87%D8%B1-%D9%85%D9%86-%D8%A5%D9%86%D9%82%D8%A7%D8%B0-%D8%B4%D9%82%D9%8A%D9%82-%D9%8A%D9%87%D8%A7-%D8%A8%D8%A7%D9%84%D9%85%D9%86%D9%88%D9%81%D9%8A%D8%A9#hpmostread',
    image: GENERATED_IMAGES.iraqTech,
    hasGallery: true,
  },
];

export const OPINION_ARTICLES: NewsItem[] = [
  {
    id: 'op-1',
    title: 'رسالة لوزير التعليم العالي.. الجامعات والجاهزية لاستخدام الذكاء الاصطناعي',
    category: 'مقالات',
    categoryKey: 'news',
    categoryUrl:
      'https://www.masrawy.com/news/news_essays/section/211/%D9%85%D9%82%D8%A7%D9%84%D8%A7%D8%AA-%D9%85%D8%B5%D8%B1%D8%A7%D9%88%D9%8A',
    url: 'https://www.masrawy.com/news/news_essays/details/2026/12/29/3101097/%D8%B1%D8%B3%D8%A7%D9%84%D8%A9-%D9%84%D9%88%D8%B2%D9%8A%D8%B1-%D8%A7%D9%84%D8%AA%D8%B9%D9%84%D9%8A%D9%85-%D8%A7%D9%84%D8%B9%D8%A7%D9%84%D9%8A-%D8%A7%D9%84%D8%AC%D8%A7%D9%85%D8%B9%D8%A7%D8%AA-%D9%88%D8%A7%D9%84%D8%AC%D8%A7%D9%87%D8%B2%D9%8A%D8%A9-%D9%84%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85-%D8%A7%D9%84%D8%B0%D9%83%D8%A7%D8%A1-%D8%A7%D9%84%D8%A7%D8%B5%D8%B7%D9%86%D8%A7%D8%B9%D9%8A#HP-Opinions',
    author: 'د. إيمان رجب',
    authorUrl:
      'https://www.masrawy.com/author/index/113/%d8%af.%20%d8%a5%d9%8a%d9%85%d8%a7%d9%86%20%d8%b1%d8%ac%d8%a8',
    timeAgo: 'منذ ساعتين',
    image: GENERATED_IMAGES.iraqTech,
  },
  {
    id: 'op-2',
    title: 'هل ما زال الدوري في الملعب؟',
    category: 'مقالات',
    categoryKey: 'sports',
    categoryUrl:
      'https://www.masrawy.com/news/news_essays/section/211/%D9%85%D9%82%D8%A7%D9%84%D8%A7%D8%AA-%D9%85%D8%B5%D8%B1%D8%A7%D9%88%D9%8A',
    url: 'https://www.masrawy.com/news/news_essays/details/2026/12/29/3101099/%D9%87%D9%84-%D9%85%D8%A7-%D8%B2%D8%A7%D9%84-%D8%A7%D9%84%D8%AF%D9%88%D8%B1%D9%8A-%D9%81%D9%8A-%D8%A7%D9%84%D9%85%D9%84%D8%B9%D8%A8-#HP-Opinions',
    author: 'أحمد سعيد',
    authorUrl:
      'https://www.masrawy.com/author/index/313/%d8%a3%d8%ad%d9%85%d8%af%20%d8%b3%d8%b9%d9%8a%d8%af%20',
    timeAgo: 'منذ ساعتين',
    image: GENERATED_IMAGES.sportsStadium,
  },
  {
    id: 'op-3',
    title: 'بين دموع جنات وغياب منير.. غابت الرحمة',
    category: 'مقالات',
    categoryKey: 'arts',
    categoryUrl:
      'https://www.masrawy.com/news/news_essays/section/211/%D9%85%D9%82%D8%A7%D9%84%D8%A7%D8%AA-%D9%85%D8%B5%D8%B1%D8%A7%D9%88%D9%8A',
    url: 'https://www.masrawy.com/news/news_essays/details/2026/12/29/3101100/%D8%A8%D9%8A%D9%86-%D8%AF%D9%85%D9%88%D8%B9-%D8%AC%D9%86%D8%A7%D8%AA-%D9%88%D8%BA%D9%8A%D8%A7%D8%A8-%D9%85%D9%86%D9%8A%D8%B1-%D8%BA%D8%A7%D8%A8%D8%AA-%D8%A7%D9%84%D8%B1%D8%AD%D9%85%D8%A9#HP-Opinions',
    author: 'مصطفى صلاح',
    authorUrl:
      'https://www.masrawy.com/author/index/325/%d9%85%d8%b5%d8%b7%d9%81%d9%89%20%d8%b5%d9%84%d8%a7%d8%ad',
    timeAgo: 'منذ ساعتين',
    image: GENERATED_IMAGES.heroAi,
  },
];

export const RELATED_ARTICLES: NewsItem[] = [
  {
    id: 'rel-1',
    title: 'أول تعليق من رئيس البنك الأهلي على إجراءات البنوك لحماية البيانات',
    category: 'أخبار',
    categoryKey: 'news',
    categoryUrl: 'https://www.masrawy.com/channel/news',
    url: 'https://www.masrawy.com/news/news_egypt/details/2026/12/29/3101204/%D8%A3%D9%88%D9%84-%D8%AA%D8%B9%D9%84%D9%8A%D9%82-%D9%85%D9%86-%D8%B1%D8%A6%D9%8A%D8%B3-%D8%A7%D9%84%D8%A8%D9%86%D9%83-%D8%A7%D9%84%D8%A3%D9%87%D9%84%D9%8A-%D8%B9%D9%84%D9%89-%D8%A5%D8%AC%D8%B1%D8%A7%D8%A1%D8%A7%D8%AA-%D8%A7%D9%84%D8%A8%D9%86%D9%88%D9%83-%D9%84%D8%AD%D9%85%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA#HpFeature',
    image: GENERATED_IMAGES.cybersecurity,
    timeAgo: 'منذ 35 دقيقة',
  },
  {
    id: 'rel-2',
    title: 'البنوك تقيد التطبيقات الإلكترونية.. كيف تفعل التجوال الدولي على خطك المصري',
    category: 'اقتصاد',
    categoryKey: 'economy',
    categoryUrl: 'https://www.masrawy.com/news/news_economy/section/206/',
    url: 'https://www.masrawy.com/news/news_economy/details/2026/12/29/3101090/%D8%A7%D9%84%D8%A8%D9%86%D9%88%D9%83-%D8%AA%D9%82%D9%8A%D8%AF-%D8%A7%D9%84%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%D8%A7%D8%AA-%D8%A7%D9%84%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D8%A9-%D9%83%D9%8A%D9%81-%D8%AA%D9%81%D8%B9%D9%84-%D8%A7%D9%84%D8%AA%D8%AC%D9%88%D8%A7%D9%84-%D8%A7%D9%84%D8%AF%D9%88%D9%84%D9%8A-%D8%B9%D9%84%D9%89-%D8%AE%D8%B7%D9%83-%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A#HPeconomy-sub',
    image: GENERATED_IMAGES.bankingApp,
    timeAgo: 'منذ ساعة',
  },
  {
    id: 'rel-3',
    title: 'بالفيديو.. عشرات الآلاف من الشاحنات تسير في الصين بدون سائق',
    category: 'سيارات',
    categoryKey: 'autos',
    categoryUrl: 'https://www.masrawy.com/channel/autos',
    url: 'https://www.masrawy.com/autos/autos_news/details/2026/12/29/3100880/%D8%A8%D8%A7%D9%84%D9%81%D9%8A%D8%AF%D9%8A%D9%88-%D8%B9%D8%B4%D8%B1%D8%A7%D8%AA-%D8%A7%D9%84%D8%A2%D9%84%D8%A7%D9%81-%D9%85%D9%86-%D8%A7%D9%84%D8%B4%D8%A7%D8%AD%D9%86%D8%A7%D8%AA-%D8%AA%D8%B3%D9%8A%D8%B1-%D9%81%D9%8A-%D8%A7%D9%84%D8%B5%D9%8A%D9%86-%D8%A8%D8%AF%D9%88%D9%86-%D8%B3%D8%A7%D8%A6%D9%82#hpautos-sub',
    image: GENERATED_IMAGES.heroAi,
    isVideo: true,
    timeAgo: 'منذ 3 ساعات',
  },
  {
    id: 'rel-4',
    title: 'عضو اتحاد التمويل العقاري: عجز سنوي يصل لـ 300 ألف وحدة سكنية في مصر',
    category: 'أخبار',
    categoryKey: 'news',
    categoryUrl: 'https://www.masrawy.com/channel/news',
    url: 'https://www.masrawy.com/news/realestate-news/details/2026/12/29/3101202/%D8%B9%D8%B6%D9%88-%D8%A7%D8%AA%D8%AD%D8%A7%D8%AF-%D8%A7%D9%84%D8%AA%D9%85%D9%88%D9%8A%D9%84-%D8%A7%D9%84%D8%B9%D9%82%D8%A7%D8%B1%D9%8A-%D8%B9%D8%AC%D8%B2-%D8%B3%D9%86%D9%88%D9%8A-%D9%8A%D8%B5%D9%84-%D9%84%D9%80-300-%D8%A3%D9%84%D9%81-%D9%88%D8%AD%D8%AF%D8%A9-%D8%B3%D9%83%D9%86%D9%8A%D8%A9-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1#HpFeature',
    image: GENERATED_IMAGES.iraqTech,
    timeAgo: 'منذ 40 دقيقة',
  },
];

export const MORE_MASRAWY_NEWS: NewsItem[] = [
  {
    id: 'all-1',
    title: 'سفير كوبا يرسم الخط الأحمر: سنقاوم أمريكا للنهاية.. وننتظر من العرب الإدانة',
    category: 'أخبار',
    categoryKey: 'news',
    categoryUrl: 'https://www.masrawy.com/channel/news',
    url: 'https://www.masrawy.com/news/news_publicaffairs/details/2026/12/29/3101137/%D8%B3%D9%81%D9%8A%D8%B1-%D9%83%D9%88%D8%A8%D8%A7-%D9%8A%D8%B1%D8%B3%D9%85-%D8%A7%D9%84%D8%AE%D8%B7-%D8%A7%D9%84%D8%A3%D8%AD%D9%85%D8%B1-%D8%B3%D9%86%D9%82%D8%A7%D9%88%D9%85-%D8%A3%D9%85%D8%B1%D9%8A%D9%83%D8%A7-%D9%84%D9%84%D9%86%D9%87%D8%A7%D9%8A%D8%A9-%D9%88%D9%86%D9%86%D8%AA%D8%B8%D8%B1-%D9%85%D9%86-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8-%D8%A7%D9%84%D8%A5%D8%AF%D8%A7%D9%86%D8%A9#HpFeature',
    image: GENERATED_IMAGES.iraqTech,
    timeAgo: 'منذ ساعتين',
  },
  {
    id: 'all-2',
    title: 'الزمالك يصرف 35% من مستحقات اللاعبين.. ومصدر يكشف موقف الجهاز الفني',
    category: 'رياضة',
    categoryKey: 'sports',
    categoryUrl: 'https://www.masrawy.com/channel/sports',
    url: 'https://www.masrawy.com/sports/sports_news/details/2026/12/29/3101200/%D8%A7%D9%84%D8%B2%D9%85%D8%A7%D9%84%D9%83-%D9%8A%D8%B5%D8%B1%D9%81-35-%D9%85%D9%86-%D9%85%D8%B3%D8%AA%D8%AD%D9%82%D8%A7%D8%AA-%D8%A7%D9%84%D9%84%D8%A7%D8%B9%D8%A8%D9%8A%D9%86-%D9%88%D9%85%D8%B5%D8%AF%D8%B1-%D9%8A%D9%83%D8%B4%D9%81-%D9%85%D9%88%D9%82%D9%81-%D8%A7%D9%84%D8%AC%D9%87%D8%A7%D8%B2-%D8%A7%D9%84%D9%81%D9%86%D9%8A#HpFeature',
    image: GENERATED_IMAGES.sportsStadium,
    timeAgo: 'منذ 30 دقيقة',
  },
  {
    id: 'all-3',
    title: 'آي صاغة: تراجع كبير في الطلب الموسمي للذهب لهدايا نهاية العام',
    category: 'اقتصاد',
    categoryKey: 'economy',
    categoryUrl: 'https://www.masrawy.com/news/news_economy/section/206/',
    url: 'https://www.masrawy.com/news/news_economy/details/2026/12/29/3101059/%D8%A2%D9%8A-%D8%B5%D8%A7%D8%BA%D8%A9-%D8%AA%D8%B1%D8%A7%D8%AC%D8%B9-%D9%83%D8%A8%D9%8A%D8%B1-%D9%81%D9%8A-%D8%A7%D9%84%D8%B7%D9%84%D8%A8-%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%85%D9%8A-%D9%84%D9%84%D8%B0%D9%87%D8%A8-%D9%84%D9%87%D8%AF%D8%A7%D9%8A%D8%A7-%D9%86%D9%87%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D8%B9%D8%A7%D9%85#HPeconomy-sub',
    image: GENERATED_IMAGES.economyGold,
    timeAgo: 'منذ 3 ساعات',
  },
  {
    id: 'all-4',
    title: 'مصدر يكشف موقف محمد صلاح من المشاركة في مباراة السوبر أمام فنربخشة',
    category: 'رياضة',
    categoryKey: 'sports',
    categoryUrl: 'https://www.masrawy.com/channel/sports',
    url: 'https://www.masrawy.com/sports/sports_news/details/2026/12/29/3101149/%D9%85%D8%B5%D8%AF%D8%B1-%D9%8A%D9%83%D8%B4%D9%81-%D9%85%D9%88%D9%82%D9%81-%D9%85%D8%AD%D9%85%D8%AF-%D8%B5%D9%84%D8%A7%D8%AD-%D9%85%D9%86-%D8%A7%D9%84%D9%85%D8%B4%D8%A7%D8%B1%D9%83%D8%A9-%D9%81%D9%8A-%D9%85%D8%A8%D8%A7%D8%B1%D8%A7%D8%A9-%D8%A7%D9%84%D8%B3%D9%88%D8%A8%D8%B1-%D8%A3%D9%85%D8%A7%D9%85-%D9%81%D9%86%D8%B1%D8%A8%D8%AE%D8%B4%D8%A9#hpsports-sub',
    image: GENERATED_IMAGES.sportsStadium,
    timeAgo: 'منذ ساعتين',
  },
  {
    id: 'all-5',
    title: 'أين تستثمر أموالك في 2027؟ خبراء يحددون أفضل الأوعية الاستثمارية',
    category: 'اقتصاد',
    categoryKey: 'economy',
    categoryUrl: 'https://www.masrawy.com/news/news_economy/section/206/',
    url: 'https://www.masrawy.com/news/news_economy/details/2026/12/29/3101004/%D8%A3%D9%8A%D9%86-%D8%AA%D8%B3%D8%AA%D8%AB%D9%85%D8%B1-%D8%A3%D9%85%D9%88%D8%A7%D9%84%D9%83-%D9%81%D9%8A-2027-%D8%AE%D8%A8%D8%B1%D8%A7%D8%A1-%D9%8A%D8%AD%D8%AF%D8%AF%D9%88%D9%86-%D8%A3%D9%81%D8%B6%D9%84-%D8%A7%D9%84%D8%A3%D9%88%D8%B9%D9%8A%D8%A9-%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%AB%D9%85%D8%A7%D8%B1%D9%8A%D8%A9#HPeconomy-sub',
    image: GENERATED_IMAGES.economyGold,
    timeAgo: 'منذ 4 ساعات',
  },
  {
    id: 'all-6',
    title: 'عمر طاهر يعلق على تحقيق جنات بنقابة الموسيقيين: «مشهد يستحق المحاكمة»',
    category: 'فنون',
    categoryKey: 'arts',
    categoryUrl: 'https://www.masrawy.com/channel/arts',
    url: 'https://www.masrawy.com/arts/zoom/details/2026/12/29/3101192/%D8%B9%D9%85%D8%B1-%D8%B7%D8%A7%D9%87%D8%B1-%D9%8A%D8%B9%D9%84%D9%82-%D8%B9%D9%84%D9%89-%D8%AA%D8%AD%D9%82%D9%8A%D9%82-%D8%AC%D9%86%D8%A7%D8%AA-%D8%A8%D9%86%D9%82%D8%A7%D8%A8%D8%A9-%D8%A7%D9%84%D9%85%D9%88%D8%B3%D9%8A%D9%82%D9%8A%D9%8A%D9%86-%D9%85%D8%B4%D9%87%D8%AF-%D9%8A%D8%B3%D8%AA%D8%AD%D9%82-%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%83%D9%85%D8%A9-#HpFeature',
    image: GENERATED_IMAGES.heroAi,
    timeAgo: 'منذ ساعة',
  },
  {
    id: 'all-7',
    title: 'بدر عبد العاطي: مصر ترفض أي تهديدات أو تدخلات خارجية تستهدف السودان',
    category: 'أخبار',
    categoryKey: 'news',
    categoryUrl: 'https://www.masrawy.com/channel/news',
    url: 'https://www.masrawy.com/news/news_publicaffairs/details/2026/12/29/3101207/%D8%A8%D8%AF%D8%B1-%D8%B9%D8%A8%D8%AF-%D8%A7%D9%84%D8%B9%D8%A7%D8%B7%D9%8A-%D9%85%D8%B5%D8%B1-%D8%AA%D8%B1%D9%81%D8%B6-%D8%A3%D9%8A-%D8%AA%D9%87%D8%AF%D9%8A%D8%AF%D8%A7%D8%AA-%D8%A3%D9%88-%D8%AA%D8%AF%D8%AE%D9%84%D8%A7%D8%AA-%D8%AE%D8%A7%D8%B1%D8%AC%D9%8A%D8%A9-%D8%AA%D8%B3%D8%AA%D9%87%D8%AF%D9%81-%D8%A7%D9%84%D8%B3%D9%88%D8%AF%D8%A7%D9%86#hpnews-sub',
    image: GENERATED_IMAGES.bankingApp,
    timeAgo: 'منذ 25 دقيقة',
  },
  {
    id: 'all-8',
    title: 'رسميًا.. أون سبورت تعلن نقل مباريات السوبر التركي',
    category: 'رياضة',
    categoryKey: 'sports',
    categoryUrl: 'https://www.masrawy.com/channel/sports',
    url: 'https://www.masrawy.com/sports/sports-arab-international/details/2026/12/29/3101191/%D8%B1%D8%B3%D9%85%D9%8A-%D8%A7-%D8%A3%D9%88%D9%86-%D8%B3%D8%A8%D9%88%D8%B1%D8%AA-%D8%AA%D8%B9%D9%84%D9%86-%D9%86%D9%82%D9%84-%D9%85%D8%A8%D8%A7%D8%B1%D9%8A%D8%A7%D8%AA-%D8%A7%D9%84%D8%B3%D9%88%D8%A8%D8%B1-%D8%A7%D9%84%D8%AA%D8%B1%D9%83%D9%8A-#hpsports-sub',
    image: GENERATED_IMAGES.sportsStadium,
    hasGallery: true,
    timeAgo: 'منذ ساعة',
  },
  {
    id: 'all-9',
    title: 'باجاج تطلق سيارتها كيوت موديل 2027 في مصر بسعر 255 ألف جنيه',
    category: 'سيارات',
    categoryKey: 'autos',
    categoryUrl: 'https://www.masrawy.com/channel/autos',
    url: 'https://www.masrawy.com/autos/autos_news/details/2026/12/29/3100904/%D8%A8%D8%A7%D8%AC%D8%A7%D8%AC-%D8%AA%D8%B7%D9%84%D9%82-%D8%B3%D9%8A%D8%A7%D8%B1%D8%AA%D9%87%D8%A7-%D9%83%D9%8A%D9%88%D8%AA-%D9%85%D9%88%D8%AF%D9%8A%D9%84-2027-%D9%81%D9%8A-%D9%85%D8%B5%D8%B1-%D8%A8%D8%B3%D8%B9%D8%B1-255-%D8%A3%D9%84%D9%81-%D8%AC%D9%86%D9%8A%D9%87#hpautos-sub',
    image: GENERATED_IMAGES.cybersecurity,
    timeAgo: 'منذ 5 ساعات',
  },
  {
    id: 'all-10',
    title: 'ماذا نعرف عن «كسوف القرن»؟',
    category: 'لايف ستايل',
    categoryKey: 'lifestyle',
    categoryUrl: 'https://www.masrawy.com/channel/howa_w_hya',
    url: 'https://www.masrawy.com/howa_w_hya/relationship/details/2026/12/29/3100974/-%D9%85%D8%A7%D8%B0%D8%A7-%D9%86%D8%B9%D8%B1%D9%81-%D8%B9%D9%86-%D9%83%D8%B3%D9%88%D9%81-%D8%A7%D9%84%D9%82%D8%B1%D9%86-#hphowaheya-sub',
    image: GENERATED_IMAGES.iraqTech,
    timeAgo: 'منذ 4 ساعات',
  },
  {
    id: 'all-11',
    title: 'هل يجوز القراءة من المصحف أو الهاتف أثناء الصلاة؟.. أمين الفتوى يوضح الحكم',
    category: 'إسلاميات',
    categoryKey: 'islameyat',
    categoryUrl: 'https://www.masrawy.com/channel/islameyat',
    url: 'https://www.masrawy.com/islameyat/others-islamic_ppl_news/details/2026/12/29/3100990/%D9%87%D9%84-%D9%8A%D8%AC%D9%88%D8%B2-%D8%A7%D9%84%D9%82%D8%B1%D8%A7%D8%A1%D8%A9-%D9%85%D9%86-%D8%A7%D9%84%D9%85%D8%B5%D8%AD%D9%81-%D8%A3%D9%88-%D8%A7%D9%84%D9%87%D8%A7%D8%AA%D9%81-%D8%A3%D8%AB%D9%86%D8%A7%D8%A1-%D8%A7%D9%84%D8%B5%D9%84%D8%A7%D8%A9-%D8%A3%D9%85%D9%8A%D9%86-%D8%A7%D9%84%D9%81%D8%AA%D9%88%D9%89-%D9%8A%D9%88%D8%B6%D8%AD-%D8%A7%D9%84%D8%AD%D9%83%D9%85#hpislameyat-sub',
    image: GENERATED_IMAGES.bankingApp,
    timeAgo: 'منذ 3 ساعات',
  },
  {
    id: 'all-12',
    title: 'شيرين توجه رسالة لجمهورها في لبنان بعد حفلها الأخير',
    category: 'فنون',
    categoryKey: 'arts',
    categoryUrl: 'https://www.masrawy.com/channel/arts',
    url: 'https://www.masrawy.com/arts/zoom/details/2026/12/29/3101199/%D8%B4%D9%8A%D8%B1%D9%8A%D9%86-%D8%AA%D9%88%D8%AC%D9%87-%D8%B1%D8%B3%D8%A7%D9%84%D8%A9-%D9%84%D8%AC%D9%85%D9%87%D9%88%D8%B1%D9%87%D8%A7-%D9%81%D9%8A-%D9%84%D8%A8%D9%86%D8%A7%D9%86-%D8%A8%D8%B9%D8%AF-%D8%AD%D9%81%D9%84%D9%87%D8%A7-%D8%A7%D9%84%D8%A3%D8%AE%D9%8A%D8%B1#hpLatest',
    image: GENERATED_IMAGES.economyGold,
    timeAgo: 'منذ ساعة',
  },
];

export const CROSS_MEDIA_FILES = [
  {
    id: 'cm-1',
    type: 'تحقيق',
    title: 'رحلة بلا ناجين.. مصراوي يفكك لغز قارب هجرة سيدي براني وسر العودة بـ12 جثمانًا فقط',
    url: 'https://www.masrawy.com/crossmedia/travel-nosurvivors/',
  },
  {
    id: 'cm-2',
    type: 'تحقيق تفاعلي',
    title: 'فخ التليجرام.. استدراج أطفال لاستغلالهم جنسيًا وبيع صورهم لآخرين',
    url: 'https://www.masrawy.com/crossmedia/telegram-project/',
  },
  {
    id: 'cm-3',
    type: 'تجربة تفاعلية',
    title: 'أنفاق أصفهان: معركة الـ100 متر على اليورانيوم بين إيران وأمريكا',
    url: 'https://www.masrawy.com/crossmedia/isfahan/',
  },
  {
    id: 'cm-4',
    type: 'تحقيق استقصائي',
    title: 'مصراوي يكشف: الفخ الروسي.. تجنيد مصريين بإغراء المال والجنسية',
    url: 'https://www.masrawy.com/crossmedia/russian-army/',
  },
];

export const ENTRY_POINTS: EntryPointItem[] = [
  {
    id: 'ep-1',
    title: 'خدمات مصراوي اليومية',
    subtitle: 'حاسبات وأدلة وأسعار الذهب والعملات لحظة بلحظة',
    url: 'https://www.masrawy.com/services#EntryP-services',
    accent: 'from-[#1d1d1d] to-[#3a3a3a]',
    badgeText: 'أدوات وخدمات',
  },
  {
    id: 'ep-2',
    title: 'تطبيق مصراوي للهواتف',
    subtitle: 'تابع آخر الأخبار العاجلة فور وقوعها على iOS وأندرويد',
    url: 'https://masrawy.com/general/downloadapp',
    accent: 'from-[#c02819] to-[#e03322]',
    badgeText: 'حمّل التطبيق',
  },
  {
    id: 'ep-3',
    title: 'الأبراج وحظك اليوم',
    subtitle: 'توقعات الأبراج الفلكية والصحية والمهنية يومياً',
    url: 'https://www.masrawy.com/horoscope#EntryP-horoscope',
    accent: 'from-[#1e3a8a] to-[#2563eb]',
    badgeText: 'منوعات',
  },
  {
    id: 'ep-4',
    title: 'قناة مصراوي على تليجرام',
    subtitle: 'انضم لمتابعة أبرز العناوين والتقارير الخاصة',
    url: 'https://t.me/masrawyweb',
    accent: 'from-[#0284c7] to-[#0369a1]',
    badgeText: 'تابعنا الآن',
  },
];

export const MASRAWY_TV_VIDEOS: NewsItem[] = [
  {
    id: 'tv-1',
    title: 'ما التطبيقات المصرفية التي شملتها قيود الاستخدام خارج مصر؟ وشروط استمرار الخدمة',
    category: 'مصراوي TV',
    categoryKey: 'economy',
    categoryUrl: 'https://www.masrawy.com/media#hp-media',
    url: 'https://www.masrawy.com/news/masrawytv/details/2026/12/29/3101091/-%D9%85%D8%A7-%D8%A7%D9%84%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%D8%A7%D8%AA-%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%81%D9%8A%D8%A9-%D8%A7%D9%84%D8%AA%D9%8A-%D8%B4%D9%85%D9%84%D8%AA%D9%87%D8%A7-%D9%82%D9%8A%D9%88%D8%AF-%D8%A7%D9%84%D8%A7%D8%B3%D8%AA%D8%AE%D8%AF%D8%A7%D9%85-%D8%AE%D8%A7%D8%B1%D8%AC-%D9%85%D8%B5%D8%B1-%D9%88%D8%B4%D8%B1%D9%88%D8%B7-%D8%A7%D8%B3%D8%AA%D9%85%D8%B1%D8%A7%D8%B1#HP-MasrawyTv',
    image: GENERATED_IMAGES.bankingApp,
    timeAgo: 'منذ ساعتين',
    isVideo: true,
  },
  {
    id: 'tv-2',
    title: 'شهادات أم ذهب أم عقار؟.. سهر الدماطي تكشف الرابح في زمن تقلبات الاقتصاد',
    category: 'مصراوي TV',
    categoryKey: 'economy',
    categoryUrl: 'https://www.masrawy.com/media#hp-media',
    url: 'https://www.masrawy.com/news/masrawytv/details/2026/12/28/3100689/%D8%B4%D9%87%D8%A7%D8%AF%D8%A7%D8%AA-%D8%A3%D9%85-%D8%B0%D9%87%D8%A8-%D8%A3%D9%85-%D8%B9%D9%82%D8%A7%D8%B1-%D8%B3%D9%87%D8%B1-%D8%A7%D9%84%D8%AF%D9%85%D8%A7%D8%B7%D9%8A-%D8%AA%D9%83%D8%B4%D9%81-%D8%A7%D9%84%D8%B1%D8%A7%D8%A8%D8%AD-%D9%81%D9%8A-%D8%B2%D9%85%D9%86-%D8%AA%D9%82%D9%84%D8%A8%D8%A7%D8%AA-%D8%A7%D9%84%D8%A7%D9%82%D8%AA%D8%B5%D8%A7%D8%AF#HP-MasrawyTv',
    image: GENERATED_IMAGES.economyGold,
    timeAgo: 'منذ ساعتين',
    isVideo: true,
  },
  {
    id: 'tv-3',
    title: 'رئيس اتحاد المقاولين العرب: نريد تطبيق التجربة المصرية في إعمار العراق',
    category: 'مصراوي TV',
    categoryKey: 'news',
    categoryUrl: 'https://www.masrawy.com/media-programs#hp-media',
    url: 'https://www.masrawy.com/news/masrawytv/details/2026/12/25/3099113/%D8%B1%D8%A6%D9%8A%D8%B3-%D8%A7%D8%AA%D8%AD%D8%A7%D8%AF-%D8%A7%D9%84%D9%85%D9%82%D8%A7%D9%88%D9%84%D9%8A%D9%86-%D8%A7%D9%84%D8%B9%D8%B1%D8%A8-%D9%86%D8%B1%D9%8A%D8%AF-%D8%AA%D8%B7%D8%A8%D9%8A%D9%82-%D8%A7%D9%84%D8%AA%D8%AC%D8%B1%D8%A8%D8%A9-%D8%A7%D9%84%D9%85%D8%B5%D8%B1%D9%8A%D8%A9-%D9%81%D9%8A-%D8%A5%D8%B9%D9%85%D8%A7%D8%B1-%D8%A7%D9%84%D8%B9%D8%B1%D8%A7%D9%82-#HP-MasrawyTv-Programs',
    image: GENERATED_IMAGES.iraqTech,
    timeAgo: '25 ديسمبر 2026',
    isVideo: true,
  },
];

export const BREAKING_NEWS: BreakingNewsItem[] = [
  {
    id: 'bn-1',
    prefix: 'إنستاباي والموبايل البنكي والمحافظ الذكية..',
    highlight: 'تطبيقات شملتها قيود الاستخدام خارج مصر',
    url: 'https://www.masrawy.com/news/news-banking/details/2026/12/29/3100910/%D8%A5%D9%86%D8%B3%D8%AA%D8%A7%D8%A8%D8%A7%D9%8A-%D9%88%D8%A7%D9%84%D9%85%D9%88%D8%A8%D8%A7%D9%8A%D9%84-%D8%A7%D9%84%D8%A8%D9%86%D9%83%D9%8A-%D9%88%D8%A7%D9%84%D9%85%D8%AD%D8%A7%D9%81%D8%B8-%D8%A7%D9%84%D8%B0%D9%83%D9%8A%D8%A9-%D9%85%D8%A7-%D8%A7%D9%84%D8%AA%D8%B7%D8%A8%D9%8A%D9%82%D8%A7%D8%AA-%D8%A7%D9%84%D8%AA%D9%8A-%D8%B4%D9%85%D9%84%D8%AA%D9%87%D8%A7-%D9%82%D9%8A%D9%88%D8%AF#breaking',
  },
  {
    id: 'bn-2',
    prefix: 'علوم وتكنولوجيا..',
    highlight: 'إبراهيم ياسين أحمد يطور منظومة ذكية تعتمد على الذكاء الاصطناعي لمواجهة التحديات الرقمية',
    url: '#article-top',
  },
  {
    id: 'bn-3',
    prefix: 'أخبار البنوك..',
    highlight: 'أول تعليق من رئيس البنك الأهلي على إجراءات البنوك لحماية البيانات',
    url: 'https://www.masrawy.com/news/news_egypt/details/2026/12/29/3101204/%D8%A3%D9%88%D9%84-%D8%AA%D8%B9%D9%84%D9%8A%D9%82-%D9%85%D9%86-%D8%B1%D8%A6%D9%8A%D8%B3-%D8%A7%D9%84%D8%A8%D9%86%D9%83-%D8%A7%D9%84%D8%A3%D9%87%D9%84%D9%8A-%D8%B9%D9%84%D9%89-%D8%A5%D8%AC%D8%B1%D8%A7%D8%A1%D8%A7%D8%AA-%D8%A7%D9%84%D8%A8%D9%86%D9%88%D9%83-%D9%84%D8%AD%D9%85%D8%A7%D9%8A%D8%A9-%D8%A7%D9%84%D8%A8%D9%8A%D8%A7%D9%86%D8%A7%D8%AA#HpFeature',
  },
];

export const NAV_SECTIONS: NavSection[] = [
  {
    label: 'أخبار',
    url: 'https://www.masrawy.com/channel/news',
    children: [
      { label: 'أخبار الرئيسية', url: 'https://www.masrawy.com/channel/news#nav' },
      { label: 'أخبار مصر', url: 'https://www.masrawy.com/news/news-egypt/section/906/أخبار-مصر#nav' },
      { label: 'أخبار العرب والعالم', url: 'https://www.masrawy.com/news/news_publicaffairs/section/202/عرب-و-عالم#nav' },
      { label: 'أخبار التعليم', url: 'https://www.masrawy.com/news/education-schooleducation/section/836/مدارس#nav' },
      { label: 'عقارات', url: 'https://www.masrawy.com/news/realestate-news/section/708/أخبار-العقارات#nav' },
      { label: 'تقارير', url: 'https://www.masrawy.com/news/news_various/section/208/تقارير#nav' },
      { label: 'ملفات Cross Media', url: 'https://www.masrawy.com/tag/767505/ملفات-cross-media#nav' },
    ],
  },
  {
    label: 'مال و أعمال',
    url: 'https://www.masrawy.com/channel/economy',
    children: [
      { label: 'الرئيسية', url: 'https://www.masrawy.com/channel/economy#nav' },
      { label: 'أخبار البنوك', url: 'https://www.masrawy.com/news/news-banking/section/847/أخبار-البنوك#nav' },
      { label: 'اقتصاد', url: 'https://www.masrawy.com/news/news_economy/section/206/%d8%a7%d9%82%d8%aa%d8%b5%d8%a7%d8%af#nav' },
      { label: 'أسعار الذهب', url: 'https://www.masrawy.com/gold#nav' },
      { label: 'أسعار العملات', url: 'https://www.masrawy.com/currency#nav' },
    ],
  },
  {
    label: 'رياضة',
    url: 'https://www.masrawy.com/channel/sports',
    children: [
      { label: 'رياضة الرئيسية', url: 'https://www.masrawy.com/channel/sports#nav' },
      { label: 'مواعيد ونتائج المباريات', url: 'https://www.masrawy.com/sports/matches#nav' },
      { label: 'رياضة محلية', url: 'https://www.masrawy.com/sports/sports_news/section/577/رياضة-محلية#nav' },
      { label: 'رياضة عربية وعالمية', url: 'https://www.masrawy.com/sports/sports-arab-international/section/579/رياضة-عالمية#nav' },
      { label: 'رياضات أخرى', url: 'https://www.masrawy.com/sports/sports-others/section/578/رياضات-أخرى#nav' },
    ],
  },
  {
    label: 'علوم وتكنولوجيا',
    url: 'https://www.masrawy.com/channel/technology',
    children: [
      { label: 'الرئيسية', url: 'https://www.masrawy.com/channel/technology#nav' },
      { label: 'الذكاء الاصطناعي (AI)', url: 'https://www.masrawy.com/news/tech-sciences/section/466/الذكاء-الاصطناعي-ai#nav' },
      { label: 'أخبار التكنولوجيا', url: 'https://www.masrawy.com/news/tech-reports/section/385/اخبار-التكنولوجيا#nav' },
      { label: 'أجهزة متنوعة', url: 'https://www.masrawy.com/news/tech-electronics/section/383/العاب#nav' },
    ],
  },
  {
    label: 'فنون وثقافة',
    url: 'https://www.masrawy.com/channel/arts',
    children: [
      { label: 'فنون الرئيسية', url: 'https://www.masrawy.com/channel/arts#nav' },
      { label: 'أخبار الفن', url: 'https://www.masrawy.com/arts/zoom/section/582/اخبار-الفن#nav' },
      { label: 'أخبار أجنبي', url: 'https://www.masrawy.com/arts/agnaby/section/583/أجنبي#nav' },
    ],
  },
  {
    label: 'لايف ستايل',
    url: 'https://www.masrawy.com/channel/howa_w_hya',
    children: [
      { label: 'لايف ستايل الرئيسية', url: 'https://www.masrawy.com/channel/howa_w_hya#nav' },
      { label: 'منوعات', url: 'https://www.masrawy.com/howa_w_hya/relationship/section/223/منوعات#nav' },
      { label: 'فاشون', url: 'https://www.masrawy.com/howa_w_hya/fashion-moda/section/220/فاشون#nav' },
      { label: 'سفر وسياحة', url: 'https://www.masrawy.com/howa_w_hya/travel/section/603/سفر-وسياحة#nav' },
      { label: 'الأبراج', url: 'https://www.masrawy.com/tag/690866/حظك-اليوم#nav' },
    ],
  },
  {
    label: 'سيارات',
    url: 'https://www.masrawy.com/channel/autos#nav',
  },
  {
    label: 'أسعار وخدمات',
    url: 'https://www.masrawy.com/services#nav',
    children: [
      { label: 'مواعيد المباريات', url: 'https://www.masrawy.com/sports/matches?d=0#nav' },
      { label: 'الأبراج', url: 'https://www.masrawy.com/horoscope#nav' },
      { label: 'الإجازات الرسمية', url: 'https://www.masrawy.com/official-holidays#nav' },
      { label: 'حاسبة القروض', url: 'https://www.masrawy.com/loan-calculator#nav' },
      { label: 'حاسبة الذهب', url: 'https://www.masrawy.com/gold?section=gold-calculator#nav' },
      { label: 'مواقيت الصلاة', url: 'https://www.masrawy.com/islameyat/prayer-times#nav' },
      { label: 'أسعار العملات', url: 'https://www.masrawy.com/currency#nav' },
      { label: 'أسعار الذهب', url: 'https://www.masrawy.com/gold#nav' },
      { label: 'أسعار البنزين', url: 'https://www.masrawy.com/fuel-prices#nav' },
    ],
  },
  {
    label: 'الأكثر قراءة الآن',
    url: 'https://www.masrawy.com/topread#nav',
  },
  {
    label: 'مصراوي TV',
    url: 'https://www.masrawy.com/media#nav',
  },
  {
    label: 'إسلاميات',
    url: 'https://www.masrawy.com/channel/islameyat#nav',
  },
  {
    label: 'نصائح طبية',
    url: 'https://www.masrawy.com/channel/health#nav',
  },
  {
    label: 'أرشيف مصراوي',
    url: 'https://www.masrawy.com/today#nav',
  },
];

export const OFFICIAL_SOCIAL_LINKS = [
  { name: 'فيسبوك', key: 'facebook', url: 'https://www.facebook.com/masrawy' },
  { name: 'إكس (تويتر)', key: 'x', url: 'https://x.com/masrawy' },
  { name: 'إنستغرام', key: 'instagram', url: 'https://www.instagram.com/masrawy/' },
  { name: 'يوتيوب', key: 'youtube', url: 'https://www.youtube.com/channel/UCpfZqY4SGVhHxF8x4XMWNew' },
  { name: 'واتساب', key: 'whatsapp', url: 'https://whatsapp.com/channel/0029VZzt2zeJENxtNArv1E1h' },
  { name: 'تليجرام', key: 'telegram', url: 'https://t.me/masrawyweb' },
  { name: 'تيك توك', key: 'tiktok', url: 'https://www.tiktok.com/@masrawyofficial' },
  { name: 'سبوتيفاي', key: 'spotify', url: 'https://open.spotify.com/show/3o25VqxLpFVilrJwd7D4Yt' },
  { name: 'RSS', key: 'rss', url: 'https://www.masrawy.com/rss' },
  {
    name: 'أخبار جوجل',
    key: 'googlenews',
    url: 'https://news.google.com/publications/CAAqJQgKIh9DQklTRVFnTWFnMEtDMjFoYzNKaGQza3VZMjl0S0FBUAE?ceid=EG:ar&oc=3&hl=ar&gl=EG',
  },
] as const;

export const SISTER_SITES = [
  {
    name: 'يلا كورة',
    url: 'https://www.yallakora.com/home#footer-masrawy',
    short: 'YK',
    color: 'bg-[#138c46]',
  },
  {
    name: 'الكونسلتو',
    url: 'https://www.elconsolto.com#footer-masrawy',
    short: 'EC',
    color: 'bg-[#0b72b5]',
  },
  {
    name: 'شيفت',
    url: 'https://www.shift-eg.com#footer-masrawy',
    short: 'SH',
    color: 'bg-[#e03322]',
  },
];

export const CAIRO_PRAYER_TIMES = [
  { name: 'الفجر', time: '05:17 ص' },
  { name: 'الشروق', time: '06:49 ص' },
  { name: 'الظهر', time: '11:57 ص' },
  { name: 'العصر', time: '02:45 م' },
  { name: 'المغرب', time: '05:05 م' },
  { name: 'العشاء', time: '06:28 م' },
];
