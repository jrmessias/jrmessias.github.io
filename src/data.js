// Bilingual CV data
const diaDoAno = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 1)) / 86400000) + 1;
const qtdSextas = [...Array(365 + (new Date().getFullYear()%4===0 && (new Date().getFullYear()%100!==0 || new Date().getFullYear()%400===0)))].filter((_,i)=>new Date(new Date().getFullYear(),0,i+1).getDay()===5).length;

export const CV_DATA = {
    identity: {
        name: "Israel Messias Júnior",
        initials: "IM",
        role: {pt: "Tech Manager", en: "Tech Manager"},
        company: "iopoint tecnologia",
        location: {pt: "São Miguel do Oeste, SC — Brasil", en: "São Miguel do Oeste, SC — Brazil"},
        tagline: {
            pt: "Desenvolvedor Full Stack / Tech Manager",
            en: "Full Stack Developer / Tech Manager",
        },
    },
    about: {
        pt: "Sou desenvolvedor de sistemas e professor de programação e tecnologias. Atuo como Analista de Sistemas na iopoint Tecnologia, desenvolvendo soluções SaaS com PHP, Laravel e Angular, além de aplicativos móveis com Flutter. Lecionei no SENAC em São Miguel do Oeste, Santa Catarina. Sou graduado em Sistemas de Informação e possuo diversas pós-graduações nas áreas de desenvolvimento, UX/UI, gestão e inovação. Participo ativamente de eventos como Techstars Startup Weekends, hackathons e encontros de inovação.",
        en: "I'm a systems developer and technology instructor. I work as a Systems Analyst at iopoint Tecnologia, building SaaS solutions with PHP, Laravel and Angular, as well as mobile applications with Flutter. I taught at SENAC in São Miguel do Oeste, Santa Catarina. I hold a degree in Information Systems and several postgraduate specializations across development, UX/UI, management and innovation. I'm an active participant in events like Techstars Startup Weekends, hackathons and innovation meetups.",
    },
    stats: [
        // {value: 2500+diaDoAno+"+", label: {pt: "anos de experiência", en: "years of experience"}},
        // {value: "8", label: {pt: "pós-graduações", en: "postgraduate degrees"}},
        // {value: "20+", label: {pt: "projetos entregues", en: "projects delivered"}},
        {value: 2500+diaDoAno+"+", label: {pt: "cuias de chimarrão", en: "chimarrão gourds"}},
        {value: 10000+diaDoAno+"+", label: {pt: "xícaras de café", en: "coffe cups"}},
        {value: (qtdSextas * 6) + diaDoAno+"+", label: {pt: "latas de energético", en: "energy drink"}},
        // {value: "30+", label: {pt: "projetos entregues", en: "projects delivered"}},
    ],
    skills: [
        {group: {pt: "Back-end", en: "Back-end"}, items: ["PHP", "Laravel", "SQL", "MySQL", "API's"]},
        {
            group: {pt: "Front-end", en: "Front-end"},
            items: ["JavaScript", "TypeScript", "Angular", "Vue", "React", "CSS", "Tailwind", "Bootstrap", "WordPress"]
        },
        {group: {pt: "Mobile", en: "Mobile"}, items: ["Flutter"]},
        {group: {pt: "Ferramentas", en: "Tools"}, items: ["Git", "Vite", "Figma"]},
    ],
    experience: [
        {
            company: "iopoint Tecnologia",
            place: "São Miguel do Oeste — SC",
            period: {pt: "2020 — Atual", en: "2020 — Present"},
            title: {pt: "Tech Manager", en: "Tech Manager"},
            description: {
                pt: "Desenvolvimento de sistema SaaS, back-end, front-end, API e aplicativo para Android e iOS. Manutenção em código legado. Integração com sistemas de terceiros via API e arquivos. Organização do setor de TI. Análise de dados. Análise de requisitos. Atendimento ao cliente. Lideraça de equipe. Processos internos. Padronização de documentação e processos internos. Melhoria contínua nos sistemas. Desenvovimento de sistemas internos. Responsável Técnico.",
                en: "Development of SaaS system, back-end, front-end, API, and Android and iOS applications. Legacy code maintenance. Integration with third-party systems via API and files. IT department organization. Data analysis. Requirements analysis. Customer service. Team leadership. Internal processes. Standardization of documentation and internal processes. Continuous improvement of systems. Development of internal systems. Technical Lead."
            },
            tags: ["PHP", "JS", "TS", "CSS", "HTML", "Dart", "Laravel", "Angular", "Flutter"]
        },
        {
            company: "SENAC",
            place: "São Miguel do Oeste — SC",
            period: {pt: "2023 — 2026", en: "2023 — 2026"},
            title: {pt: "Professor", en: "Instructor"},
            description: {
                pt: "Banco de Dados, elaboração e publicação de projetos web, desenvolvimento back-end e Google Workspace.",
                en: "Databases, web project design and deployment, back-end development and Google Workspace."
            },
            tags: ["SQL", "Web", "Teaching"]
        },
        {
            company: "Agência PDOIS / Disk Fácil",
            place: "São Miguel do Oeste — SC",
            period: {pt: "2018 — 2020", en: "2018 — 2020"},
            title: {pt: "Programador de Sistemas", en: "Systems Programmer"},
            description: {
                pt: "Desenvolvimento e análise de dados para sites corporativos. Front e back-end, otimização SEO, atendimento e suporte técnico.",
                en: "Development and data analysis for corporate websites. Front- and back-end, SEO, client support and technical assistance."
            },
            tags: ["Front-end", "Back-end", "SEO"]
        },
        {
            company: "Hospital Regional Terezinha Gaio Basso / Instituto Santé",
            place: "São Miguel do Oeste — SC",
            period: {pt: "2017", en: "2017"},
            title: {pt: "Analista de TI", en: "TI Analyst"},
            description: {
                pt: "Suporte técnico a hardware e software. Organização e padronização de atividades internas. Análises de melhorias para infra-estrutura. Análise, organização e encaminhamentos de melhorias aos sistemas de gestão. Otimização e redução de gastos do setor.",
                en: "Technical support for hardware and software. Organization and standardization of internal activities. Analysis of infrastructure improvements. Analysis, organization, and implementation of improvements to management systems. Optimization and reduction of departmental expenses."
            },
            tags: [{pt: "Suporte técnico", en: "Technical support"}, {pt: "Liderança", en: "Leadership"}]
        },
        {
            company: "DB'links Sistemas",
            place: "São Miguel do Oeste — SC",
            period: {pt: "2011 — 2017", en: "2011 — 2017"},
            title: {pt: "Full-Stack Developer", en: "Full-Stack Developer"},
            description: {
                pt: "Análise de requisitos. Desenvolvimento de sites/sistemas personalizados e internos. Desenvolvimento de aplicativo para Android e iOS utilizando linguagens web. Padronização de documentações e processos internos. Implantação e padronização de sistema de administração para sites/sistemas. Treinamentos internos. Desenvolvimento de comércio eletrônico para supermercados integrado com ERP. Desenvolvimento de template e personalização de Wordpress. Análise de dados. Atendimento ao cliente. Liderança de equipe.",
                en: "Requirements analysis. Development of custom and internal websites/systems. Development of Android and iOS applications using web languages. Standardization of internal documentation and processes. Implementation and standardization of administration systems for websites/systems. Internal training. Development of e-commerce for supermarkets integrated with ERP. WordPress template development and customization. Data analysis. Customer service. Team leadership."
            },
            tags: ["Full-stack", "WordPress", "E-commerce", {pt: "Liderança", en: "Leadership"}]
        },
        {
            company: "SENAC",
            place: "São Miguel do Oeste — SC",
            period: {pt: "2016 — 2017", en: "2016 — 2017"},
            title: {pt: "Professor", en: "Instructor"},
            description: {
                pt: "Orientações em aulas no segmento de desenvolvimento web e tecnologias. Orientações de trabalho de conclusão de curso. Ensino de HTML, CSS, JS, PHP, Animação web, CMS e POO.",
                en: "Guidance in classes in the web development and technology segment. Guidance for final course projects. Teaching HTML, CSS, JS, PHP, web animation, CMS, and OOP."
            },
            tags: ["SQL", "Web", "Teaching", "HTML", "CSS", "JS"]
        },
        {
            company: "SENAI",
            place: "São Miguel do Oeste — SC",
            period: {pt: "2015", en: "2015"},
            title: {pt: "Professor", en: "Instructor"},
            description: {
                pt: "Orientações em aulas no segmento de desenvolvimento web e tecnologias. Orientações de trabalho de conclusão de curso. Ensino de HTML, CSS, JS, PHP, POO e frameworks web.",
                en: "Guidance in classes in the web development and technology segment. Guidance for final course projects. Teaching HTML, CSS, JS, PHP, OOP, and web frameworks."
            },
            tags: ["HTML", "CSS", "Teaching", "PHP", "CSS", "JS"]
        },
    ],
    education: [
        {
            title: {pt: "Desenvolvimento Full-Stack", en: "Full-Stack Development"},
            degree: {pt: "Pós-Graduação Lato Sensu", en: "Postgraduate (Lato Sensu)"},
            inst: "IF Sudeste MG",
            year: "2025 —"
        },
        {
            title: {pt: "Gestão, Estratégia e Inovação", en: "Management, Strategy & Innovation"},
            degree: {pt: "Pós-Graduação Lato Sensu", en: "Postgraduate (Lato Sensu)"},
            inst: "IF Farroupilha",
            year: "2025 - 2026"
        },
        {
            title: {pt: "User Experience (UX) e User Interface (UI)", en: "User Experience (UX) & User Interface (UI)"},
            degree: {pt: "Pós-Graduação Lato Sensu", en: "Postgraduate (Lato Sensu)"},
            inst: "Faculeste",
            year: "2024"
        },
        {
            title: {pt: "Informática na Educação", en: "Computing in Education"},
            degree: {pt: "Pós-Graduação Lato Sensu", en: "Postgraduate (Lato Sensu)"},
            inst: "IF Maranhão",
            year: "2023 - 2024"
        },
        {
            title: {pt: "Desenvolvimento de Apps Móveis", en: "Mobile App Development"},
            degree: {pt: "Pós-Graduação Lato Sensu", en: "Postgraduate (Lato Sensu)"},
            inst: "UniBF",
            year: "2020"
        },
        {
            title: {pt: "Desenvolvimento de Jogos Digitais", en: "Digital Game Development"},
            degree: {pt: "Pós-Graduação Lato Sensu", en: "Postgraduate (Lato Sensu)"},
            inst: "UniBF",
            year: "2020"
        },
        {
            title: {pt: "MBA em Gestão de Marcas e Produtos", en: "MBA — Brand & Product Management"},
            degree: {pt: "Pós-Graduação Lato Sensu", en: "Postgraduate (Lato Sensu)"},
            inst: "UniBF",
            year: "2020"
        },
        {
            title: {pt: "Automação Industrial", en: "Industrial Automation"},
            degree: {pt: "Técnico", en: "Technical Degree"},
            inst: "SENAI / SMO",
            year: "2017 — 2020"
        },
        {
            title: {pt: "Sistemas de Informação", en: "Information Systems"},
            degree: {pt: "Graduação", en: "Bachelor's Degree"},
            inst: "UNOESC / SMO",
            year: "2003 — 2007"
        },
    ],
    projects: [
        {
            name: {
                pt: "Landing Page - Receitas Saudáveis",
                en: "Landing Page - Healthy Recipes"
            },
            description: {
                pt: "Landing page para lançamento de ebook de receitas saudáveis com foco em conversão.",
                en: "Landing page for a healthy-recipe ebook launch, conversion-focused."
            },
            url: "https://lp-ebook-receitas-saudaveis.vercel.app/",
            image: "/assets/lp-receitas-saudaveis.webp",
            tags: [{pt: "Landing page", en: "Landing page"}, "Vercel", "Tailwind"],
            year: "2025"
        },
        {
            name: {
              pt: "Landing Page - Web Design Descomplicado",
              en: "E-book Landing Page – Web Design Made Simple"
            },
            description: {
                pt: "Projeto educacional sobre fundamentos de web design e desenvolvimento front-end.",
                en: "Educational project on web-design fundamentals and front-end development."
            },
            url: "https://webdesigndescomplicado.jrmessias.com.br/",
            image: "/assets/lp-webdesign-descomplicado.webp",
            tags: [{pt: "Educação", en: "Education"}, "Front-end", "UX"],
            year: "2025"
        },
        {
            name: {
                pt: "Gerador de Avatar com Letras",
                en: "Letter Avatar Generator"
            },
            description: {
                pt: "Gerador de avatar com letras para uso em sites e aplicativos, download em PNG, SVG e área de transferência.",
                en: "Avatar generator with text for use on websites and apps, download in PNG, SVG and clipboard formats."
            },
            url: "https://letter-avatar-generator.jrmessias.com.br/",
            image: "/assets/avatar-letter-generator.webp",
            tags: ["Avatar", {pt: "Gerador on-line", en: "On-line generator"}, "UI", "Vercel"],
            year: "2023"
        },
        {
            name: {
                pt: "Gerador de Foto de Perfil com Estampa",
                en: "Stamped Profile Picture Generator"
            },
            description: {
                pt: "Gerador de foto de perfil com estampa, download em PNG, on-line.",
                en: "Stamped profile picture generator, PNG download, on-line."
            },
            url: "https://stamped-profile-picture-generator.jrmessias.com.br/",
            image: "/assets/stamped-profile-picture-generator.webp",
            tags: [{pt: "Foto de perfil", en: "Profile Picture"}, {pt: "Gerador on-line", en: "On-line generator"}, "UI", "Vercel"],
            year: "2026"
        },
        {
            name: {
                pt: "Gerador de QR Code",
                en: "QR Code Generator"
            },
            description: {
                pt: "Gerador gratuito de QR Code para uso em sites e aplicativos.",
                en: "Free QR Code generator for use on websites and apps."
            },
            url: "https://qrcode-generator.jrmessias.com.br/",
            image: "/assets/qrcode-generator.webp",
            tags: ["QR Code", {pt: "Gerador on-line", en: "On-line generator"}, "UI", "Vercel", { pt: "Ferramenta gratuita", en: "Free tool"}],
            year: "2026"
        },
        {
            name: {
                pt: "promptmess - Geração de Imagens com IA",
                en: "PromptMess - Image Generation with AI"
            },
            description: {
                pt: "Repositório de prompts para gerar imagens com IA.",
                en: "Repository of prompts for generating images with AI."
            },
            url: "https://promptmess.jrmessias.com.br/",
            image: "/assets/promptmess.webp",
            tags: [{pt: "Foto", en: "Picture"}, "IA", {pt: "Galeria", en: "Gallery"}, "Vercel", "Supabase"],
            year: "2026"
        },
        {
            name: {
                pt: "Colekta - Gerenciador de coleções",
                en: "Colekta - Collection Manager"
            },
            description: {
                pt: "Gerenciador de coleções para organizar e compartilhar com outros usuários.",
                en: "Collection manager for organizing and sharing with other users."
            },
            url: "https://colekta.jrmessias.com.br/",
            image: "/assets/colekta.webp",
            tags: [{pt: "Coleção", en: "Collection"}, "Gerenciador", {pt: "Compartilhamento", en: "Sharing"}, "Vercel", "Supabase", "Sender"],
            year: "2026"
        },
        {
            name: {
                pt: "Almanaque F1",
                en: "F1 Almanac"
            },
            description: {
                pt: "Dados sobre a história, pilotos e equipes da Fórmula 1.",
                en: "Data about the history, drivers and teams of Formula 1."
            },
            url: "https://almanaque-f1.vercel.app/",
            image: "/assets/f1-almanaque.webp",
            tags: ["F1", "IA", {pt: "Dados", en: "Data"}, "Vercel"],
            year: "2026"
        },
        {
            name: {
                pt: "Curiosidades do Anjinho - LP",
                en: "Curiosities of the Little One - LP"
            },
            description: {
                pt: "Página de venda de infoprodutos para pais e crianças.",
                en: "Page for selling info-products for parents and children."
            },
            url: "https://curiosidades-do-anjinho.vercel.app/",
            image: "/assets/lp-curiosidades-do-anjinho.webp",
            tags: ["Vercel", "LP", "Landing Page", {pt: "Venda", en: "Sales"}, {pt: "Jogos", en: "Games"}, {pt: "Atividades", en: "Activities"}],
            year: "2026"
        }
    ],
    events: [
        {
            title: {pt: "Startup Summit 2026", en: "Startup Summit 2026 / SC"},
            role: {pt: "Participante", en: "Participant"},
            year: "2026",
            place: "Florianópolis — SC",
            url: "https://www.startupsummit.com.br/"
        },
        {
            title: {pt: "PHP Velho Oeste", en: "PHP Velho Oeste"},
            role: {pt: "Participante", en: "Participant"},
            year: "2023 a 2026",
            place: "Chapecó — SC",
            url: "https://phpvelhoeste.com.br/"
        },
        {
            title: {pt: "Techstars Startup Weekend Agrotech", en: "Techstars Startup Weekend Agrotech"},
            role: {pt: "Staff", en: "Staff"},
            year: "2025",
            place: "São Miguel do Oeste — SC",
            url: "#"
        },
        {
            title: {pt: "Hackathon Innova Saúde", en: "Innova Saúde Hackathon"},
            role: {pt: "Mentor", en: "Mentor"},
            year: "2025",
            place: "São Miguel do Oeste — SC",
            url: "#"
        },
        {
            title: {pt: "Techstars Startup Weekend", en: "Techstars Startup Weekend"},
            role: {pt: "Organização", en: "Organizer"},
            year: "2024",
            place: "São Miguel do Oeste — SC",
            url: "#"
        },
        {
            title: {pt: "Hackathon Innova Saúde", en: "Innova Saúde Hackathon"},
            role: {pt: "Mentor", en: "Mentor"},
            year: "2024",
            place: "São Miguel do Oeste — SC",
            url: "#"
        },
        {
            title: {pt: "Techstars Startup Weekend", en: "Techstars Startup Weekend"},
            role: {pt: "Participante 🏆", en: "Participant 🏆"},
            year: "2023",
            place: "São Miguel do Oeste — SC",
            url: "#"
        },
        {
            title: {pt: "Techstars Startup Weekend", en: "Techstars Startup Weekend"},
            role: {pt: "Participante", en: "Participant"},
            year: "2022",
            place: "São Miguel do Oeste — SC",
            url: "#"
        },
        {
            title: {pt: "Startup Summit 2022", en: "Startup Summit 2022 / SC"},
            role: {pt: "Participante", en: "Participant"},
            year: "2022",
            place: "Florianópolis — SC",
            url: "https://www.startupsummit.com.br/"
        },
        {
            title: {pt: "Innova Startup Extreme", en: "Innova Startup Extreme"},
            role: {pt: "Participante", en: "Participant"},
            year: "2021",
            place: "São Miguel do Oeste — SC",
            url: "#"
        },
    ],
    courses: [
        {
            title: {
                pt: "Oracle Cloud Infrastructure 2023 Certified Foundations Associate",
                en: "Oracle Cloud Infrastructure 2023 Certified Foundations Associate"
            }, institution: "Oracle", year: "2023", expire: "2025", tags: ["Cloud", "Oracle"]
        },
        {
            title: {pt: "Especialista em Produção de Conteúdo", en: "Content Production Specialist"},
            institution: "Ion Interactive",
            year: "—",
            tags: ["Marketing", "Content"]
        },
        {
            title: {pt: "Especialista em Blogs Corporativos", en: "Corporate Blogging Specialist"},
            institution: "Ion Interactive",
            year: "—",
            tags: ["Marketing", "Blog"]
        },
        {
            title: {pt: "Especialista em Marketing de Conteúdo Avançado", en: "Advanced Content Marketing Specialist"},
            institution: "Ion Interactive",
            year: "—",
            tags: ["Marketing", "Content"]
        },
        {
            title: {pt: "Curso Básico de Atendimento a Emergências - CBAE", en: "Basic Emergency Care Course - CBAE"},
            institution: "Corpo de Bombeiros Militar de Santa Catarina",
            year: "2017",
            expire: "2017",
            tags: ["Safety", "Emergency"]
        },
        {
            title: {pt: "Curso de Testes com PHPUnit", en: "PHPUnit Testing Course"},
            institution: "School of Net",
            year: "2017",
            tags: ["PHP", "Testing"]
        },
        {
            title: {pt: "Curso de Lumen", en: "Lumen Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["PHP", "Lumen"]
        },
        {
            title: {pt: "Curso de Git e Github", en: "Git and Github Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["Git", "Version Control"]
        },
        {
            title: {
                pt: "D-Olho na Qualidade: 5Ss para os pequenos negócios",
                en: "D-Eye on Quality: 5S for Small Businesses"
            }, institution: "Sebrae", year: "2011", expire: "2011", tags: ["Quality", "5S"]
        },
        {
            title: {pt: "Curso de Linux no terminal", en: "Linux Terminal Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["Linux", "Terminal"]
        },
        {
            title: {pt: "Curso de Novidades do PHP 7.1", en: "PHP 7.1 New Features Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["PHP"]
        },
        {
            title: {pt: "Curso de PSRs", en: "PSRs Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["PHP", "Standards"]
        },
        {
            title: {pt: "Curso de PHP - Avançando com OO", en: "PHP - Advanced OOP Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["PHP", "OOP"]
        },
        {
            title: {pt: "Curso de Composer", en: "Composer Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["PHP", "Composer"]
        },
        {
            title: {pt: "Curso de Orientação a Objetos com JavaScript", en: "Object-Oriented JavaScript Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["JavaScript", "OOP"]
        },
        {
            title: {pt: "Curso de PHP 7 Novidades", en: "PHP 7 New Features Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["PHP"]
        },
        {
            title: {pt: "Curso de PHP - Iniciando com OO", en: "PHP - Starting OOP Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["PHP", "OOP"]
        },
        {
            title: {pt: "Curso de PHP com MVC", en: "PHP MVC Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["PHP", "MVC"]
        },
        {
            title: {pt: "Curso de ReactJS", en: "ReactJS Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["React", "JavaScript"]
        },
        {
            title: {pt: "Curso de Webservices com PHP", en: "PHP Webservices Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["PHP", "API"]
        },
        {
            title: {pt: "Curso de Otimizações técnicas de SEO", en: "SEO Technical Optimization Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["SEO"]
        },
        {
            title: {pt: "Curso de Iniciando com Laravel 5.3", en: "Getting Started with Laravel 5.3"},
            institution: "School of Net",
            year: "2016",
            tags: ["Laravel", "PHP"]
        },
        {
            title: {pt: "Curso de APIs Rest com Django", en: "REST APIs with Django Course"},
            institution: "School of Net",
            year: "2016",
            tags: ["Python", "Django", "API"]
        },
        {
            title: {pt: "Desenvolvimento de Líderes - PDL", en: "Leadership Development - PDL"},
            institution: "SESI/SC",
            year: "2016",
            expire: "2016",
            tags: ["Leadership"]
        },
        {
            title: {pt: "Desenho Geométrico - SolidWorks", en: "Geometric Design - SolidWorks"},
            institution: "NEP - Maravilha",
            year: "2010",
            expire: "2010",
            tags: ["CAD", "SolidWorks"]
        },
        {
            title: {pt: "Torneiro Mecânico", en: "Lathe Operator"},
            institution: "IFSC",
            year: "2015",
            expire: "2015",
            tags: ["Manufacturing"]
        },
        {
            title: {
                pt: "Introdução a Programação Funcional com Clojure",
                en: "Introduction to Functional Programming with Clojure"
            }, institution: "Alura", year: "—", hours: "8", tags: ["Clojure", "Functional"]
        },
        {
            title: {pt: "Dale Carnegie Course", en: "Dale Carnegie Course"},
            institution: "Dale Carnegie Training",
            year: "2013",
            expire: "2013",
            tags: ["Soft Skills"]
        },
        {
            title: {pt: "Java 8: dos lambdas aos Streams e APIs", en: "Java 8: Lambdas to Streams and APIs"},
            institution: "Alura",
            year: "—",
            hours: "12",
            tags: ["Java"]
        },
        {
            title: {pt: "Java e suas Bibliotecas", en: "Java and its Libraries"},
            institution: "Alura",
            year: "—",
            hours: "12",
            tags: ["Java"]
        },
        {
            title: {pt: "Java e Orientação a Objetos", en: "Java and Object Orientation"},
            institution: "Alura",
            year: "—",
            hours: "12",
            tags: ["Java", "OOP"]
        },
        {
            title: {pt: "JDBC e banco de dados em Java", en: "JDBC and Databases in Java"},
            institution: "Alura",
            year: "—",
            hours: "8",
            tags: ["Java", "JDBC"]
        },
        {
            title: {pt: "Primeiros passos com Java", en: "Getting Started with Java"},
            institution: "Alura",
            year: "—",
            hours: "12",
            tags: ["Java"]
        },
        {
            title: {pt: "Eclipse: produtividade extrema", en: "Eclipse: Extreme Productivity"},
            institution: "Alura",
            year: "—",
            hours: "12",
            tags: ["IDE", "Eclipse"]
        },
        {
            title: {pt: "Design Patterns para bons programadores", en: "Design Patterns for Good Programmers"},
            institution: "Alura",
            year: "—",
            hours: "20",
            tags: ["Design Patterns"]
        },
    ],
    contact: {
        phone: "+55 49 98819-8409",
        phone_url: "tel:+5549988198409",
        site: "www.jrmessias.com.br",
        site_url: "https://www.jrmessias.com.br",
        whatsapp: "https://wa.me/+55049988198409?text=Contato%20via%20site",
        github: "https://www.github.com/jrmessias",
        instagram: "https://www.instagram.com/i.am.jrmessias",
        figma: "https://www.figma.com/@jrmessias",
        lattes: "http://lattes.cnpq.br/2703556361470739",
        linkedin: "https://www.linkedin.com/in/jrmessias",
        email: "mailto:jrmessias@gmail.com",
        colekta: "https://colekta.jrmessias.com.br/u/jrmessias",
        // Preencha a chave PIX para o item aparecer no cartão (/cartao).
        pix: {key: "+5549988198409", name: "Israel Messias Junior", city: "Sao Miguel do Oeste"},
    },
};

export const COPY = {
    nav: {
        about: {pt: "Sobre", en: "About"},
        skills: {pt: "Habilidades", en: "Skills"},
        experience: {pt: "Experiência", en: "Experience"},
        education: {pt: "Formação", en: "Education"},
        projects: {pt: "Projetos", en: "Projects"},
        courses: {pt: "Cursos", en: "Courses"},
        events: {pt: "Eventos", en: "Events"},
        contact: {pt: "Contato", en: "Contact"},
    },
    hero: {
        available: {pt: "Disponível para projetos", en: "Available for projects"},
        cta_contact: {pt: "Entrar em contato", en: "Get in touch"},
        // The button calls window.print(), so it must not promise a download.
        cta_cv: {pt: "Baixar em PDF", en: "Download PDF"},
        scroll: {pt: "Role para conhecer mais", en: "Scroll to learn more"},
    },
    a11y: {
        skip: {pt: "Pular para o conteúdo", en: "Skip to content"},
        theme_to_dark: {pt: "Ativar tema escuro", en: "Switch to dark theme"},
        theme_to_light: {pt: "Ativar tema claro", en: "Switch to light theme"},
        menu_open: {pt: "Abrir menu", en: "Open menu"},
        menu_close: {pt: "Fechar menu", en: "Close menu"},
        lang_group: {pt: "Idioma do site", en: "Site language"},
        lang_pt: {pt: "Português", en: "Portuguese"},
        lang_en: {pt: "Inglês", en: "English"},
        close: {pt: "Fechar", en: "Close"},
        current_section: {pt: "seção atual", en: "current section"},
    },
    sections: {
        about: {pt: "Sobre", en: "About"},
        skills: {pt: "Habilidades", en: "Skills"},
        experience: {pt: "Experiência", en: "Experience"},
        education: {pt: "Formação acadêmica", en: "Academic background"},
        projects: {pt: "Projetos em destaque", en: "Featured projects"},
        courses: {pt: "Cursos livres", en: "Free courses"},
        events: {pt: "Eventos & comunidade", en: "Events & community"},
        contact: {pt: "Vamos conversar", en: "Let's talk"},
    },
    section_index: {
        about: {pt: "01 — Apresentação", en: "01 — Introduction"},
        skills: {pt: "02 — Stack", en: "02 — Stack"},
        experience: {pt: "03 — Trajetória", en: "03 — Career"},
        education: {pt: "04 — Formação", en: "04 — Education"},
        projects: {pt: "05 — Trabalhos", en: "05 — Work"},
        courses: {pt: "06 — Cursos", en: "06 — Courses"},
        events: {pt: "07 — Eventos", en: "07 — Events"},
        contact: {pt: "08 — Contato", en: "08 — Contact"},
    },
    contact: {
        lead: {
            pt: "Aberto a novos projetos, colaborações e conversas. Prefira o WhatsApp para respostas mais rápidas.",
            en: "Open to new projects, collaborations and conversations. WhatsApp is the fastest way to reach me.",
        },
        form: {
            name: {pt: "Nome", en: "Name"},
            email: {pt: "Email", en: "Email"},
            message: {pt: "Mensagem", en: "Message"},
            send: {pt: "Enviar", en: "Send"},
            sending: {pt: "Enviando...", en: "Sending..."},
            sent: {pt: "Enviado!", en: "Sent!"},
            sent_msg: {
                pt: "Mensagem enviada. Respondo em breve!",
                en: "Message sent. I'll get back to you soon!",
            },
            error: {pt: "Erro ao enviar. Tente novamente.", en: "Failed to send. Please try again."},
        },
    },
    card: {
        title: {pt: "Cartão de contato", en: "Contact card"},
        meta_description: {
            pt: "Cartão de contato de Israel Messias Júnior: WhatsApp, telefone, e-mail e redes.",
            en: "Contact card for Israel Messias Júnior: WhatsApp, phone, email and social links.",
        },
        lead: {
            pt: "Todos os meus contatos em um só lugar. Prefira o WhatsApp para respostas mais rápidas.",
            en: "All my contacts in one place. WhatsApp is the fastest way to reach me.",
        },
        save: {pt: "Salvar na agenda", en: "Save to contacts"},
        share: {pt: "Compartilhar", en: "Share"},
        share_title: {pt: "Compartilhar cartão", en: "Share card"},
        copy: {pt: "Copiar link", en: "Copy link"},
        copied: {pt: "Link copiado!", en: "Link copied!"},
        share_text: {
            pt: "Contato de Israel Messias Júnior",
            en: "Israel Messias Júnior's contact card",
        },
        qr: {
            title: {pt: "QR Code do cartão", en: "Card QR code"},
            hint: {
                pt: "Aponte a câmera para abrir este cartão.",
                en: "Point your camera to open this card.",
            },
            open: {pt: "Ver QR Code do cartão", en: "Show card QR code"},
        },
        pix: {
            label: {pt: "PIX", en: "PIX"},
            title: {pt: "Chave PIX", en: "PIX key"},
            hint: {
                pt: "Escaneie o QR Code no app do banco ou copie o código.",
                en: "Scan the QR code in your banking app or copy the code.",
            },
            copy: {pt: "Copiar chave PIX", en: "Copy PIX key"},
            copied: {pt: "Chave copiada!", en: "Key copied!"},
        },
        labels: {
            phone: {pt: "Telefone", en: "Phone"},
            site: {pt: "Site & Portfólio", en: "Website & Portfolio"},
            email: {pt: "E-mail", en: "Email"},
        },
    },
    footer: {
        made: {pt: "Feito em Santa Catarina - Brasil.", en: "Made in Santa Catarina - Brazil."},
        rights: {pt: "Todos os direitos reservados.", en: "All rights reserved."},
    },
};
