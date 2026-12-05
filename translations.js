/* translations.js — centralized dictionary for kk / ru / en.
   Keys are addressed by data-i18n (textContent), data-i18n-attr="attr:key" and
   programmatic lookup via window.TRANSLATIONS. Values are plain text only;
   never put HTML markup here — content is applied with textContent. */

(function () {
  'use strict';

  window.TRANSLATIONS = {
    kk: {
      meta: {
        index: { title: 'Код пен шығармашылық арасында — портфолио', description: 'Ақпараттық жүйелер, бағдарламалау және цифрлық өнермен айналысатын студенттің жеке портфолиосы.' },
        education: { title: 'Білім — Код пен шығармашылық арасында', description: 'Ақпараттық жүйелер бағытындағы академиялық жол: университет және мектеп білімі.' },
        skills: { title: 'Дағдылар — Код пен шығармашылық арасында', description: 'Техникалық, шығармашылық және тілдік дағдылар мен таңдалған оқу бағыттары.' },
        projects: { title: 'Жобалар — Код пен шығармашылық арасында', description: 'Академиялық және шығармашылық жобалар: ойын әзірлеу, веб-қосымшалар, машиналық оқыту және цифрлық иллюстрация.' },
        achievements: { title: 'Жетістіктер — Код пен шығармашылық арасында', description: 'Расталған академиялық жетістіктер мен тыссызықтық белсенділіктер.' },
        creative: { title: 'Шығармашылық әлем — Код пен шығармашылық арасында', description: 'Цифрлық иллюстрация, визуалды әңгіме, әдебиет және жаңа технологиялар әлемі.' },
        plans: { title: 'Жоспарлар — Код пен шығармашылық арасында', description: 'Болашақ академиялық, кәсіби және шығармашылық мақсаттар.' }
      },
      a11y: {
        skipToContent: 'Негізгі мазмұнға өту',
        mainNav: 'Негізгі навигация',
        langSwitch: 'Тілді таңдау',
        themeToggle: 'Теманы ауыстыру (жарық/қараңғы)',
        menuToggle: 'Мәзірді ашу немесе жабу'
      },
      header: {
        wordmark: 'Код пен Шығармашылық'
      },
      nav: {
        home: 'Басты бет',
        education: 'Білім',
        skills: 'Дағдылар',
        projects: 'Жобалар',
        achievements: 'Жетістіктер',
        creative: 'Шығармашылық әлем',
        plans: 'Жоспарлар'
      },
      home: {
        kicker: 'Кіріспе',
        title: 'Код пен шығармашылық арасында',
        intro: 'Мен ақпараттық жүйелер, бағдарламалау және цифрлық өнермен қызығамын. Технология мен шығармашылықты біріктіріп, мағыналы және өзгеше цифрлық өнімдер жасағанды ұнатамын.',
        ctaProjects: 'Жобаларды көру',
        ctaCreative: 'Шығармашылық әлем',
        previewTitle: 'Сайттың негізгі бөлімдері',
        draftNote: 'Ескерту: бұл сайттағы мазмұн жоба күйінде, иесі тексеруді қажет етеді.'
      },
      education: {
        kicker: 'Бөлім 01',
        title: 'Білім жолым',
        lead: 'Мектептен университетке дейінгі академиялық жол. Детальдарды көру үшін жазбаларды ашыңыз.',
        uni: {
          title: 'Жоғары білім — университет',
          meta: 'Бакалавриат · Ақпараттық жүйелер бағдары',
          summary: 'Ақпараттық жүйелер бағытындағы оқу.',
          detailsTitle: 'Детальдар',
          body: 'Ақпараттық жүйелер саласында білім алуды жалғастыруда: бағдарламалау, бағдарламалық инженерия және деректермен жұмыс негіздері.',
          pending: 'Нақты оқу орны, оқу мерзімі мен дәрежесі иемнен растауды күтеді.'
        },
        prev: {
          title: 'Алдыңғы білім — мектеп',
          meta: 'Жалпы орта білім',
          summary: 'Негізгі орта білім.',
          body: 'Математикаға және шығармашылық пәндерге бейімделген негізгі білім; бағдарламалауға деген қызығушылық осы кезеңде қалыптасты.',
          pending: 'Нақты оқу орны мен оқу мерзімі иемнен растауды күтеді.'
        }
      },
      skills: {
        kicker: 'Бөлім 02',
        title: 'Құралдар мен бағыттар',
        lead: 'Техникалық, шығармашылық және тілдік дағдылардың жалпы көрінісі. Дағдылар деңгейлері мен пайыздар көрсетілмейді — тек нақты бағыттар.',
        programming: { title: 'Бағдарламалау' },
        web: { title: 'Веб-әзірлеу' },
        game: { title: 'Ойын әзірлеу' },
        tools: { title: 'Дерекқорлар және әзірлеу құралдары' },
        creative: {
          title: 'Шығармашылық дағдылар',
          illustration: 'Цифрлық иллюстрация',
          visualDesign: 'Визуалды дизайн',
          storytelling: 'Визуалды әңгіме'
        },
        coursework: {
          title: 'Таңдалған оқу бағыттары',
          fundamentals: 'Бағдарламалау негіздері',
          se: 'Бағдарламалық инженерия',
          is: 'Ақпараттық жүйелер'
        },
        languages: {
          title: 'Тілдік дағдылар',
          kk: 'Қазақ тілі',
          ru: 'Орыс тілі',
          en: 'Ағылшын тілі',
          note: 'Тілдерді меңгеру деңгейі иемнен растауды күтеді; нақты деңгейлер көрсетілмейді.'
        }
      },
      projects: {
        kicker: 'Бөлім 03',
        title: 'Таңдалған жобалар',
        lead: 'Академиялық және шығармашылық жобалар. Детальдарды ашу үшін «Толығырақ» батырмасын басыңыз.',
        techLabel: 'Технологиялар:',
        toolsLabel: 'Құралдар:',
        detailsBtn: 'Толығырақ',
        detailsClose: 'Жабу',
        teamBadge: 'Топтық жоба',
        soloBadge: 'Жеке жоба',
        noSource: 'Бұл жобаның ашық бастапқы коды қолжетімсіз.',
        visitCreative: 'Шығармашылық әлем бетіне өту',
        draftNote: 'Ескерту: жоба сипаттамалары — жобалық мазмұн, иемнің тексерісін қажет етеді. Абстрактілі бейнесымбаттар уақытша, оларды кейін нақты скриншоттарға ауыстыруға болады.',
        ward: {
          title: 'WARD 0',
          status: 'Әзірленуде',
          desc: 'Unity 6 және C# негізінде жасалған пиксель-арт жанрындағы психологиялық құпия және тіршілік ойыны.',
          overviewTitle: 'Жоба шолуы',
          overview: 'WARD 0 — пиксель-арт стилінде жасалған психологиялық құпия және тіршілік ойыны. Жоба Unity 6 ойын движогы мен C# тілінде әзірленуде және аяқталмаған күйінде қалады.',
          featuresTitle: 'Функциялары',
          feature1: 'Кейіпкер қозғалысы',
          feature2: 'Бағыттық кейіпкер анимациялары',
          feature3: 'Интерактивтік диалог',
          feature4: 'Атмосфералық орта',
          contextLabel: 'Жеке жоба',
          statusLabel: 'Қазіргі күйі: әзірленуде. Толық ойын аяқталды деп есептелмейді.'
        },
        dada: {
          title: 'DaDa Pizza',
          desc: 'Пиццаға онлайн тапсырыс беру мен тағам жеткізуге бағытталған академиялық топтық full-stack веб-қосымша.',
          overviewTitle: 'Жоба шолуы',
          overview: 'DaDa Pizza — 2026 жылдың сәуірінде әзірленген академиялық топтық full-stack веб-қосымша. Пиццаға онлайн тапсырыс беру мен тағам жеткізуге бағытталған. Frontend және backend бөліктері командада үйлестіріліп әзірленді.',
          featuresTitle: 'Функциялары',
          feature1: 'Өнім каталогы мен мәзір',
          feature2: 'Өнім карточкалары',
          feature3: 'Себет',
          feature4: 'Тапсырыс беру',
          feature5: 'Пайдаланушы аутентификациясы',
          archTitle: 'Архитектурасы',
          archFrontend: 'Frontend: Angular, TypeScript',
          archBackend: 'Backend: Python, Django, Django REST Framework',
          archApi: 'Байланыс: REST API',
          archAuth: 'Аутентификация: JWT токендер',
          contextLabel: 'Топтық академиялық жоба. Жеке үлес иемнен растауды күтеді; командадағылардың аттары жарияланбайды.',
          dateLabel: '2026 жылғы сәуір'
        },
        campus: {
          title: 'Зерделі кампус — аудитория тексергіші',
          desc: 'React пен TypeScript негізінде жасалған, кампус аудиторияларының бос тұрғанын тексеретін академиялық веб-прототип.',
          overviewTitle: 'Жоба шолуы',
          overview: 'Кампус аудиторияларының бостығын, сабақ кестесінің ережелерін, брондау валидациясын және автоматтандырылған Vitest тесттерін қамтитын академиялық веб-қосымша прототипі.',
          featuresTitle: 'Фокус бағыттары',
          feature1: 'Кампус аудиторияларының қолжетімділігі',
          feature2: 'Кесте ережелері',
          feature3: 'Брондау валидациясы',
          feature4: 'Vitest арқылы автоматты тесттер'
        },
        ml: {
          title: 'Студент үлгерімінің болжамы',
          desc: 'Машиналық оқыту мен статистикалық талдау арқылы студенттер үлгерімін болжауды зерттеген академиялық топтық жоба.',
          overviewTitle: 'Жоба шолуы',
          overview: 'Машиналық оқыту мен статистикалық талдауға негізделген студенттердің оқу үлгерімін болжау академиялық топтық жобасы.',
          methodsTitle: 'Технологиялар мен әдістер',
          method1: 'Python',
          method2: 'Деректер талдауы',
          method3: 'Регрессиялық модельдер',
          method4: 'Модельдерді бағалау',
          contextLabel: 'Топтық жоба. Түпнұсқа репозиторий қазір қолжетімсіз.'
        },
        illu: {
          title: 'Цифрлық иллюстрация портфолиосы',
          desc: 'Кейіпкер дизайны мен визуалды әңгімелеуге бағытталған түпнұсқа цифрлық иллюстрациялар жинағы.',
          overviewTitle: 'Жоба шолуы',
          overview: 'Кейіпкер дизайны, креативтік композиция және визуалды әңгімелеуге бағытталған түпнұсқа цифрлық иллюстрациялар жинағы.',
          toolsTitle: 'Құралдар мен бағыттар',
          tool1: 'Krita',
          tool2: 'Цифрлық иллюстрация',
          tool3: 'Кейіпкер дизайны',
          tool4: 'Креативтік композиция',
          contextLabel: 'Шығармашылық жоба.',
          linkLabel: 'Бұл бағыт Шығармашылық әлем бетінде толығырақ ашылады.'
        }
      },
      achievements: {
        kicker: 'Бөлім 04',
        title: 'Жетістіктер мен белсенділік',
        lead: 'Тек ием растаған академиялық жетістіктер мен тыссызықтық белсенділіктер орналастырылады.',
        empty: {
          title: 'Расталған мәліметтер әзірге жоқ',
          body: 'Бұл бетте расталған жетістіктер мен белсенділіктер карточкалар түрінде көрсетіледі: қысқа атауы, мерзімі (расталған болса) және қысқаша сипаттамасы. Расталмаған деректер жарияланбайды.'
        }
      },
      creative: {
        kicker: 'Бөлім 05',
        title: 'Шығармашылық әлем',
        lead: 'Цифрлық өнер, әңгіме және әдебиет — ойлауыма тікелей әсер ететін бағыттар.',
        galleryTitle: 'Цифрлық өнер галереясы',
        galleryNote: 'Төмендегі абстрактілі композициялар — уақытша безендіру элементтері, иемнің нақты жұмыстары емес. Түпнұсқа туындылар расталғаннан кейін олар галереяда пайда болады.',
        lightboxOpen: 'Туындыны үлкейту',
        lightboxClose: 'Терезені жабу',
        lightboxPrev: 'Алдыңғы туынды',
        lightboxNext: 'Келесі туынды',
        lightboxCaption: 'Абстрактілі композиция',
        itemIllustration: 'Цифрлық иллюстрация',
        itemIllustrationBody: 'Кейіпкер дизайны мен көріністі құрастыру — менің негізгі көркем тәжірибем.',
        itemStorytelling: 'Визуалды әңгіме',
        itemStorytellingBody: 'Көркем және ойындық жобаларда атмосфераны көзбен жеткізуге тырысамын.',
        itemEmerging: 'Жаңа технологиялар',
        itemEmergingBody: 'Интерактивті медиа мен жаңа форматтардағы тәжірибелерді бақылап отырамын.',
        litTitle: 'Әдебиет',
        litLead: 'Оқу — менің ойлауым мен баяндау стиліме тікелей әсер ететін бағыт.',
        kafkaTitle: 'Франц Кафка',
        kafkaBody: 'Кафканың шығармаларына деген қызығушылық — оның атмосфера мен ішкі күйлерді сөзбен жеткізу шеберлігіне байланысты. Нақтыlika жақсы көретін кітаптары иемнен растауды күтеді.',
        dostoevskyTitle: 'Фёдор Достоевский',
        dostoevskyBody: 'Достоевскийдің психологиялық тереңдігі мен адам жан дүниесін бейнелеуі — визуалды әңгіме мен кейіпкер дизайнына деген қызығушылығыммен үндес.',
        litNote: 'Нақтыlya кітап тізімін және сүйікті авторларды иемнен растауды күтеді.'
      },
      plans: {
        kicker: 'Бөлім 06',
        title: 'Алдағы уақыт',
        lead: 'Жалпы бағыттар мен мақсаттар — нақты мерзімдер көрсетілмейді.',
        roadmapTitle: 'Жол картасы',
        goal1: 'Бағдарламалық инженерия дағдыларын дамыта түсу',
        goal1Body: 'Тереңірек техникалық білім мен тәжірибе жинақтау.',
        goal2: 'Веб-әзірлеу мен интерактивті қосымшаларды жақсарту',
        goal2Body: 'Заманауи веб-технологиялармен және интерактивті форматтармен жұмысты жалғастыру.',
        goal3: 'Бағдарламалау мен шығармашылық дизайнды біріктіру',
        goal3Body: 'Техникалық және көркем шешімдерді қатар ұштастыру.',
        goal4: 'Мағыналы цифрлық өнімдер жасау',
        goal4Body: 'Пайдаланушыға нақты пайда әкелетін өнімдермен аяқтау.',
        quote: 'Бағдарламалық инженерия мен креативтік дизайн дағдыларын дамытып, мағыналы цифрлық өнімдер мен интерактивті тәжірибелер жасауды жоспарлаймын.'
      },
      privacy: {
        title: 'Құпиялық туралы мәлімдеме',
        p1: 'Бұл сайт — академиялық және шығармашылық портфолио.',
        p2: 'Сайт жарнамалық трекерлерді әдейі қолданбайды.',
        p3: 'Сайтта байланыс пішіні жоқ, сондықтан келушілердің хабарламалары жиналмайды.',
        p4: 'Тіл және тема қалаулары тек сіздің құрылғыңызда (жергілікті) сақталуы мүмкін.',
        p5: 'Электрондық пошта сілтемесі тек сіздің пошта бағдарламаңызды ашады.',
        p6: 'Хабарламаға сезімтал жеке ақпаратты қоспаңыз.',
        p7: 'Хостинг және пошта провайдерлері деректерді өз құпиялық саясаттарына сәйкес өңдеуі мүмкін.'
      },
      footer: {
        copy: '© 2026 · Академиялық жоба ретінде жасалған портфолио.',
        contactTitle: 'Байланыс',
        contactNotice: 'Пошта мекенжайы әзірге конфигурацияланбаған. Жеке байланыс деректері жарияланбайды.',
        contactLink: 'Пошта арқылы жазу',
        privacyLink: 'Құпиялық мәлімдемесі',
        backToTop: 'Жоғары'
      }
    },

    ru: {
      meta: {
        index: { title: 'Между кодом и творчеством — портфолио', description: 'Личное портфолио студента: информационные системы, программирование и цифровое искусство.' },
        education: { title: 'Образование — Между кодом и творчеством', description: 'Академический путь по направлению «Информационные системы»: университет и школа.' },
        skills: { title: 'Навыки — Между кодом и творчеством', description: 'Технические, творческие и языковые навыки и избранные направления обучения.' },
        projects: { title: 'Проекты — Между кодом и творчеством', description: 'Академические и творческие проекты: геймдев, веб-приложения, машинное обучение и цифровая иллюстрация.' },
        achievements: { title: 'Достижения — Между кодом и творчеством', description: 'Подтверждённые академические достижения и внешкольная активность.' },
        creative: { title: 'Творческий мир — Между кодом и творчеством', description: 'Цифровая иллюстрация, визуальный сторителлинг, литература и новые технологии.' },
        plans: { title: 'Планы — Между кодом и творчеством', description: 'Будущие академические, профессиональные и творческие цели.' }
      },
      a11y: {
        skipToContent: 'Перейти к основному содержанию',
        mainNav: 'Основная навигация',
        langSwitch: 'Выбор языка',
        themeToggle: 'Переключить тему (светлая/тёмная)',
        menuToggle: 'Открыть или закрыть меню'
      },
      header: {
        wordmark: 'Код и Творчество'
      },
      nav: {
        home: 'Главная',
        education: 'Образование',
        skills: 'Навыки',
        projects: 'Проекты',
        achievements: 'Достижения',
        creative: 'Творчество',
        plans: 'Планы'
      },
      home: {
        kicker: 'Вступление',
        title: 'Между кодом и творчеством',
        intro: 'Мне интересны информационные системы, программирование и цифровое искусство. Мне нравится соединять технологии и творчество, создавая осмысленные и оригинальные цифровые продукты.',
        ctaProjects: 'Посмотреть проекты',
        ctaCreative: 'Творческий мир',
        previewTitle: 'Основные разделы сайта',
        draftNote: 'Примечание: содержимое сайта находится в статусе черновика и требует проверки владельцем.'
      },
      education: {
        kicker: 'Раздел 01',
        title: 'Путь в образовании',
        lead: 'Академический путь от школы к университету. Откройте запись, чтобы увидеть детали.',
        uni: {
          title: 'Высшее образование — университет',
          meta: 'Бакалавриат · Направление «Информационные системы»',
          summary: 'Обучение по направлению «Информационные системы».',
          detailsTitle: 'Детали',
          body: 'Продолжаю обучение в области информационных систем: программирование, программная инженерия и работа с данными.',
          pending: 'Конкретное учебное заведение, сроки и степень ожидают подтверждения владельцем.'
        },
        prev: {
          title: 'Предыдущее образование — школа',
          meta: 'Общее среднее образование',
          summary: 'Общее среднее образование.',
          body: 'Базовое образование с уклоном в математику и творческие предметы; именно тогда появился интерес к программированию.',
          pending: 'Конкретное учебное заведение и сроки ожидают подтверждения владельцем.'
        }
      },
      skills: {
        kicker: 'Раздел 02',
        title: 'Инструменты и направления',
        lead: 'Обзор технических, творческих и языковых навыков. Уровни владения и проценты не показываются — только реальные направления.',
        programming: { title: 'Программирование' },
        web: { title: 'Веб-разработка' },
        game: { title: 'Разработка игр' },
        tools: { title: 'Базы данных и инструменты разработки' },
        creative: {
          title: 'Творческие навыки',
          illustration: 'Цифровая иллюстрация',
          visualDesign: 'Визуальный дизайн',
          storytelling: 'Визуальный сторителлинг'
        },
        coursework: {
          title: 'Избранные направления обучения',
          fundamentals: 'Основы программирования',
          se: 'Программная инженерия',
          is: 'Информационные системы'
        },
        languages: {
          title: 'Языковые навыки',
          kk: 'Казахский язык',
          ru: 'Русский язык',
          en: 'Английский язык',
          note: 'Уровни владения языками ожидают подтверждения владельцем; конкретные уровни не указываются.'
        }
      },
      projects: {
        kicker: 'Раздел 03',
        title: 'Избранные проекты',
        lead: 'Академические и творческие проекты. Нажмите «Подробнее», чтобы открыть детали.',
        techLabel: 'Технологии:',
        toolsLabel: 'Инструменты:',
        detailsBtn: 'Подробнее',
        detailsClose: 'Свернуть',
        teamBadge: 'Командный проект',
        soloBadge: 'Индивидуальный проект',
        noSource: 'Публичный исходный код этого проекта недоступен.',
        visitCreative: 'Перейти на страницу Творческого мира',
        draftNote: 'Примечание: описания проектов — черновое содержимое и требуют проверки владельцем. Абстрактные визуалы временные, позже их можно заменить реальными скриншотами.',
        ward: {
          title: 'WARD 0',
          status: 'В разработке',
          desc: 'Пиксельная психологическая детектив-игра с элементами выживания, созданная на Unity 6 и C#.',
          overviewTitle: 'Обзор проекта',
          overview: 'WARD 0 — психологическая детектив-игра с элементами выживания в пиксельном стиле. Проект разрабатывается на игровом движке Unity 6 и языке C# и остаётся в незавершённом состоянии.',
          featuresTitle: 'Особенности',
          feature1: 'Движение персонажа',
          feature2: 'Направленные анимации персонажа',
          feature3: 'Интерактивные диалоги',
          feature4: 'Атмосферные окружения',
          contextLabel: 'Индивидуальный проект',
          statusLabel: 'Текущий статус: в разработке. Полная игра не считается завершённой.'
        },
        dada: {
          title: 'DaDa Pizza',
          desc: 'Академический командный full-stack веб-проект, разработанный в апреле 2026 года: онлайн-заказ пиццы и доставка еды.',
          overviewTitle: 'Обзор проекта',
          overview: 'DaDa Pizza — академический командный full-stack веб-проект, разработанный в апреле 2026 года. Приложение посвящено онлайн-заказу пиццы и доставке еды. Frontend и backend разрабатывались в команде согласованно.',
          featuresTitle: 'Функции',
          feature1: 'Каталог продуктов и меню',
          feature2: 'Карточки продуктов',
          feature3: 'Корзина',
          feature4: 'Оформление заказа',
          feature5: 'Аутентификация пользователей',
          archTitle: 'Архитектура',
          archFrontend: 'Frontend: Angular, TypeScript',
          archBackend: 'Backend: Python, Django, Django REST Framework',
          archApi: 'Взаимодействие: REST API',
          archAuth: 'Аутентификация: JWT-токены',
          contextLabel: 'Командный учебный проект. Личный вклад ожидает подтверждения владельцем; имена участников не публикуются.',
          dateLabel: 'Апрель 2026 года'
        },
        campus: {
          title: 'Smart Campus Room Checker',
          desc: 'Академический веб-прототип на React и TypeScript для проверки свободны ли аудитории кампуса.',
          overviewTitle: 'Обзор проекта',
          overview: 'Академический веб-прототип, который проверяет доступность аудиторий кампуса, правила расписания, валидацию бронирования и включает автоматические тесты на Vitest.',
          featuresTitle: 'Направления проекта',
          feature1: 'Доступность аудиторий кампуса',
          feature2: 'Правила расписания',
          feature3: 'Валидация бронирования',
          feature4: 'Автоматические тесты на Vitest'
        },
        ml: {
          title: 'Прогноз успеваемости студентов',
          desc: 'Академический командный проект по прогнозированию успеваемости студентов с помощью машинного обучения и статистического анализа.',
          overviewTitle: 'Обзор проекта',
          overview: 'Академический командный проект по прогнозированию успеваемости студентов на основе машинного обучения и статистического анализа.',
          methodsTitle: 'Технологии и методы',
          method1: 'Python',
          method2: 'Анализ данных',
          method3: 'Регрессионные модели',
          method4: 'Оценка моделей',
          contextLabel: 'Командный проект. Исходный репозиторий сейчас недоступен.'
        },
        illu: {
          title: 'Портфолио цифровой иллюстрации',
          desc: 'Коллекция оригинальных цифровых иллюстраций о дизайне персонажей и визуальном сторителлинге.',
          overviewTitle: 'Обзор проекта',
          overview: 'Коллекция оригинальных цифровых иллюстраций, посвящённых дизайну персонажей, творческой композиции и визуальному сторителлингу.',
          toolsTitle: 'Инструменты и направления',
          tool1: 'Krita',
          tool2: 'Цифровая иллюстрация',
          tool3: 'Дизайн персонажей',
          tool4: 'Творческая композиция',
          contextLabel: 'Творческий проект.',
          linkLabel: 'Это направление подробнее раскрыто на странице Творческого мира.'
        }
      },
      achievements: {
        kicker: 'Раздел 04',
        title: 'Достижения и активность',
        lead: 'Публикуются только подтверждённые владельцем достижения и внешкольная активность.',
        empty: {
          title: 'Подтверждённых данных пока нет',
          body: 'Здесь подтверждённые достижения и активность появятся в виде карточек: короткое название, дата (если подтверждена) и краткое описание. Неподтверждённые данные не публикуются.'
        }
      },
      creative: {
        kicker: 'Раздел 05',
        title: 'Творческий мир',
        lead: 'Цифровое искусство, повествование и литература — направления, напрямую влияющие на моё мышление.',
        galleryTitle: 'Галерея цифрового искусства',
        galleryNote: 'Абстрактные композиции ниже — временные декоративные элементы, а не реальные работы владельца. Оригинальные произведения появятся в галерее после их подтверждения.',
        lightboxOpen: 'Увеличить произведение',
        lightboxClose: 'Закрыть окно',
        lightboxPrev: 'Предыдущее произведение',
        lightboxNext: 'Следующее произведение',
        lightboxCaption: 'Абстрактная композиция',
        itemIllustration: 'Цифровая иллюстрация',
        itemIllustrationBody: 'Дизайн персонажей и построение сцен — моя основная художественная практика.',
        itemStorytelling: 'Визуальный сторителлинг',
        itemStorytellingBody: 'В художественных и игровых проектах стараюсь передавать атмосферу визуально.',
        itemEmerging: 'Новые технологии',
        itemEmergingBody: 'Слежу за интерактивными медиа и экспериментами в новых форматах.',
        litTitle: 'Литература',
        litLead: 'Чтение — направление, напрямую влияющее на моё мышление и стиль повествования.',
        kafkaTitle: 'Франц Кафка',
        kafkaBody: 'Интерес к произведениям Кафки связан с его мастерством передавать атмосферу и внутренние состояния словами. Конкретные любимые книги ожидают подтверждения владельцем.',
        dostoevskyTitle: 'Фёдор Достоевский',
        dostoevskyBody: 'Психологическая глубина Достоевского и его изображение человеческой души созвучны моему интересу к визуальному сторителлингу и дизайну персонажей.',
        litNote: 'Конкретный список книг и любимые авторы ожидают подтверждения владельцем.'
      },
      plans: {
        kicker: 'Раздел 06',
        title: 'Вперёд',
        lead: 'Общие направления и цели — без конкретных сроков.',
        roadmapTitle: 'Дорожная карта',
        goal1: 'Продолжать развивать навыки программной инженерии',
        goal1Body: 'Накапливать более глубокие технические знания и опыт.',
        goal2: 'Развивать веб-разработку и создание интерактивных приложений',
        goal2Body: 'Продолжать работу с современными веб-технологиями и интерактивными форматами.',
        goal3: 'Соединять программирование и творческий дизайн',
        goal3Body: 'Параллельно оттачивать технические и художественные решения.',
        goal4: 'Создавать осмысленные цифровые продукты',
        goal4Body: 'Доводить работу до продуктов, приносящих пользователю реальную пользу.',
        quote: 'Я планирую развивать навыки программной инженерии и креативного дизайна, создавая осмысленные цифровые продукты и интерактивные впечатления.'
      },
      privacy: {
        title: 'Заявление о конфиденциальности',
        p1: 'Этот сайт — академическое и творческое портфолио.',
        p2: 'Сайт намеренно не использует рекламные трекеры.',
        p3: 'На сайте нет контактной формы, поэтому сообщения посетителей не собираются.',
        p4: 'Язык и тема могут сохраняться локально на вашем устройстве.',
        p5: 'Ссылка на электронную почту лишь открывает вашу почтовую программу.',
        p6: 'Не включайте в письмо чувствительную личную информацию.',
        p7: 'Хостинг и почтовые провайдеры могут обрабатывать данные согласно их собственным политикам конфиденциальности.'
      },
      footer: {
        copy: '© 2026 · Портфолио, созданное как учебный проект.',
        contactTitle: 'Связаться',
        contactNotice: 'Адрес электронной почты пока не настроен. Личные контактные данные не публикуются.',
        contactLink: 'Написать по email',
        privacyLink: 'Заявление о конфиденциальности',
        backToTop: 'Наверх'
      }
    },

    en: {
      meta: {
        index: { title: 'Between Code and Creativity — Portfolio', description: 'Personal portfolio of a university student interested in information systems, programming and digital art.' },
        education: { title: 'Education — Between Code and Creativity', description: 'Academic path in Information Systems: university and school education.' },
        skills: { title: 'Skills — Between Code and Creativity', description: 'Technical, creative and language skills alongside selected learning areas.' },
        projects: { title: 'Projects — Between Code and Creativity', description: 'Academic and creative projects: game development, web applications, machine learning and digital illustration.' },
        achievements: { title: 'Achievements — Between Code and Creativity', description: 'Verified academic achievements and extracurricular activities.' },
        creative: { title: 'Creative World — Between Code and Creativity', description: 'Digital illustration, visual storytelling, literature and emerging technologies.' },
        plans: { title: 'Future Plans — Between Code and Creativity', description: 'Future academic, professional and creative goals.' }
      },
      a11y: {
        skipToContent: 'Skip to main content',
        mainNav: 'Main navigation',
        langSwitch: 'Language selection',
        themeToggle: 'Toggle light or dark theme',
        menuToggle: 'Open or close menu'
      },
      header: {
        wordmark: 'Code & Creativity'
      },
      nav: {
        home: 'Home',
        education: 'Education',
        skills: 'Skills',
        projects: 'Projects',
        achievements: 'Achievements',
        creative: 'Creative',
        plans: 'Plans'
      },
      home: {
        kicker: 'Introduction',
        title: 'Between Code and Creativity',
        intro: 'I am interested in information systems, programming and digital art. I enjoy combining technology and creativity to build meaningful and original digital products.',
        ctaProjects: 'Explore Projects',
        ctaCreative: 'Creative World',
        previewTitle: 'Main sections of the website',
        draftNote: 'Note: all content on this site is draft material that requires owner verification.'
      },
      education: {
        kicker: 'Section 01',
        title: 'Academic Path',
        lead: 'The academic path from school to university. Open an entry to reveal its details.',
        uni: {
          title: 'Higher education — university',
          meta: 'Bachelor studies · Information Systems focus',
          summary: 'Studies in the Information Systems focus.',
          detailsTitle: 'Details',
          body: 'Continuing studies in information systems: programming, software engineering and working with data.',
          pending: 'Actual institution, dates and qualification are pending owner confirmation.'
        },
        prev: {
          title: 'Previous education — school',
          meta: 'General secondary education',
          summary: 'General secondary education.',
          body: 'Foundational education oriented toward mathematics and creative subjects, where the interest in programming first appeared.',
          pending: 'Actual institution and dates are pending owner confirmation.'
        }
      },
      skills: {
        kicker: 'Section 02',
        title: 'Tools and Directions',
        lead: 'An overview of technical, creative and language skills. No proficiency levels or percentages are shown — only real directions.',
        programming: { title: 'Programming' },
        web: { title: 'Web Development' },
        game: { title: 'Game Development' },
        tools: { title: 'Databases and development tools' },
        creative: {
          title: 'Creative skills',
          illustration: 'Digital illustration',
          visualDesign: 'Visual design',
          storytelling: 'Visual storytelling'
        },
        coursework: {
          title: 'Selected learning areas',
          fundamentals: 'Programming Fundamentals',
          se: 'Software Engineering',
          is: 'Information Systems'
        },
        languages: {
          title: 'Language skills',
          kk: 'Kazakh',
          ru: 'Russian',
          en: 'English',
          note: 'Language proficiency levels are pending owner confirmation; no specific levels are stated.'
        }
      },
      projects: {
        kicker: 'Section 03',
        title: 'Selected Projects',
        lead: 'Academic and creative projects. Use the Details button to expand a case study.',
        techLabel: 'Technologies:',
        toolsLabel: 'Tools:',
        detailsBtn: 'Details',
        detailsClose: 'Collapse',
        teamBadge: 'Team project',
        soloBadge: 'Individual project',
        noSource: 'Public source code is not available for this project.',
        visitCreative: 'Visit the Creative World page',
        draftNote: 'Note: project descriptions are draft content requiring owner verification. Abstract visuals are temporary placeholders that can be replaced with approved screenshots later.',
        ward: {
          title: 'WARD 0',
          status: 'In Development',
          desc: 'A pixel-art psychological mystery and survival game developed with Unity 6 and C#.',
          overviewTitle: 'Project overview',
          overview: 'WARD 0 is a pixel-art psychological mystery and survival game. It is developed with the Unity 6 game engine and C# and remains unfinished.',
          featuresTitle: 'Features',
          feature1: 'Character movement',
          feature2: 'Directional character animations',
          feature3: 'Interactive dialogue',
          feature4: 'Atmospheric environments',
          contextLabel: 'Individual project',
          statusLabel: 'Current status: in development. The full game is not considered completed.'
        },
        dada: {
          title: 'DaDa Pizza',
          desc: 'An academic team full-stack web application developed in April 2026: online pizza ordering and food delivery.',
          overviewTitle: 'Project overview',
          overview: 'DaDa Pizza is an academic team full-stack web application developed in April 2026. The application focuses on online pizza ordering and food delivery. Frontend and backend development were coordinated within the team.',
          featuresTitle: 'Features',
          feature1: 'Product catalog and menu',
          feature2: 'Product cards',
          feature3: 'Shopping cart',
          feature4: 'Order placement',
          feature5: 'User authentication',
          archTitle: 'Architecture',
          archFrontend: 'Frontend: Angular, TypeScript',
          archBackend: 'Backend: Python, Django, Django REST Framework',
          archApi: 'Communication: REST API',
          archAuth: 'Authentication: JWT tokens',
          contextLabel: 'Collaborative academic project. Individual contribution is pending owner confirmation; teammates\' names are not published.',
          dateLabel: 'April 2026'
        },
        campus: {
          title: 'Smart Campus Room Checker',
          desc: 'An academic web prototype built with React and TypeScript for checking campus room availability.',
          overviewTitle: 'Project overview',
          overview: 'An academic web application prototype that checks campus room availability, scheduling rules and booking validation, including automated tests written with Vitest.',
          featuresTitle: 'Project focus',
          feature1: 'Campus room availability',
          feature2: 'Scheduling rules',
          feature3: 'Booking validation',
          feature4: 'Automated tests with Vitest'
        },
        ml: {
          title: 'Student Performance Prediction',
          desc: 'An academic team project exploring student performance prediction using machine learning and statistical analysis.',
          overviewTitle: 'Project overview',
          overview: 'An academic team project exploring student performance prediction based on machine learning and statistical analysis.',
          methodsTitle: 'Technologies and methods',
          method1: 'Python',
          method2: 'Data analysis',
          method3: 'Regression models',
          method4: 'Model evaluation',
          contextLabel: 'Team project. The original repository is currently unavailable.'
        },
        illu: {
          title: 'Digital Illustration Portfolio',
          desc: 'A collection of original digital illustrations exploring character design and visual storytelling.',
          overviewTitle: 'Project overview',
          overview: 'A collection of original digital illustrations exploring character design, creative composition and visual storytelling.',
          toolsTitle: 'Tools and areas',
          tool1: 'Krita',
          tool2: 'Digital illustration',
          tool3: 'Character design',
          tool4: 'Creative composition',
          contextLabel: 'Creative project.',
          linkLabel: 'This direction is explored further on the Creative World page.'
        }
      },
      achievements: {
        kicker: 'Section 04',
        title: 'Achievements and Activities',
        lead: 'Only verified academic achievements and extracurricular activities approved by the owner are published.',
        empty: {
          title: 'No verified entries yet',
          body: 'Verified achievements and activities will appear here as cards: a short title, a date where verified, and a concise description. Unverified entries are never invented or published.'
        }
      },
      creative: {
        kicker: 'Section 05',
        title: 'Creative World',
        lead: 'Digital art, storytelling and literature — directions that directly shape the way I think.',
        galleryTitle: 'Digital art gallery',
        galleryNote: 'The abstract compositions below are temporary decorative elements, not the owner\'s actual artwork. Original pieces will appear in the gallery once they are approved.',
        lightboxOpen: 'Enlarge the artwork',
        lightboxClose: 'Close the viewer',
        lightboxPrev: 'Previous artwork',
        lightboxNext: 'Next artwork',
        lightboxCaption: 'Abstract composition',
        itemIllustration: 'Digital illustration',
        itemIllustrationBody: 'Character design and scene building are my core artistic practice.',
        itemStorytelling: 'Visual storytelling',
        itemStorytellingBody: 'In art and game projects I try to convey atmosphere visually.',
        itemEmerging: 'Emerging technologies',
        itemEmergingBody: 'I follow interactive media and experiments with new formats.',
        litTitle: 'Literature',
        litLead: 'Reading is a direction that directly informs my thinking and narrative style.',
        kafkaTitle: 'Franz Kafka',
        kafkaBody: 'The interest in Kafka\'s work comes from his ability to convey atmosphere and inner states through words. Specific favorite books are pending owner confirmation.',
        dostoevskyTitle: 'Fyodor Dostoevsky',
        dostoevskyBody: 'Dostoevsky\'s psychological depth and portrayal of the human soul resonate with my interest in visual storytelling and character design.',
        litNote: 'A specific list of books and favorite authors is pending owner confirmation.'
      },
      plans: {
        kicker: 'Section 06',
        title: 'What Comes Next',
        lead: 'General directions and goals — no specific deadlines.',
        roadmapTitle: 'Roadmap',
        goal1: 'Continue developing software engineering skills',
        goal1Body: 'Accumulate deeper technical knowledge and hands-on experience.',
        goal2: 'Improve web development and interactive application development',
        goal2Body: 'Keep working with modern web technologies and interactive formats.',
        goal3: 'Combine programming and creative design',
        goal3Body: 'Refine technical and artistic solutions side by side.',
        goal4: 'Build meaningful digital products',
        goal4Body: 'Bring work together into products that bring real value to users.',
        quote: 'I plan to develop my software engineering and creative design skills while building meaningful digital products and interactive experiences.'
      },
      privacy: {
        title: 'Privacy Statement',
        p1: 'This website is an academic and creative portfolio.',
        p2: 'The website does not intentionally use advertising trackers.',
        p3: 'There is no contact form, so visitor messages are not collected.',
        p4: 'Language and theme preferences may be stored locally on your device.',
        p5: 'An email link only opens your own mail application.',
        p6: 'Please do not include sensitive personal information in your message.',
        p7: 'Hosting and email providers may process data according to their own privacy policies.'
      },
      footer: {
        copy: '© 2026 · Portfolio created as an academic project.',
        contactTitle: 'Contact',
        contactNotice: 'No email address is configured yet. Private contact details are not published.',
        contactLink: 'Write by email',
        privacyLink: 'Privacy statement',
        backToTop: 'Back to top'
      }
    }
  };

  window.SUPPORTED_LANGS = ['kk', 'ru', 'en'];
  window.DEFAULT_LANG = 'kk';
})();
