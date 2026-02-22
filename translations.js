// Translations database
const translations = {
    uz: {
        nav: {
            home: "Bosh sahifa",
            ai: "Sun'iy intellekt",
            projects: "Loyihalar",
            dashboard: "Boshqaruv paneli",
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
            ai: {
                title: "AI va loyihalar"
            },
            visual: {
                title: "Vizual intellekt"
            },
            systems: {
                title: "Ma'lumotlar tizimlari"
            }
        }
    },
    ru: {
        nav: {
            home: "Главная",
            ai: "Искусственный интеллект",
            projects: "Проекты",
            dashboard: "Панель управления",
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
            ai: {
                title: "ИИ и проекты"
            },
            visual: {
                title: "Визуальный интеллект"
            },
            systems: {
                title: "Системы данных"
            }
        }
    },
    en: {
        nav: {
            home: "Home",
            ai: "Artificial Intelligence",
            projects: "Projects",
            dashboard: "Dashboard",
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
            ai: {
                title: "AI & Projects"
            },
            visual: {
                title: "Visual Intelligence"
            },
            systems: {
                title: "Data Systems"
            }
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
            return key; // Return key if translation not found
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
        en: 'EN'
    };
    const currentLangEl = document.getElementById('currentLang');
    if (currentLangEl) {
        currentLangEl.textContent = langMap[lang] || 'UZ';
    }
}

// Export functions for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { translations, getTranslation, applyTranslations, initLanguage };
}
