/* translations.js — centralized dictionary for kk / ru / en.
   Keys are addressed by data-i18n (textContent), data-i18n-attr="attr:key" and
   programmatic lookup via window.TRANSLATIONS. Values are plain text only;
   never put HTML markup here — content is applied with textContent. */

(function () {
  'use strict';

  window.TRANSLATIONS = {
    kk: {
      meta: {
        title: 'Код пен шығармашылық арасында — портфолио',
        description: 'Ақпараттық жүйелер, бағдарламалау және цифрлық өнермен айналысатын студенттің жеке портфолиосы.'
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
        creative: 'Шығармашылық',
        plans: 'Жоспарлар',
        contact: 'Байланыс'
      },
      home: {
        kicker: 'Кіріспе',
        title: 'Код пен шығармашылық арасында',
        intro: 'Мен ақпараттық жүйелер, бағдарламалау және цифрлық өнермен қызығамын. Технология мен шығармашылықты біріктіріп, мағыналы және өзгеше цифрлық өнімдер жасағанды ұнатамын.',
        ctaProjects: 'Жобаларды көру',
        ctaContact: 'Байланысқа шығу',
        draftNote: 'Ескерту: бұл сайттағы мазмұн жоба күйінде, иесі тексеруді қажет етеді.'
      },
      education: {
        kicker: 'Бөлім 01',
        title: 'Білім жолым',
        uni: {
          title: 'Жоғары білім — университет',
          meta: 'Бакалавриат · Ақпараттық жүйелер бағдары',
          body: 'Ақпараттық жүйелер саласында білім алуды жалғастыруда: бағдарламалау, бағдарламалық инженерия және деректермен жұмыс негіздері.',
          pending: 'Нақты оқу орны, оқу мерзімі мен дәрежесі иемнен растауды күтеді.'
        },
        prev: {
          title: 'Алдыңғы білім',
          meta: 'Жалпы орта білім',
          body: 'Математикаға және шығармашылық пәндерге бейімделген негізгі білім; бағдарламалауға деген қызығушылық осы кезеңде қалыптасты.',
          pending: 'Нақты оқу орны мен оқу мерзімі иемнен растауды күтеді.'
        }
      },
      skills: {
        kicker: 'Бөлім 02',
        title: 'Құралдар мен бағыттар',
        technical: {
          title: 'Техникалық дағдылар'
        },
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
        }
      },
      projects: {
        kicker: 'Бөлім 03',
        title: 'Таңдалған жобалар',
        techLabel: 'Технологиялар:',
        draftNote: 'Ескерту: жобалардың сипаттамалары — жобалық мазмұн, иемнің тексерісін қажет етеді. Абстрактілі бейнесымбаттар уақытша, оларды кейін нақты скриншоттарға ауыстыруға болады.',
        ward: {
          status: 'Әзірленуде',
          desc: 'Unity және C# негізінде жасалған пиксель-арт жанрындағы психологиялық құпия ойын. Жобада кейіпкердің қозғалысы, интерактивтік диалог және атмосфералық орта зерттеледі.'
        },
        campus: {
          title: 'Зерделі кампус — аудитория тексергіші',
          desc: 'Сабақ кестесінің ережелері мен автоматтандырылған тестерге сүйеніп, кампус аудиторияларының бос тұрғанын тексерген академиялық веб-қосымша прототипі.'
        },
        ml: {
          title: 'Студент үлгерімінің болжамы',
          teamBadge: 'Топтық жоба',
          desc: 'Машиналық оқыту модельдерін студенттердің оқу үлгерімін болжау мақсатында зерттеген академиялық топтық жоба.'
        },
        illu: {
          title: 'Цифрлық иллюстрация портфолиосы',
          toolsLabel: 'Құралдар:',
          desc: 'Цифрлық иллюстрация, кейіпкер дизайны және визуалды әңгімелеу төңірегіндегі шығармашылық жинақ.'
        }
      },
      achievements: {
        kicker: 'Бөлім 04',
        title: 'Жетістіктер мен белсенділік',
        empty: {
          title: 'Расталған мәліметтер әзірге жоқ',
          body: 'Бұл бөлімге тек ием растаған академиялық жетістіктер мен сыртқы белсенділіктер орналастырылады. Расталмаған деректер жарияланбайды.'
        }
      },
      creative: {
        kicker: 'Бөлім 05',
        title: 'Шығармашылық әлем',
        lead: 'Технологиядан тыс қызығушылықтарым ойлауыма мен көзқарасыма тікелей әсер етеді.',
        illustration: {
          title: 'Цифрлық иллюстрация',
          body: 'Кейіпкер дизайны мен көріністі құрастыру — менің негізгі көркем тәжірибем.'
        },
        storytelling: {
          title: 'Визуалды әңгіме',
          body: 'Көркем және ойындық жобаларда атмосфераны көзбен жеткізуге тырысамын.'
        },
        literature: {
          title: 'Әдебиет',
          body: 'Оқу мен әңгіме құрылымын түсіну дизайныма тікелей әсер етеді.'
        },
        music: {
          title: 'Музыка',
          body: 'Ритм мен ырғақ — көркем де бағдарламалық жұмыстардағы шабыт көзі.'
        },
        emerging: {
          title: 'Жаңа технологиялар',
          body: 'Интерактивті медиа мен жаңа форматтардағы тәжірибелерді бақылап отырамын.'
        },
        gallery: {
          title: 'Түпнұсқа жұмыстар галереясы',
          body: 'Бұл орын кейін менің өз көркем жұмыстарыммен толтырылады.'
        }
      },
      plans: {
        kicker: 'Бөлім 06',
        title: 'Алдағы уақыт',
        body: 'Бағдарламалық инженерия мен креативтік дизайн дағдыларын дамытып, мағыналы цифрлық өнімдер мен интерактивті тәжірибелер жасауды жоспарлаймын.'
      },
      contact: {
        kicker: 'Бөлім 07',
        title: 'Хабарласу',
        lead: 'Сұрағыңыз, пікіріңіз болса немесе бірлескен жоба туралы айтқыңыз келсе — төмендегі пішінді толтырыңыз.',
        unavailable: {
          title: 'Электрондық пошта арқылы байланыс әзірге қолжетімсіз.',
          body: 'Рұқсат етілген кәсіби пошта мекенжайы конфигурацияланғанша, пішін хабарлама дайындамайды. Жеке байланыс деректері жарияланбайды.'
        },
        form: {
          nameLabel: 'Атыңыз',
          namePlaceholder: 'Атыңызды жазыңыз',
          emailLabel: 'Электрондық пошта',
          emailPlaceholder: 'name@example.com',
          messageLabel: 'Хабарлама',
          messagePlaceholder: 'Хабарламаңызды жазыңыз',
          messageHint: 'Мәтін 20 мен 2000 таңба аралығында болуы тиіс.',
          submit: 'Хабарлама дайындау'
        },
        errors: {
          nameRequired: 'Атыңызды жазуды өтінемін.',
          emailRequired: 'Электрондық пошта мекенжайын жазуды өтінемін.',
          emailInvalid: 'Электрондық пошта мекенжайының пішімі дұрыс емес (мысалы: name@example.com).',
          messageRequired: 'Хабарламаны жазуды өтінемін.',
          messageLength: 'Хабарлама 20 таңбадан кем және 2000 таңбадан аспауы тиіс.'
        }
      },
      privacy: {
        title: 'Құпиялық туралы мәлімдеме',
        p1: 'Бұл сайт — академиялық және шығармашылық портфолио.',
        p2: 'Сайт жарнамалық трекерлерді әдейі қолданбайды.',
        p3: 'Байланыс пішінінің деректері сайттың дерекқорында сақталмайды.',
        p4: 'Тіл және тема қалаулары тек сіздің құрылғыңызда (жергілікті) сақталуы мүмкін.',
        p5: 'Байланыс пішіні тек электрондық пошта хабарламасын дайындайды.',
        p6: 'Хабарламаға сезімтал жеке ақпаратты қоспаңыз.',
        p7: 'Хостинг және пошта провайдерлері деректерді өз құпиялық саясаттарына сәйкес өңдеуі мүмкін.'
      },
      footer: {
        copy: '© 2026 · Академиялық жоба ретінде жасалған портфолио.',
        privacyLink: 'Құпиялық мәлімдемесі',
        backToTop: 'Жоғары'
      },
      formStatus: {
        draftReady: 'Хабарламаға арналған жоба дайындалды: пошта бағдарламаңыз ашылды.',
        notAvailable: 'Пошта мекенжайы әзірге конфигурацияланбаған, сондықтан хабарлама дайындалмады.'
      }
    },

    ru: {
      meta: {
        title: 'Между кодом и творчеством — портфолио',
        description: 'Личное портфолио студента: информационные системы, программирование и цифровое искусство.'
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
        plans: 'Планы',
        contact: 'Контакты'
      },
      home: {
        kicker: 'Вступление',
        title: 'Между кодом и творчеством',
        intro: 'Мне интересны информационные системы, программирование и цифровое искусство. Мне нравится соединять технологии и творчество, создавая осмысленные и оригинальные цифровые продукты.',
        ctaProjects: 'Посмотреть проекты',
        ctaContact: 'Связаться со мной',
        draftNote: 'Примечание: содержимое сайта находится в статусе черновика и требует проверки владельцем.'
      },
      education: {
        kicker: 'Раздел 01',
        title: 'Путь в образовании',
        uni: {
          title: 'Высшее образование — университет',
          meta: 'Бакалавриат · Направление «Информационные системы»',
          body: 'Продолжаю обучение в области информационных систем: программирование, программная инженерия и работа с данными.',
          pending: 'Конкретное учебное заведение, сроки и степень ожидают подтверждения владельцем.'
        },
        prev: {
          title: 'Предыдущее образование',
          meta: 'Общее среднее образование',
          body: 'Базовое образование с уклоном в математику и творческие предметы; именно тогда появился интерес к программированию.',
          pending: 'Конкретное учебное заведение и сроки ожидают подтверждения владельцем.'
        }
      },
      skills: {
        kicker: 'Раздел 02',
        title: 'Инструменты и направления',
        technical: {
          title: 'Технические навыки'
        },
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
        }
      },
      projects: {
        kicker: 'Раздел 03',
        title: 'Избранные проекты',
        techLabel: 'Технологии:',
        draftNote: 'Примечание: описания проектов — черновое содержимое и требуют проверки владельцем. Абстрактные визуалы временные, позже их можно заменить реальными скриншотами.',
        ward: {
          status: 'В разработке',
          desc: 'Пиксельная психологическая детектив-игра, созданная на Unity и C#. Проект исследует движение персонажа, интерактивные диалоги и атмосферные окружения.'
        },
        campus: {
          title: 'Smart Campus Room Checker',
          desc: 'Академический веб-прототип, который проверяет свободны ли аудитории кампуса на основе правил расписания и автоматических тестов.'
        },
        ml: {
          title: 'Прогноз успеваемости студентов',
          teamBadge: 'Командный проект',
          desc: 'Академический командный проект по исследованию моделей машинного обучения для прогнозирования успеваемости студентов.'
        },
        illu: {
          title: 'Портфолио цифровой иллюстрации',
          toolsLabel: 'Инструменты:',
          desc: 'Творческая коллекция о цифровой иллюстрации, дизайне персонажей и визуальном сторителлинге.'
        }
      },
      achievements: {
        kicker: 'Раздел 04',
        title: 'Достижения и активность',
        empty: {
          title: 'Подтверждённых данных пока нет',
          body: 'Здесь будут публиковаться только подтверждённые владельцем академические достижения и внешкольная активность. Неподтверждённые данные не публикуются.'
        }
      },
      creative: {
        kicker: 'Раздел 05',
        title: 'Творческий мир',
        lead: 'Интересы за пределами технологий напрямую влияют на моё мышление и восприятие.',
        illustration: {
          title: 'Цифровая иллюстрация',
          body: 'Дизайн персонажей и построение сцен — моя основная художественная практика.'
        },
        storytelling: {
          title: 'Визуальный сторителлинг',
          body: 'В художественных и игровых проектах стараюсь передавать атмосферу визуально.'
        },
        literature: {
          title: 'Литература',
          body: 'Чтение и понимание структуры истории напрямую влияют на мой дизайн.'
        },
        music: {
          title: 'Музыка',
          body: 'Ритм и гармония — источник вдохновения и в творческих, и в программных проектах.'
        },
        emerging: {
          title: 'Новые технологии',
          body: 'Слежу за интерактивными медиа и экспериментами в новых форматах.'
        },
        gallery: {
          title: 'Галерея оригинальных работ',
          body: 'Это место будет заполнено моими собственными художественными работами позже.'
        }
      },
      plans: {
        kicker: 'Раздел 06',
        title: 'Вперёд',
        body: 'Я планирую развивать навыки программной инженерии и креативного дизайна, создавая осмысленные цифровые продукты и интерактивные впечатления.'
      },
      contact: {
        kicker: 'Раздел 07',
        title: 'Связаться',
        lead: 'Если у вас есть вопрос, отзыв или идея совместного проекта — заполните форму ниже.',
        unavailable: {
          title: 'Связь по электронной почте пока недоступна.',
          body: 'Пока не настроен одобренный профессиональный адрес, форма не готовит письмо. Личные контактные данные не публикуются.'
        },
        form: {
          nameLabel: 'Имя',
          namePlaceholder: 'Ваше имя',
          emailLabel: 'Электронная почта',
          emailPlaceholder: 'name@example.com',
          messageLabel: 'Сообщение',
          messagePlaceholder: 'Ваше сообщение',
          messageHint: 'Текст должен содержать от 20 до 2000 символов.',
          submit: 'Подготовить письмо'
        },
        errors: {
          nameRequired: 'Пожалуйста, укажите имя.',
          emailRequired: 'Пожалуйста, укажите адрес электронной почты.',
          emailInvalid: 'Неверный формат адреса электронной почты (например: name@example.com).',
          messageRequired: 'Пожалуйста, введите сообщение.',
          messageLength: 'Сообщение должно содержать от 20 до 2000 символов.'
        }
      },
      privacy: {
        title: 'Заявление о конфиденциальности',
        p1: 'Этот сайт — академическое и творческое портфолио.',
        p2: 'Сайт намеренно не использует рекламные трекеры.',
        p3: 'Данные контактной формы не сохраняются в базе данных сайта.',
        p4: 'Язык и тема могут сохраняться локально на вашем устройстве.',
        p5: 'Контактная форма готовит черновик электронного письма.',
        p6: 'Не включайте в сообщение чувствительную личную информацию.',
        p7: 'Хостинг и почтовые провайдеры могут обрабатывать данные согласно их собственным политикам конфиденциальности.'
      },
      footer: {
        copy: '© 2026 · Портфолио, созданное как учебный проект.',
        privacyLink: 'Заявление о конфиденциальности',
        backToTop: 'Наверх'
      },
      formStatus: {
        draftReady: 'Черновик письма подготовлен: открылась ваша почтовая программа.',
        notAvailable: 'Почтовый адрес пока не настроен, поэтому письмо не было подготовлено.'
      }
    },

    en: {
      meta: {
        title: 'Between Code and Creativity — Portfolio',
        description: 'Personal portfolio of a university student interested in information systems, programming and digital art.'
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
        plans: 'Plans',
        contact: 'Contact'
      },
      home: {
        kicker: 'Introduction',
        title: 'Between Code and Creativity',
        intro: 'I am interested in information systems, programming and digital art. I enjoy combining technology and creativity to build meaningful and original digital products.',
        ctaProjects: 'Explore Projects',
        ctaContact: 'Get in Touch',
        draftNote: 'Note: all content on this site is draft material that requires owner verification.'
      },
      education: {
        kicker: 'Section 01',
        title: 'Academic Path',
        uni: {
          title: 'Higher education — university',
          meta: 'Bachelor studies · Information Systems focus',
          body: 'Continuing studies in information systems: programming, software engineering and working with data.',
          pending: 'Actual institution, dates and qualification are pending owner confirmation.'
        },
        prev: {
          title: 'Previous education',
          meta: 'General secondary education',
          body: 'Foundational education oriented toward mathematics and creative subjects, where the interest in programming first appeared.',
          pending: 'Actual institution and dates are pending owner confirmation.'
        }
      },
      skills: {
        kicker: 'Section 02',
        title: 'Tools and Directions',
        technical: {
          title: 'Technical skills'
        },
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
        }
      },
      projects: {
        kicker: 'Section 03',
        title: 'Selected Projects',
        techLabel: 'Technologies:',
        draftNote: 'Note: project descriptions are draft content requiring owner verification. Abstract visuals are temporary placeholders that can be replaced with approved screenshots later.',
        ward: {
          status: 'In Development',
          desc: 'A pixel-art psychological mystery game developed using Unity and C#. The project explores character movement, interactive dialogue and atmospheric environments.'
        },
        campus: {
          title: 'Smart Campus Room Checker',
          desc: 'An academic web application prototype that checks campus room availability using scheduling rules and automated tests.'
        },
        ml: {
          title: 'Student Performance Prediction',
          teamBadge: 'Team project',
          desc: 'An academic team project exploring machine learning models for student performance prediction.'
        },
        illu: {
          title: 'Digital Illustration Portfolio',
          toolsLabel: 'Tools:',
          desc: 'A creative collection exploring digital illustration, character design and visual storytelling.'
        }
      },
      achievements: {
        kicker: 'Section 04',
        title: 'Achievements and Activities',
        empty: {
          title: 'No verified entries yet',
          body: 'This section will only publish verified academic achievements and extracurricular activities approved by the owner. Unverified entries are never invented or published.'
        }
      },
      creative: {
        kicker: 'Section 05',
        title: 'Creative World',
        lead: 'Interests beyond technology directly shape the way I think and see the world.',
        illustration: {
          title: 'Digital illustration',
          body: 'Character design and scene building are my core artistic practice.'
        },
        storytelling: {
          title: 'Visual storytelling',
          body: 'In art and game projects I try to convey atmosphere visually.'
        },
        literature: {
          title: 'Literature',
          body: 'Reading and understanding narrative structure directly inform my design work.'
        },
        music: {
          title: 'Music',
          body: 'Rhythm and harmony inspire both artistic and programming work.'
        },
        emerging: {
          title: 'Emerging technologies',
          body: 'I follow interactive media and experiments with new formats.'
        },
        gallery: {
          title: 'Original work gallery',
          body: 'This space will later be filled with my own original artwork.'
        }
      },
      plans: {
        kicker: 'Section 06',
        title: 'What Comes Next',
        body: 'I plan to develop my software engineering and creative design skills while building meaningful digital products and interactive experiences.'
      },
      contact: {
        kicker: 'Section 07',
        title: 'Contact',
        lead: 'If you have a question, feedback or an idea for a joint project — use the form below.',
        unavailable: {
          title: 'Email contact is not yet available.',
          body: 'Until an approved professional recipient address is configured, the form does not prepare an email draft. Private contact details are not published.'
        },
        form: {
          nameLabel: 'Name',
          namePlaceholder: 'Your name',
          emailLabel: 'Email',
          emailPlaceholder: 'name@example.com',
          messageLabel: 'Message',
          messagePlaceholder: 'Your message',
          messageHint: 'The text must be between 20 and 2000 characters.',
          submit: 'Prepare Email Draft'
        },
        errors: {
          nameRequired: 'Please enter your name.',
          emailRequired: 'Please enter your email address.',
          emailInvalid: 'The email address format is invalid (e.g. name@example.com).',
          messageRequired: 'Please enter a message.',
          messageLength: 'The message must be between 20 and 2000 characters.'
        }
      },
      privacy: {
        title: 'Privacy Statement',
        p1: 'This website is an academic and creative portfolio.',
        p2: 'The website does not intentionally use advertising trackers.',
        p3: 'Contact form submissions are not stored in a website database.',
        p4: 'Language and theme preferences may be stored locally on your device.',
        p5: 'The contact form prepares an email draft.',
        p6: 'Please do not include sensitive personal information in your message.',
        p7: 'Hosting and email providers may process data according to their own privacy policies.'
      },
      footer: {
        copy: '© 2026 · Portfolio created as an academic project.',
        privacyLink: 'Privacy statement',
        backToTop: 'Back to top'
      },
      formStatus: {
        draftReady: 'An email draft has been prepared: your mail application opened.',
        notAvailable: 'No recipient email is configured yet, so no draft was prepared.'
      }
    }
  };

  window.SUPPORTED_LANGS = ['kk', 'ru', 'en'];
  window.DEFAULT_LANG = 'kk';
})();
