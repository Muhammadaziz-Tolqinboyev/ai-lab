// Extended translations for all pages - 9 языков
const translations = {
    // Узбекский (по умолчанию)
    uz: {
        nav: {
            home: "Bosh sahifa",
            ai: "Sun'iy intellekt",
            projects: "Loyihalar",
            dashboard: "Boshqaruv paneli",
            aichat: "AI Chat",
            connect: "Bog'lanish"
        },
        hero: {
            title: "AI LAB",
            subtitle: "Aqlli tizimlarni tadqiq qilish laboratoriyasi"
        },
        stats: {
            projects: "Faol loyihalar",
            experiments: "Davom etayotgan tajribalar",
            researchers: "Tadqiqotchilar"
        },
        features: {
            ai: { title: "AI va loyihalar" },
            visual: { title: "Vizual intellekt" },
            systems: { title: "Ma'lumotlar tizimlari" }
        },
        ai: {
            title: "Sun'iy Intellekt",
            subtitle: "Zamonaviy AI texnologiyalari va tadqiqotlar",
            neural: {
                title: "Neyron tarmoqlar",
                desc: "Chuqur o'rganish va neyron tarmoqlar asosida tasvir va matn tahlili"
            },
            vision: {
                title: "Kompyuter ko'rishi",
                desc: "Ob'ektlarni aniqlash, segmentatsiya va tasvir generatsiyasi"
            },
            nlp: {
                title: "Tabiiy til",
                desc: "Matn tahlili, tarjima va til generatsiyasi texnologiyalari"
            },
            robotics: {
                title: "Robotexnika",
                desc: "Avtonom tizimlar va robotlar uchun sun'iy intellekt"
            },
            ml: {
                title: "Mashina o'rganishi",
                desc: "Bashorat modellari va ma'lumotlar tahlili algoritmlari"
            },
            gen: {
                title: "Generativ AI",
                desc: "Yangi kontent yaratish: matn, tasvir, musiqa va video"
            }
        },
        projects: {
            title: "Loyihalar",
            subtitle: "Faol tadqiqot loyihalarimiz va ishlanmalar",
            status: {
                active: "Faol",
                research: "Tadqiqot",
                planning: "Rejalashtirish"
            },
            p1: {
                title: "Animatsiyalar va dizaynlar",
                desc: "Xar bir loyihalardagi animatsiyalar va dizaynlar"
            },
            p2: {
                title: "Wikipedia bot",
                desc: "Bu yuz foyiz ishlaydigan wikipedia ai chat"
            },
            p3: {
                title: "Funksiyalar",
                desc: "Bu har bir loyihalarimning battonlari"
            },
            p4: {
                title: "Generate AI",
                desc: "Sun'iy intellekt orqali rasmlar va videolar yaratish"
            },
            p5: {
                title: "Til tarjimon",
                desc: "Ko'p tilli real vaqt tarjima tizimi"
            },
            p6: {
                title: "Ai Chat",
                desc: "Savollarni analiz qilib ularga to'g'ri javob berish va rasmlarni tahlil qilish"
            }
        },
        dashboard: {
            title: "Boshqaruv Paneli",
            subtitle: "Tizim statistikasi va monitoring",
            performance: "Tizim ishlashi",
            models: "Aktiv modellar",
            processing: "Qayta ishlash",
            accuracy: "Aniqlik",
            uptime: "Ishlash vaqti",
            storage: "Xotira",
            recent: "So'nggi faoliyat",
            activity: {
                model: "Model yangilandi",
                backup: "Zaxira nusxasi yaratildi",
                training: "Trening tugallandi"
            }
        },
        contact: {
            title: "Bog'lanish",
            subtitle: "Biz bilan aloqaga chiqing",
            email: "Email",
            phone: "Telefon",
            address: "Manzil",
            hours: "Ish vaqti",
            schedule: "Du-Juma: 9:00 - 18:00",
            social: "Ijtimoiy tarmoqlar",
            form: {
                title: "Xabar yuborish",
                name: "Ismingiz",
                email: "Email",
                subject: "Mavzu",
                message: "Xabar",
                submit: "Yuborish"
            }
        },
        chat: {
            title: "AI Chat",
            subtitle: "Sun'iy intellekt bilan suhbatlashing",
            new: "Yangi suhbat",
            history: "Tarix",
            sample1: "Mashina o'rganishi haqida",
            sample2: "Neyron tarmoqlar",
            sample3: "Python dasturlash",
            welcome: "Salom! Men AI assistentman",
            welcomeDesc: "Men sizga AI, dasturlash va texnologiyalar bo'yicha yordam bera olaman",
            prompt1: "Neyron tarmoqlar qanday ishlaydi?",
            prompt2: "Python tilida kod yozishga yordam",
            prompt3: "Mashina o'rganishini o'rganish",
            placeholder: "Xabar yozing...",
            info: "AI LAB assistant • v2.0"
        }
    },
    
    // Русский
    ru: {
        nav: {
            home: "Главная",
            ai: "Искусственный интеллект",
            projects: "Проекты",
            dashboard: "Панель управления",
            aichat: "AI Chat",
            connect: "Связаться"
        },
        hero: {
            title: "AI LAB",
            subtitle: "Лаборатория исследования интеллектуальных систем"
        },
        stats: {
            projects: "Активные проекты",
            experiments: "Текущие эксперименты",
            researchers: "Исследователи"
        },
        features: {
            ai: { title: "ИИ и проекты" },
            visual: { title: "Визуальный интеллект" },
            systems: { title: "Системы данных" }
        },
        ai: {
            title: "Искусственный Интеллект",
            subtitle: "Современные технологии ИИ и исследования",
            neural: {
                title: "Нейронные сети",
                desc: "Глубокое обучение и анализ изображений и текста на основе нейросетей"
            },
            vision: {
                title: "Компьютерное зрение",
                desc: "Обнаружение объектов, сегментация и генерация изображений"
            },
            nlp: {
                title: "Естественный язык",
                desc: "Анализ текста, перевод и технологии генерации языка"
            },
            robotics: {
                title: "Робототехника",
                desc: "Искусственный интеллект для автономных систем и роботов"
            },
            ml: {
                title: "Машинное обучение",
                desc: "Прогнозные модели и алгоритмы анализа данных"
            },
            gen: {
                title: "Генеративный ИИ",
                desc: "Создание нового контента: текст, изображения, музыка и видео"
            }
        },
        projects: {
            title: "Проекты",
            subtitle: "Наши активные исследовательские проекты и разработки",
            status: {
                active: "Активный",
                research: "Исследование",
                planning: "Планирование"
            },
            p1: {
                title: "Анимации и дизайны",
                desc: "Анимации и дизайны в каждом проекте"
            },
            p2: {
                title: "Wikipedia бот",
                desc: "100% работающий wikipedia ai чат"
            },
            p3: {
                title: "Функции",
                desc: "Кнопки каждого моего проекта"
            },
            p4: {
                title: "Generate AI",
                desc: "Создание изображений и видео с помощью ИИ"
            },
            p5: {
                title: "Языковой переводчик",
                desc: "Многоязычная система перевода в реальном времени"
            },
            p6: {
                title: "Ai Chat",
                desc: "Анализ вопросов и ответы на них, анализ изображений"
            }
        },
        dashboard: {
            title: "Панель Управления",
            subtitle: "Статистика системы и мониторинг",
            performance: "Производительность системы",
            models: "Активные модели",
            processing: "Обработка",
            accuracy: "Точность",
            uptime: "Время работы",
            storage: "Память",
            recent: "Последняя активность",
            activity: {
                model: "Модель обновлена",
                backup: "Создана резервная копия",
                training: "Обучение завершено"
            }
        },
        contact: {
            title: "Связаться",
            subtitle: "Свяжитесь с нами",
            email: "Email",
            phone: "Телефон",
            address: "Адрес",
            hours: "Рабочие часы",
            schedule: "Пн-Пт: 9:00 - 18:00",
            social: "Социальные сети",
            form: {
                title: "Отправить сообщение",
                name: "Ваше имя",
                email: "Email",
                subject: "Тема",
                message: "Сообщение",
                submit: "Отправить"
            }
        },
        chat: {
            title: "AI Chat",
            subtitle: "Общайтесь с искусственным интеллектом",
            new: "Новый чат",
            history: "История",
            sample1: "О машинном обучении",
            sample2: "Нейронные сети",
            sample3: "Программирование на Python",
            welcome: "Привет! Я AI ассистент",
            welcomeDesc: "Я могу помочь вам с вопросами об ИИ, программировании и технологиях",
            prompt1: "Как работают нейронные сети?",
            prompt2: "Помощь в написании кода на Python",
            prompt3: "Изучение машинного обучения",
            placeholder: "Напишите сообщение...",
            info: "AI LAB ассистент • v2.0"
        }
    },
    
    // English
    en: {
        nav: {
            home: "Home",
            ai: "Artificial Intelligence",
            projects: "Projects",
            dashboard: "Dashboard",
            aichat: "AI Chat",
            connect: "Connect"
        },
        hero: {
            title: "AI LAB",
            subtitle: "Intelligent Systems Research Laboratory"
        },
        stats: {
            projects: "Active Projects",
            experiments: "Ongoing Experiments",
            researchers: "Researchers"
        },
        features: {
            ai: { title: "AI & Projects" },
            visual: { title: "Visual Intelligence" },
            systems: { title: "Data Systems" }
        },
        ai: {
            title: "Artificial Intelligence",
            subtitle: "Modern AI technologies and research",
            neural: {
                title: "Neural Networks",
                desc: "Deep learning and image/text analysis based on neural networks"
            },
            vision: {
                title: "Computer Vision",
                desc: "Object detection, segmentation and image generation"
            },
            nlp: {
                title: "Natural Language",
                desc: "Text analysis, translation and language generation technologies"
            },
            robotics: {
                title: "Robotics",
                desc: "Artificial intelligence for autonomous systems and robots"
            },
            ml: {
                title: "Machine Learning",
                desc: "Predictive models and data analysis algorithms"
            },
            gen: {
                title: "Generative AI",
                desc: "Creating new content: text, images, music and video"
            }
        },
        projects: {
            title: "Projects",
            subtitle: "Our active research projects and developments",
            status: {
                active: "Active",
                research: "Research",
                planning: "Planning"
            },
            p1: {
                title: "Animations and Designs",
                desc: "Animations and designs in each project"
            },
            p2: {
                title: "Wikipedia Bot",
                desc: "100% working wikipedia ai chat"
            },
            p3: {
                title: "Functions",
                desc: "Buttons of each of my projects"
            },
            p4: {
                title: "Generate AI",
                desc: "Creating images and videos using AI"
            },
            p5: {
                title: "Language Translator",
                desc: "Multilingual real-time translation system"
            },
            p6: {
                title: "Ai Chat",
                desc: "Analyzing questions and answering them, image analysis"
            }
        },
        dashboard: {
            title: "Dashboard",
            subtitle: "System statistics and monitoring",
            performance: "System Performance",
            models: "Active Models",
            processing: "Processing",
            accuracy: "Accuracy",
            uptime: "Uptime",
            storage: "Storage",
            recent: "Recent Activity",
            activity: {
                model: "Model updated",
                backup: "Backup created",
                training: "Training completed"
            }
        },
        contact: {
            title: "Connect",
            subtitle: "Get in touch with us",
            email: "Email",
            phone: "Phone",
            address: "Address",
            hours: "Working Hours",
            schedule: "Mon-Fri: 9:00 AM - 6:00 PM",
            social: "Social Networks",
            form: {
                title: "Send Message",
                name: "Your Name",
                email: "Email",
                subject: "Subject",
                message: "Message",
                submit: "Submit"
            }
        },
        chat: {
            title: "AI Chat",
            subtitle: "Chat with artificial intelligence",
            new: "New Chat",
            history: "History",
            sample1: "About machine learning",
            sample2: "Neural networks",
            sample3: "Python programming",
            welcome: "Hello! I'm an AI assistant",
            welcomeDesc: "I can help you with questions about AI, programming, and technology",
            prompt1: "How do neural networks work?",
            prompt2: "Help with Python coding",
            prompt3: "Learning machine learning",
            placeholder: "Type a message...",
            info: "AI LAB assistant • v2.0"
        }
    },
    
    // Китайский (中文)
    zh: {
        nav: {
            home: "主页",
            ai: "人工智能",
            projects: "项目",
            dashboard: "仪表板",
            aichat: "AI聊天",
            connect: "联系"
        },
        hero: {
            title: "AI LAB",
            subtitle: "智能系统研究实验室"
        },
        stats: {
            projects: "活跃项目",
            experiments: "进行中的实验",
            researchers: "研究人员"
        },
        features: {
            ai: { title: "人工智能与项目" },
            visual: { title: "视觉智能" },
            systems: { title: "数据系统" }
        },
        ai: {
            title: "人工智能",
            subtitle: "现代AI技术和研究",
            neural: {
                title: "神经网络",
                desc: "基于深度学习和神经网络的图像和文本分析"
            },
            vision: {
                title: "计算机视觉",
                desc: "物体检测、分割和图像生成"
            },
            nlp: {
                title: "自然语言",
                desc: "文本分析、翻译和语言生成技术"
            },
            robotics: {
                title: "机器人技术",
                desc: "用于自主系统和机器人的人工智能"
            },
            ml: {
                title: "机器学习",
                desc: "预测模型和数据分析算法"
            },
            gen: {
                title: "生成式AI",
                desc: "创建新内容：文本、图像、音乐和视频"
            }
        },
        projects: {
            title: "项目",
            subtitle: "我们活跃的研究项目和开发",
            status: {
                active: "活跃",
                research: "研究",
                planning: "规划中"
            },
            p1: {
                title: "动画和设计",
                desc: "每个项目中的动画和设计"
            },
            p2: {
                title: "维基百科机器人",
                desc: "100%工作的维基百科AI聊天"
            },
            p3: {
                title: "功能",
                desc: "每个项目的按钮"
            },
            p4: {
                title: "生成式AI",
                desc: "使用AI创建图像和视频"
            },
            p5: {
                title: "语言翻译器",
                desc: "多语言实时翻译系统"
            },
            p6: {
                title: "AI聊天",
                desc: "分析问题并回答，图像分析"
            }
        },
        dashboard: {
            title: "仪表板",
            subtitle: "系统统计和监控",
            performance: "系统性能",
            models: "活跃模型",
            processing: "处理中",
            accuracy: "准确率",
            uptime: "运行时间",
            storage: "存储",
            recent: "最近活动",
            activity: {
                model: "模型已更新",
                backup: "已创建备份",
                training: "训练完成"
            }
        },
        contact: {
            title: "联系",
            subtitle: "与我们取得联系",
            email: "电子邮件",
            phone: "电话",
            address: "地址",
            hours: "工作时间",
            schedule: "周一至周五: 9:00 - 18:00",
            social: "社交媒体",
            form: {
                title: "发送消息",
                name: "您的姓名",
                email: "电子邮件",
                subject: "主题",
                message: "消息",
                submit: "提交"
            }
        },
        chat: {
            title: "AI聊天",
            subtitle: "与人工智能聊天",
            new: "新聊天",
            history: "历史",
            sample1: "关于机器学习",
            sample2: "神经网络",
            sample3: "Python编程",
            welcome: "你好！我是AI助手",
            welcomeDesc: "我可以帮助您解答有关AI、编程和技术的问题",
            prompt1: "神经网络如何工作？",
            prompt2: "帮助编写Python代码",
            prompt3: "学习机器学习",
            placeholder: "输入消息...",
            info: "AI LAB助手 • v2.0"
        }
    },
    
    // Арабский (العربية)
    ar: {
        nav: {
            home: "الرئيسية",
            ai: "الذكاء الاصطناعي",
            projects: "المشاريع",
            dashboard: "لوحة التحكم",
            aichat: "محادثة AI",
            connect: "اتصل"
        },
        hero: {
            title: "AI LAB",
            subtitle: "مختبر أبحاث الأنظمة الذكية"
        },
        stats: {
            projects: "المشاريع النشطة",
            experiments: "التجارب الجارية",
            researchers: "الباحثون"
        },
        features: {
            ai: { title: "الذكاء الاصطناعي والمشاريع" },
            visual: { title: "الذكاء البصري" },
            systems: { title: "أنظمة البيانات" }
        },
        ai: {
            title: "الذكاء الاصطناعي",
            subtitle: "تقنيات وأبحاث الذكاء الاصطناعي الحديثة",
            neural: {
                title: "الشبكات العصبية",
                desc: "التعلم العميق وتحليل الصور والنصوص بناءً على الشبكات العصبية"
            },
            vision: {
                title: "الرؤية الحاسوبية",
                desc: "كشف الكائنات وتجزئتها وتوليد الصور"
            },
            nlp: {
                title: "اللغة الطبيعية",
                desc: "تحليل النصوص والترجمة وتقنيات توليد اللغة"
            },
            robotics: {
                title: "الروبوتات",
                desc: "الذكاء الاصطناعي للأنظمة المستقلة والروبوتات"
            },
            ml: {
                title: "التعلم الآلي",
                desc: "نماذج التنبؤ وخوارزميات تحليل البيانات"
            },
            gen: {
                title: "الذكاء الاصطناعي التوليدي",
                desc: "إنشاء محتوى جديد: نصوص، صور، موسيقى وفيديو"
            }
        },
        projects: {
            title: "المشاريع",
            subtitle: "مشاريعنا البحثية النشطة والتطويرات",
            status: {
                active: "نشط",
                research: "بحث",
                planning: "تخطيط"
            },
            p1: {
                title: "الرسوم المتحركة والتصاميم",
                desc: "الرسوم المتحركة والتصاميم في كل مشروع"
            },
            p2: {
                title: "بوت ويكيبيديا",
                desc: "محادثة ويكيبيديا AI تعمل 100%"
            },
            p3: {
                title: "الوظائف",
                desc: "أزرار كل مشروع من مشاريعي"
            },
            p4: {
                title: "توليد AI",
                desc: "إنشاء الصور ومقاطع الفيديو باستخدام الذكاء الاصطناعي"
            },
            p5: {
                title: "مترجم اللغة",
                desc: "نظام ترجمة فوري متعدد اللغات"
            },
            p6: {
                title: "محادثة AI",
                desc: "تحليل الأسئلة والإجابة عليها، تحليل الصور"
            }
        },
        dashboard: {
            title: "لوحة التحكم",
            subtitle: "إحصائيات النظام والمراقبة",
            performance: "أداء النظام",
            models: "النماذج النشطة",
            processing: "المعالجة",
            accuracy: "الدقة",
            uptime: "وقت التشغيل",
            storage: "التخزين",
            recent: "النشاط الأخير",
            activity: {
                model: "تم تحديث النموذج",
                backup: "تم إنشاء نسخة احتياطية",
                training: "اكتمل التدريب"
            }
        },
        contact: {
            title: "اتصل",
            subtitle: "تواصل معنا",
            email: "البريد الإلكتروني",
            phone: "الهاتف",
            address: "العنوان",
            hours: "ساعات العمل",
            schedule: "الإثنين-الجمعة: 9:00 - 18:00",
            social: "وسائل التواصل الاجتماعي",
            form: {
                title: "إرسال رسالة",
                name: "اسمك",
                email: "البريد الإلكتروني",
                subject: "الموضوع",
                message: "الرسالة",
                submit: "إرسال"
            }
        },
        chat: {
            title: "محادثة AI",
            subtitle: "تحدث مع الذكاء الاصطناعي",
            new: "محادثة جديدة",
            history: "التاريخ",
            sample1: "حول التعلم الآلي",
            sample2: "الشبكات العصبية",
            sample3: "برمجة بايثون",
            welcome: "مرحباً! أنا مساعد AI",
            welcomeDesc: "يمكنني مساعدتك في الأسئلة حول الذكاء الاصطناعي والبرمجة والتكنولوجيا",
            prompt1: "كيف تعمل الشبكات العصبية؟",
            prompt2: "المساعدة في كتابة كود بايثون",
            prompt3: "تعلم التعلم الآلي",
            placeholder: "اكتب رسالة...",
            info: "مساعد AI LAB • v2.0"
        }
    },
    
    // Немецкий (Deutsch)
    de: {
        nav: {
            home: "Startseite",
            ai: "Künstliche Intelligenz",
            projects: "Projekte",
            dashboard: "Dashboard",
            aichat: "AI Chat",
            connect: "Kontakt"
        },
        hero: {
            title: "AI LAB",
            subtitle: "Forschungslabor für intelligente Systeme"
        },
        stats: {
            projects: "Aktive Projekte",
            experiments: "Laufende Experimente",
            researchers: "Forscher"
        },
        features: {
            ai: { title: "KI & Projekte" },
            visual: { title: "Visuelle Intelligenz" },
            systems: { title: "Daten Systeme" }
        },
        ai: {
            title: "Künstliche Intelligenz",
            subtitle: "Moderne KI-Technologien und Forschung",
            neural: {
                title: "Neuronale Netze",
                desc: "Deep Learning und Bild-/Textanalyse basierend auf neuronalen Netzen"
            },
            vision: {
                title: "Computer Vision",
                desc: "Objekterkennung, Segmentierung und Bildgenerierung"
            },
            nlp: {
                title: "Natürliche Sprache",
                desc: "Textanalyse, Übersetzung und Sprachgenerierungstechnologien"
            },
            robotics: {
                title: "Robotik",
                desc: "Künstliche Intelligenz für autonome Systeme und Roboter"
            },
            ml: {
                title: "Maschinelles Lernen",
                desc: "Vorhersagemodelle und Datenanalysealgorithmen"
            },
            gen: {
                title: "Generative KI",
                desc: "Erstellung neuer Inhalte: Text, Bilder, Musik und Video"
            }
        },
        projects: {
            title: "Projekte",
            subtitle: "Unsere aktiven Forschungsprojekte und Entwicklungen",
            status: {
                active: "Aktiv",
                research: "Forschung",
                planning: "Planung"
            },
            p1: {
                title: "Animationen und Designs",
                desc: "Animationen und Designs in jedem Projekt"
            },
            p2: {
                title: "Wikipedia Bot",
                desc: "100% funktionierender Wikipedia AI Chat"
            },
            p3: {
                title: "Funktionen",
                desc: "Schaltflächen jedes meiner Projekte"
            },
            p4: {
                title: "Generate AI",
                desc: "Erstellung von Bildern und Videos mit KI"
            },
            p5: {
                title: "Sprachübersetzer",
                desc: "Mehrsprachiges Echtzeit-Übersetzungssystem"
            },
            p6: {
                title: "AI Chat",
                desc: "Analyse von Fragen und Antworten, Bildanalyse"
            }
        },
        dashboard: {
            title: "Dashboard",
            subtitle: "Systemstatistiken und Überwachung",
            performance: "Systemleistung",
            models: "Aktive Modelle",
            processing: "Verarbeitung",
            accuracy: "Genauigkeit",
            uptime: "Betriebszeit",
            storage: "Speicher",
            recent: "Letzte Aktivität",
            activity: {
                model: "Modell aktualisiert",
                backup: "Sicherung erstellt",
                training: "Training abgeschlossen"
            }
        },
        contact: {
            title: "Kontakt",
            subtitle: "Nehmen Sie Kontakt mit uns auf",
            email: "E-Mail",
            phone: "Telefon",
            address: "Adresse",
            hours: "Arbeitszeiten",
            schedule: "Mo-Fr: 9:00 - 18:00",
            social: "Soziale Netzwerke",
            form: {
                title: "Nachricht senden",
                name: "Ihr Name",
                email: "E-Mail",
                subject: "Betreff",
                message: "Nachricht",
                submit: "Senden"
            }
        },
        chat: {
            title: "AI Chat",
            subtitle: "Chatten Sie mit künstlicher Intelligenz",
            new: "Neuer Chat",
            history: "Verlauf",
            sample1: "Über maschinelles Lernen",
            sample2: "Neuronale Netze",
            sample3: "Python-Programmierung",
            welcome: "Hallo! Ich bin ein KI-Assistent",
            welcomeDesc: "Ich kann Ihnen bei Fragen zu KI, Programmierung und Technologie helfen",
            prompt1: "Wie funktionieren neuronale Netze?",
            prompt2: "Hilfe beim Python-Coding",
            prompt3: "Maschinelles Lernen lernen",
            placeholder: "Nachricht eingeben...",
            info: "AI LAB Assistent • v2.0"
        }
    },
    
    // Итальянский (Italiano)
    it: {
        nav: {
            home: "Home",
            ai: "Intelligenza Artificiale",
            projects: "Progetti",
            dashboard: "Dashboard",
            aichat: "AI Chat",
            connect: "Contatta"
        },
        hero: {
            title: "AI LAB",
            subtitle: "Laboratorio di ricerca sui sistemi intelligenti"
        },
        stats: {
            projects: "Progetti attivi",
            experiments: "Esperimenti in corso",
            researchers: "Ricercatori"
        },
        features: {
            ai: { title: "IA e progetti" },
            visual: { title: "Intelligenza visiva" },
            systems: { title: "Sistemi di dati" }
        },
        ai: {
            title: "Intelligenza Artificiale",
            subtitle: "Tecnologie e ricerca IA moderne",
            neural: {
                title: "Reti neurali",
                desc: "Deep learning e analisi di immagini/testi basata su reti neurali"
            },
            vision: {
                title: "Visione artificiale",
                desc: "Rilevamento oggetti, segmentazione e generazione di immagini"
            },
            nlp: {
                title: "Linguaggio naturale",
                desc: "Analisi del testo, traduzione e tecnologie di generazione linguistica"
            },
            robotics: {
                title: "Robotica",
                desc: "Intelligenza artificiale per sistemi autonomi e robot"
            },
            ml: {
                title: "Apprendimento automatico",
                desc: "Modelli predittivi e algoritmi di analisi dati"
            },
            gen: {
                title: "IA generativa",
                desc: "Creazione di nuovi contenuti: testo, immagini, musica e video"
            }
        },
        projects: {
            title: "Progetti",
            subtitle: "I nostri progetti di ricerca attivi e sviluppi",
            status: {
                active: "Attivo",
                research: "Ricerca",
                planning: "Pianificazione"
            },
            p1: {
                title: "Animazioni e design",
                desc: "Animazioni e design in ogni progetto"
            },
            p2: {
                title: "Bot Wikipedia",
                desc: "Chat AI Wikipedia funzionante al 100%"
            },
            p3: {
                title: "Funzioni",
                desc: "Pulsanti di ogni mio progetto"
            },
            p4: {
                title: "Generate AI",
                desc: "Creazione di immagini e video tramite IA"
            },
            p5: {
                title: "Traduttore linguistico",
                desc: "Sistema di traduzione multilingue in tempo reale"
            },
            p6: {
                title: "AI Chat",
                desc: "Analisi delle domande e risposte, analisi delle immagini"
            }
        },
        dashboard: {
            title: "Dashboard",
            subtitle: "Statistiche di sistema e monitoraggio",
            performance: "Prestazioni di sistema",
            models: "Modelli attivi",
            processing: "Elaborazione",
            accuracy: "Precisione",
            uptime: "Tempo di attività",
            storage: "Memoria",
            recent: "Attività recente",
            activity: {
                model: "Modello aggiornato",
                backup: "Backup creato",
                training: "Addestramento completato"
            }
        },
        contact: {
            title: "Contatta",
            subtitle: "Mettiti in contatto con noi",
            email: "Email",
            phone: "Telefono",
            address: "Indirizzo",
            hours: "Orario di lavoro",
            schedule: "Lun-Ven: 9:00 - 18:00",
            social: "Social network",
            form: {
                title: "Invia messaggio",
                name: "Il tuo nome",
                email: "Email",
                subject: "Oggetto",
                message: "Messaggio",
                submit: "Invia"
            }
        },
        chat: {
            title: "AI Chat",
            subtitle: "Chatta con l'intelligenza artificiale",
            new: "Nuova chat",
            history: "Cronologia",
            sample1: "Informazioni sull'apprendimento automatico",
            sample2: "Reti neurali",
            sample3: "Programmazione Python",
            welcome: "Ciao! Sono un assistente AI",
            welcomeDesc: "Posso aiutarti con domande su IA, programmazione e tecnologia",
            prompt1: "Come funzionano le reti neurali?",
            prompt2: "Aiuto con la codifica Python",
            prompt3: "Imparare l'apprendimento automatico",
            placeholder: "Scrivi un messaggio...",
            info: "Assistente AI LAB • v2.0"
        }
    },
    
    // Турецкий (Türkçe)
    tr: {
        nav: {
            home: "Ana Sayfa",
            ai: "Yapay Zeka",
            projects: "Projeler",
            dashboard: "Kontrol Paneli",
            aichat: "AI Sohbet",
            connect: "İletişim"
        },
        hero: {
            title: "AI LAB",
            subtitle: "Akıllı Sistemler Araştırma Laboratuvarı"
        },
        stats: {
            projects: "Aktif Projeler",
            experiments: "Devam Eden Deneyler",
            researchers: "Araştırmacılar"
        },
        features: {
            ai: { title: "YZ ve Projeler" },
            visual: { title: "Görsel Zeka" },
            systems: { title: "Veri Sistemleri" }
        },
        ai: {
            title: "Yapay Zeka",
            subtitle: "Modern YZ teknolojileri ve araştırmalar",
            neural: {
                title: "Sinir Ağları",
                desc: "Derin öğrenme ve sinir ağlarına dayalı görüntü/metin analizi"
            },
            vision: {
                title: "Bilgisayar Görüşü",
                desc: "Nesne tespiti, segmentasyon ve görüntü oluşturma"
            },
            nlp: {
                title: "Doğal Dil",
                desc: "Metin analizi, çeviri ve dil oluşturma teknolojileri"
            },
            robotics: {
                title: "Robotik",
                desc: "Otonom sistemler ve robotlar için yapay zeka"
            },
            ml: {
                title: "Makine Öğrenmesi",
                desc: "Tahmin modelleri ve veri analizi algoritmaları"
            },
            gen: {
                title: "Üretken YZ",
                desc: "Yeni içerik oluşturma: metin, görüntü, müzik ve video"
            }
        },
        projects: {
            title: "Projeler",
            subtitle: "Aktif araştırma projelerimiz ve geliştirmelerimiz",
            status: {
                active: "Aktif",
                research: "Araştırma",
                planning: "Planlama"
            },
            p1: {
                title: "Animasyonlar ve Tasarımlar",
                desc: "Her projedeki animasyonlar ve tasarımlar"
            },
            p2: {
                title: "Wikipedia bot",
                desc: "%100 çalışan wikipedia ai sohbet"
            },
            p3: {
                title: "Fonksiyonlar",
                desc: "Her projemin butonları"
            },
            p4: {
                title: "Generate AI",
                desc: "YZ ile görüntü ve video oluşturma"
            },
            p5: {
                title: "Dil Çevirmeni",
                desc: "Çok dilli gerçek zamanlı çeviri sistemi"
            },
            p6: {
                title: "AI Sohbet",
                desc: "Soruları analiz edip cevaplama, görüntü analizi"
            }
        },
        dashboard: {
            title: "Kontrol Paneli",
            subtitle: "Sistem istatistikleri ve izleme",
            performance: "Sistem Performansı",
            models: "Aktif Modeller",
            processing: "İşleme",
            accuracy: "Doğruluk",
            uptime: "Çalışma Süresi",
            storage: "Depolama",
            recent: "Son Aktivite",
            activity: {
                model: "Model güncellendi",
                backup: "Yedek oluşturuldu",
                training: "Eğitim tamamlandı"
            }
        },
        contact: {
            title: "İletişim",
            subtitle: "Bizimle iletişime geçin",
            email: "E-posta",
            phone: "Telefon",
            address: "Adres",
            hours: "Çalışma Saatleri",
            schedule: "Pzt-Cuma: 9:00 - 18:00",
            social: "Sosyal Medya",
            form: {
                title: "Mesaj Gönder",
                name: "Adınız",
                email: "E-posta",
                subject: "Konu",
                message: "Mesaj",
                submit: "Gönder"
            }
        },
        chat: {
            title: "AI Sohbet",
            subtitle: "Yapay zeka ile sohbet edin",
            new: "Yeni Sohbet",
            history: "Geçmiş",
            sample1: "Makine öğrenmesi hakkında",
            sample2: "Sinir ağları",
            sample3: "Python programlama",
            welcome: "Merhaba! Ben bir AI asistanım",
            welcomeDesc: "YZ, programlama ve teknoloji hakkındaki sorularınızda size yardımcı olabilirim",
            prompt1: "Sinir ağları nasıl çalışır?",
            prompt2: "Python kodlamada yardım",
            prompt3: "Makine öğrenmesi öğrenme",
            placeholder: "Mesaj yazın...",
            info: "AI LAB asistan • v2.0"
        }
    },
    
    // Испанский (Español)
    es: {
        nav: {
            home: "Inicio",
            ai: "Inteligencia Artificial",
            projects: "Proyectos",
            dashboard: "Panel",
            aichat: "AI Chat",
            connect: "Contacto"
        },
        hero: {
            title: "AI LAB",
            subtitle: "Laboratorio de investigación de sistemas inteligentes"
        },
        stats: {
            projects: "Proyectos activos",
            experiments: "Experimentos en curso",
            researchers: "Investigadores"
        },
        features: {
            ai: { title: "IA y proyectos" },
            visual: { title: "Inteligencia visual" },
            systems: { title: "Sistemas de datos" }
        },
        ai: {
            title: "Inteligencia Artificial",
            subtitle: "Tecnologías modernas de IA e investigación",
            neural: {
                title: "Redes neuronales",
                desc: "Deep learning y análisis de imágenes/texto basado en redes neuronales"
            },
            vision: {
                title: "Visión por computadora",
                desc: "Detección de objetos, segmentación y generación de imágenes"
            },
            nlp: {
                title: "Lenguaje natural",
                desc: "Análisis de texto, traducción y tecnologías de generación de lenguaje"
            },
            robotics: {
                title: "Robótica",
                desc: "Inteligencia artificial para sistemas autónomos y robots"
            },
            ml: {
                title: "Aprendizaje automático",
                desc: "Modelos predictivos y algoritmos de análisis de datos"
            },
            gen: {
                title: "IA generativa",
                desc: "Creación de nuevo contenido: texto, imágenes, música y video"
            }
        },
        projects: {
            title: "Proyectos",
            subtitle: "Nuestros proyectos de investigación activos y desarrollos",
            status: {
                active: "Activo",
                research: "Investigación",
                planning: "Planificación"
            },
            p1: {
                title: "Animaciones y diseños",
                desc: "Animaciones y diseños en cada proyecto"
            },
            p2: {
                title: "Bot de Wikipedia",
                desc: "Chat AI de Wikipedia 100% funcional"
            },
            p3: {
                title: "Funciones",
                desc: "Botones de cada uno de mis proyectos"
            },
            p4: {
                title: "Generate AI",
                desc: "Creación de imágenes y videos mediante IA"
            },
            p5: {
                title: "Traductor de idiomas",
                desc: "Sistema de traducción multilingüe en tiempo real"
            },
            p6: {
                title: "AI Chat",
                desc: "Análisis de preguntas y respuestas, análisis de imágenes"
            }
        },
        dashboard: {
            title: "Panel",
            subtitle: "Estadísticas del sistema y monitoreo",
            performance: "Rendimiento del sistema",
            models: "Modelos activos",
            processing: "Procesamiento",
            accuracy: "Precisión",
            uptime: "Tiempo de actividad",
            storage: "Almacenamiento",
            recent: "Actividad reciente",
            activity: {
                model: "Modelo actualizado",
                backup: "Copia de seguridad creada",
                training: "Entrenamiento completado"
            }
        },
        contact: {
            title: "Contacto",
            subtitle: "Ponte en contacto con nosotros",
            email: "Correo electrónico",
            phone: "Teléfono",
            address: "Dirección",
            hours: "Horario laboral",
            schedule: "Lun-Vie: 9:00 - 18:00",
            social: "Redes sociales",
            form: {
                title: "Enviar mensaje",
                name: "Tu nombre",
                email: "Correo electrónico",
                subject: "Asunto",
                message: "Mensaje",
                submit: "Enviar"
            }
        },
        chat: {
            title: "AI Chat",
            subtitle: "Chatea con inteligencia artificial",
            new: "Nuevo chat",
            history: "Historial",
            sample1: "Sobre aprendizaje automático",
            sample2: "Redes neuronales",
            sample3: "Programación en Python",
            welcome: "¡Hola! Soy un asistente de IA",
            welcomeDesc: "Puedo ayudarte con preguntas sobre IA, programación y tecnología",
            prompt1: "¿Cómo funcionan las redes neuronales?",
            prompt2: "Ayuda con código Python",
            prompt3: "Aprender aprendizaje automático",
            placeholder: "Escribe un mensaje...",
            info: "Asistente AI LAB • v2.0"
        }
    }
};

// Get nested translation value
function getTranslation(lang, key) {
    const keys = key.split('.');
    let value = translations[lang];
    
    for (const k of keys) {
        if (value && value[k]) {
            value = value[k];
        } else {
            return key;
        }
    }
    
    return value;
}

// Apply translations to page
function applyTranslations(lang) {
    document.querySelectorAll('[data-translate]').forEach(element => {
        const key = element.getAttribute('data-translate');
        const translation = getTranslation(lang, key);
        element.textContent = translation;
    });
}

// Initialize language
function initLanguage() {
    const savedLang = localStorage.getItem('selectedLanguage') || 'uz';
    applyTranslations(savedLang);
    updateLanguageDisplay(savedLang);
}

// Update language display
function updateLanguageDisplay(lang) {
    const langMap = {
        uz: 'UZ',
        ru: 'RU',
        en: 'EN',
        zh: '中文',
        ar: 'العربية',
        de: 'DE',
        it: 'IT',
        tr: 'TR',
        es: 'ES'
    };
    const currentLangEl = document.getElementById('currentLang');
    if (currentLangEl) {
        currentLangEl.textContent = langMap[lang] || 'UZ';
    }
}