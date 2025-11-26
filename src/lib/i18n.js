import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
    resources: {
        en: {
            translation: {
                portfolio: "Portfolio : Yeicot Sarmiento",
                contact: "Contact me",
                presentation: "Developer focused on creating innovative digital experiences, combining creativity, design and technology to build modern and functional solutions.",
                firstcase: "Web Frontend",
                secondcase: "Mobile Fullstack",
                titlemorphtabs: {
                    t1: "Projects",
                    t2: "Games",
                    t3: "Innovations",
                    t4: "Ideas",
                    t5: "Experiments",
                },
                tabstitles: {
                    projects: "Webs",
                    games: "Games"
                }
            }
        },
        es: {
            translation: {
                portfolio: "Portafolio : Yeicot Sarmiento",
                contact: "Contáctame",
                presentation: "Desarrollador enfocado en crear experiencias digitales innovadoras, combinando creatividad, diseño y tecnología para construir soluciones modernas y funcionales.",
                firstcase: "Frontend Web",
                secondcase: "Fullstack Móvil",
                titlemorphtabs: {
                    t1: "Proyectos",
                    t2: "Juegos",
                    t3: "Innovaciones",
                    t4: "Ideas",
                    t5: "Experimentos",
                },
                tabstitles: {
                    projects: "Páginas Web",
                    games: "Juegos"
                }
            }
        }
    },
    lng: localStorage.getItem("lang") || "en", // idioma por defecto
    fallbackLng: "es",
    interpolation: { escapeValue: false }
});

export default i18n;