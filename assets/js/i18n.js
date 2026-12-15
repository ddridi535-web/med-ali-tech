(function () {
    const T = {
        "المشاريع": ["Projets", "Projects"],
        "المدونة": ["Blog", "Blog"],
        "الأدوات": ["Outils", "Tools"],
        "التوثيق": ["Documentation", "Documentation"],
        "من أنا": ["À propos", "About"],
        "التواصل": ["Contact", "Contact"],
        "☀️ فاتح": ["☀️ Clair", "☀️ Light"],
        "🌙 داكن": ["🌙 Sombre", "🌙 Dark"],

        "حلول برمجية وتقنية نظيفة": ["Solutions logicielles et techniques propres", "Clean Software & Tech Solutions"],
        "تطوير مواقع الويب، أتمتة المهام بلغة Python، وإدارة بيئات Linux بسواعد احترافية.": [
            "Développement web, automatisation Python et administration Linux professionnelle.",
            "Web development, Python automation, and professional Linux administration."
        ],
        "تطوير الويب": ["Développement Web", "Web Development"],
        "بناء صفحات وواجهات حديثة وسريعة ومتجاوبة باستخدام HTML و CSS و JavaScript.": [
            "Création de pages et interfaces modernes, rapides et responsives avec HTML, CSS et JavaScript.",
            "Building modern, fast, responsive pages and interfaces with HTML, CSS, and JavaScript."
        ],
        "Python والأتمتة": ["Python & Automatisation", "Python & Automation"],
        "كتابة سكربتات عملية لتبسيط المهام اليومية ومعالجة البيانات وأتمتة العمليات.": [
            "Scripts pratiques pour simplifier les tâches quotidiennes, traiter les données et automatiser les processus.",
            "Practical scripts to simplify daily tasks, process data, and automate workflows."
        ],
        "أنظمة Linux": ["Systèmes Linux", "Linux Systems"],
        "إعداد الخوادم، إدارة الشبكات، وفهم أساسيات الحماية وتأمين الخدمات.": [
            "Configuration de serveurs, administration réseau et bases de la sécurité des services.",
            "Server setup, network administration, and fundamentals of service security."
        ],

        "المشاريع التقنية": ["Projets techniques", "Technical Projects"],
        "الموقع الرسمي والهوية التقنية متعددة الصفحات مع دعم الوضع الداكن/الفاتح والنشر الآلي عبر GitHub Pages.": [
            "Site officiel et identité technique multi-pages avec thème sombre/clair et déploiement automatique via GitHub Pages.",
            "Official multi-page site and technical identity with dark/light theme and automated deployment via GitHub Pages."
        ],
        "عرض المستودع ←": ["Voir le dépôt ←", "View repository ←"],
        "سكربت Python نظيف للتحقق من استجابة الخدمات وحالة الموقع عبر طلبات HTTP دورية.": [
            "Script Python propre pour vérifier la disponibilité des services via des requêtes HTTP périodiques.",
            "Clean Python script to check service availability and site status via periodic HTTP requests."
        ],
        "عرض السكربت ←": ["Voir le script ←", "View script ←"],
        "توثيق تقني لبناء بيئة تطوير معزولة وإدارة خدمات الويب بأمان على Linux.": [
            "Documentation technique pour un environnement de développement isolé et la gestion sécurisée des services web sous Linux.",
            "Technical documentation for building an isolated development environment and securely managing web services on Linux."
        ],
        "قراءة التوثيق ←": ["Lire la documentation ←", "Read documentation ←"],

        "مقالات تقنية": ["Articles techniques", "Technical Articles"],
        "إعداد بيئة تطوير Linux معزولة على Chromebook": [
            "Configurer un environnement Linux isolé sur Chromebook",
            "Setting up an isolated Linux development environment on Chromebook"
        ],
        "دليل عملي لبناء بيئة تطوير آمنة واستخدام الأدوات الأساسية.": [
            "Guide pratique pour créer un environnement de développement sécurisé et utiliser les outils essentiels.",
            "Practical guide to building a secure development environment and using essential tools."
        ],
        "أساسيات الأتمتة بـ Python للمشاريع الصغيرة": [
            "Bases de l'automatisation Python pour petits projets",
            "Python automation basics for small projects"
        ],
        "كيف تستخدم Python والمكتبة القياسية لتبسيط المهام الدورية.": [
            "Comment utiliser Python et la bibliothèque standard pour simplifier les tâches périodiques.",
            "How to use Python and the standard library to simplify periodic tasks."
        ],
        "نشر في: ديسمبر 2026": ["Publié en : décembre 2026", "Published: December 2026"],
        "يمكن تحويل أجهزة Chromebook الاقتصادية إلى بيئات تطوير قوية عبر تفعيل حاوية Linux (Crostini)، مع عزل بيئة العمل عن نظام التشغيل الأساسي لضمان الأمان والاستقرار.": [
            "Les Chromebooks économiques peuvent devenir de puissants environnements de développement via le conteneur Linux (Crostini), en isolant l'environnement de travail du système principal pour plus de sécurité et de stabilité.",
            "Affordable Chromebooks can become powerful development environments by enabling the Linux container (Crostini), isolating the work environment from the main OS for security and stability."
        ],
        "تشمل الخطوات الأساسية تثبيت الأدوات مثل Python وGit وVS Code، ثم إدارة الخدمات المحلية عبر systemd وإعداد مفاتيح SSH للاتصال الآمن بالمستودعات السحابية.": [
            "Les étapes incluent l'installation de Python, Git et VS Code, la gestion des services locaux via systemd et la configuration des clés SSH pour un accès sécurisé aux dépôts.",
            "Basic steps include installing tools like Python, Git, and VS Code, managing local services via systemd, and setting up SSH keys for secure access to cloud repositories."
        ],
        "← العودة إلى المدونة": ["← Retour au blog", "← Back to blog"],
        "تعتبر Python الخيار الأمثل لكتابة سكربتات الأتمتة الخفيفة: فحص حالة المواقع، معالجة ملفات JSON، وتوليد تقارير دورية. تعتمد المكتبة القياسية مثل urllib وjson على أدوات مدمجة لا تتطلب إعداداً معقداً.": [
            "Python est le choix idéal pour l'automatisation légère : vérification de sites, traitement JSON et rapports périodiques. La bibliothèque standard (urllib, json) ne nécessite pas de configuration complexe.",
            "Python is ideal for lightweight automation: checking site status, processing JSON files, and generating periodic reports. The standard library (urllib, json) requires no complex setup."
        ],
        "يمكن جدولة السكربتات عبر cron أو GitHub Actions لتعمل تلقائياً دون الحاجة إلى خادم دائم.": [
            "Les scripts peuvent être planifiés via cron ou GitHub Actions pour fonctionner automatiquement sans serveur permanent.",
            "Scripts can be scheduled via cron or GitHub Actions to run automatically without a permanent server."
        ],

        "أدوات المطور التفاعلية": ["Outils interactifs pour développeurs", "Interactive Developer Tools"],
        "جميع الأدوات تعمل محلياً داخل متصفحك ولا ترسل أي بيانات إلى خوادم خارجية.": [
            "Tous les outils fonctionnent localement dans votre navigateur et n'envoient aucune donnée à des serveurs externes.",
            "All tools run locally in your browser and send no data to external servers."
        ],
        "ترميز / فك Base64": ["Encodage / Décodage Base64", "Base64 Encode / Decode"],
        "النص:": ["Texte :", "Text:"],
        "اكتب نصاً هنا...": ["Écrivez un texte ici...", "Write text here..."],
        "ترميز": ["Encoder", "Encode"],
        "فك الترميز": ["Décoder", "Decode"],
        "النتيجة:": ["Résultat :", "Result:"],
        "مولّد بصمة SHA-256": ["Générateur de hash SHA-256", "SHA-256 Hash Generator"],
        "النص الأصلي:": ["Texte original :", "Original text:"],
        "اكتب كلمة أو نصاً...": ["Écrivez un mot ou un texte...", "Write a word or text..."],
        "احسب SHA-256": ["Calculer SHA-256", "Compute SHA-256"],
        "البصمة (Hex):": ["Hash (Hex) :", "Hash (Hex):"],
        "منسّق ومدقّق JSON": ["Formateur et validateur JSON", "JSON Formatter & Validator"],
        "ألصق كود JSON:": ["Collez le code JSON :", "Paste JSON code:"],
        "تنسيق والتحقق": ["Formater et valider", "Format & Validate"],
        "مولّد كلمات المرور الآمنة": ["Générateur de mots de passe sécurisés", "Secure Password Generator"],
        "الطول (8 - 64):": ["Longueur (8 - 64) :", "Length (8 - 64):"],
        "أحرف كبيرة": ["Majuscules", "Uppercase"],
        "أحرف صغيرة": ["Minuscules", "Lowercase"],
        "أرقام": ["Chiffres", "Digits"],
        "رموز": ["Symboles", "Symbols"],
        "توليد كلمة المرور": ["Générer le mot de passe", "Generate Password"],
        "حاسبة شبكة IPv4 / CIDR": ["Calculateur réseau IPv4 / CIDR", "IPv4 / CIDR Network Calculator"],
        "عنوان IPv4:": ["Adresse IPv4 :", "IPv4 address:"],
        "بادئة CIDR (0 - 32):": ["Préfixe CIDR (0 - 32) :", "CIDR prefix (0 - 32):"],
        "احسب الشبكة": ["Calculer le réseau", "Calculate Network"],

        "الخدمات والحلول": ["Services et solutions", "Services & Solutions"],
        "تطوير مواقع وواجهات": ["Développement de sites et interfaces", "Websites & Interfaces Development"],
        "بناء مواقع سريعة، متجاوبة، ومتوافقة مع معايير الويب الحديثة (HTML5, CSS3, JS).": [
            "Sites rapides, responsives et conformes aux standards web modernes (HTML5, CSS3, JS).",
            "Fast, responsive websites compliant with modern web standards (HTML5, CSS3, JS)."
        ],
        "أتمتة المهام بـ Python": ["Automatisation des tâches avec Python", "Task Automation with Python"],
        "تطوير سكربتات لمعالجة البيانات، فحص حالة الخدمات، وأتمتة التقارير الدورية.": [
            "Scripts pour traiter les données, vérifier l'état des services et automatiser les rapports.",
            "Scripts to process data, check service status, and automate periodic reports."
        ],
        "إعداد بيئات Linux": ["Configuration d'environnements Linux", "Linux Environment Setup"],
        "تجهيز الخوادم، إدارة خدمات الويب مثل Nginx، وتطبيق أساسيات الحماية.": [
            "Préparation des serveurs, gestion des services web comme Nginx et bases de la sécurité.",
            "Server preparation, managing web services like Nginx, and security fundamentals."
        ],
        "تواصل معي": ["Me contacter", "Contact Me"],
        "للاستفسارات والمشاريع التقنية، يمكنك التواصل عبر:": [
            "Pour les demandes et projets techniques, contactez-moi via :",
            "For technical inquiries and projects, contact me via:"
        ],
        "البريد الإلكتروني:": ["E-mail :", "Email:"],

        "معمارية المشروع والتوثيق التقني": ["Architecture du projet et documentation technique", "Project Architecture & Technical Documentation"],
        "الواجهة الأمامية (Static Site)": ["Frontend (Site statique)", "Frontend (Static Site)"],
        "ملفات HTML/CSS/JS خفيفة ومتجاوبة تعمل مباشرة عبر GitHub Pages مع دعم RTL ووضع فاتح/داكن.": [
            "Fichiers HTML/CSS/JS légers et responsives servis par GitHub Pages avec support RTL et thème clair/sombre.",
            "Lightweight responsive HTML/CSS/JS files served by GitHub Pages with RTL support and light/dark theme."
        ],
        "شبكة DNS والنطاق": ["DNS et domaine", "DNS & Domain"],
        "نطاق med-ali-tech.cv مربوط بـ GitHub Pages عبر 4 سجلات A (185.199.108–111.153) وسجل CNAME للنطاق الفرعي www، مع تفعيل HTTPS.": [
            "Le domaine med-ali-tech.cv est lié à GitHub Pages via 4 enregistrements A (185.199.108–111.153) et un CNAME www, avec HTTPS activé.",
            "The domain med-ali-tech.cv is linked to GitHub Pages via 4 A records (185.199.108–111.153) and a www CNAME, with HTTPS enabled."
        ],
        "الأتمتة والجودة (CI)": ["Automatisation et qualité (CI)", "Automation & Quality (CI)"],
        "سير عمل GitHub Actions يفحص صياغة Python والروابط المحلية تلقائياً عند كل عملية رفع إلى الفرع main.": [
            "Le workflow GitHub Actions vérifie la syntaxe Python et les liens locaux à chaque push sur main.",
            "GitHub Actions workflow automatically checks Python syntax and local links on every push to main."
        ],
        "الأمان ومبادئ OPSEC": ["Sécurité et principes OPSEC", "Security & OPSEC Principles"],
        "فصل هوية المشروع المهنية عن بيئات المختبر المحلية، استخدام مفاتيح SSH، تفعيل 2FA، وعدم تخزين أي أسرار داخل المستودع.": [
            "Séparation de l'identité professionnelle des environnements de laboratoire, clés SSH, 2FA et aucun secret dans le dépôt.",
            "Separating professional project identity from local lab environments, SSH keys, 2FA, and no secrets stored in the repository."
        ],

        "مرحباً، أنا Med Ali Tech، مهتم بالهندسة البرمجية وبناء أنظمة ويب نظيفة وقابلة للصيانة.": [
            "Bonjour, je suis Med Ali Tech, passionné par l'ingénierie logicielle et les systèmes web propres et maintenables.",
            "Hello, I am Med Ali Tech, passionate about software engineering and building clean, maintainable web systems."
        ],
        "أركز على دمج تطوير الواجهات الحديثة مع الأتمتة بلغة Python وإدارة بيئات Linux بطريقة منظمة وآمنة.": [
            "Je combine le développement frontend moderne avec l'automatisation Python et l'administration Linux de manière organisée et sécurisée.",
            "I focus on combining modern frontend development with Python automation and Linux administration in an organized, secure way."
        ],
        "خط الرحلة التقنية": ["Parcours technique", "Technical Journey"],
        "الأساس": ["Les fondations", "Foundations"],
        "إعداد بيئة تطوير معزولة على Linux، تعلم أوامر الطرفية، Git، وإدارة الحزم.": [
            "Mise en place d'un environnement Linux isolé, apprentissage du terminal, Git et gestion des paquets.",
            "Setting up an isolated Linux development environment, learning terminal commands, Git, and package management."
        ],
        "بناء المشاريع": ["Construction de projets", "Building Projects"],
        "تطوير سكربتات Python للأتمتة والفحص الصحي للخدمات، وتوثيقها بطريقة واضحة.": [
            "Développement de scripts Python pour l'automatisation et le health-check des services, avec une documentation claire.",
            "Developing Python scripts for automation and service health checks, with clear documentation."
        ],
        "الهوية الرقمية والويب": ["Identité numérique et web", "Digital Identity & Web"],
        "إطلاق المنصة الرسمية على med-ali-tech.cv مع HTTPS، CI، أدوات تفاعلية، ودعم PWA.": [
            "Lancement de la plateforme officielle sur med-ali-tech.cv avec HTTPS, CI, outils interactifs et support PWA.",
            "Launching the official platform on med-ali-tech.cv with HTTPS, CI, interactive tools, and PWA support."
        ],

        "404 — الصفحة غير موجودة": ["404 — Page introuvable", "404 — Page Not Found"],
        "الرابط الذي طلبته غير متوفر أو تم نقله.": [
            "Le lien demandé est indisponible ou a été déplacé.",
            "The requested link is unavailable or has been moved."
        ],
        "العودة إلى الصفحة الرئيسية": ["Retour à l'accueil", "Back to Home"],

        "اختر مجموعة أحرف واحدة على الأقل": ["Choisissez au moins un jeu de caractères", "Choose at least one character set"],
        "أدخل عنوان IPv4 صحيحاً وبادئة بين 0 و 32": ["Entrez une adresse IPv4 valide et un préfixe entre 0 et 32", "Enter a valid IPv4 address and prefix between 0 and 32"],
        "الشبكة (Network):": ["Réseau (Network) :", "Network:"],
        "قناع الشبكة (Mask):": ["Masque (Mask) :", "Mask:"],
        "البث (Broadcast):": ["Diffusion (Broadcast) :", "Broadcast:"],
        "نطاق المضيفين:": ["Plage d'hôtes :", "Host range:"],
        "إجمالي العناوين:": ["Total d'adresses :", "Total addresses:"],
        "مضيفون قابلون للاستخدام:": ["Hôtes utilisables :", "Usable hosts:"],
        "الطول:": ["Longueur :", "Length:"],
        "الإنتروبيا التقريبية:": ["Entropie approx. :", "Approx. entropy:"],
        "بت": ["bits", "bits"],
        "خطأ: النص المدخل غير صالح لـ Base64": ["Erreur : texte invalide pour Base64", "Error: invalid Base64 input"],
        "أدخل نصاً أولاً": ["Entrez d'abord un texte", "Enter text first"],
        "JSON غير صالح:": ["JSON invalide :", "Invalid JSON:"],

        "واجهة مختبر Med Ali Tech": ["Interface du laboratoire Med Ali Tech", "Med Ali Tech Lab Interface"],
        "مخطط معمارية Med Ali Tech": ["Schéma d'architecture Med Ali Tech", "Med Ali Tech Architecture Diagram"],

        "Med Ali Tech | حلول برمجية وتقنية": ["Med Ali Tech | Solutions logicielles et techniques", "Med Ali Tech | Clean Software & Tech Solutions"],
        "المشاريع | Med Ali Tech": ["Projets | Med Ali Tech", "Projects | Med Ali Tech"],
        "المدونة | Med Ali Tech": ["Blog | Med Ali Tech", "Blog | Med Ali Tech"],
        "الأدوات | Med Ali Tech": ["Outils | Med Ali Tech", "Tools | Med Ali Tech"],
        "التوثيق والمعمارية | Med Ali Tech": ["Documentation & Architecture | Med Ali Tech", "Documentation & Architecture | Med Ali Tech"],
        "من أنا | Med Ali Tech": ["À propos | Med Ali Tech", "About | Med Ali Tech"],
        "الخدمات والتواصل | Med Ali Tech": ["Services & Contact | Med Ali Tech", "Services & Contact | Med Ali Tech"],
        "الصفحة غير موجودة | Med Ali Tech": ["Page introuvable | Med Ali Tech", "Page Not Found | Med Ali Tech"],
        "بيئة تطوير Linux على Chromebook | Med Ali Tech": ["Environnement Linux sur Chromebook | Med Ali Tech", "Linux Environment on Chromebook | Med Ali Tech"],
        "أساسيات الأتمتة بـ Python | Med Ali Tech": ["Bases de l'automatisation Python | Med Ali Tech", "Python Automation Basics | Med Ali Tech"]
    };

    const dict = { fr: {}, en: {} };
    for (const [k, v] of Object.entries(T)) {
        dict.fr[k] = v[0];
        dict.en[k] = v[1];
    }

    let current = localStorage.getItem('mat-lang') || 'ar';
    if (!['ar', 'fr', 'en'].includes(current)) current = 'ar';
    const originalTitle = document.title;

    const SKIP = new Set(['SCRIPT', 'STYLE', 'CODE', 'PRE', 'TEXTAREA', 'SELECT', 'OPTION']);

    function walk(node, map) {
        if (node.nodeType === 3) {
            if (!node.__i18nOrig) node.__i18nOrig = node.nodeValue;
            const base = node.__i18nOrig;
            const trimmed = base.trim();
            if (map && trimmed && map[trimmed]) {
                node.nodeValue = base.replace(trimmed, map[trimmed]);
            } else {
                node.nodeValue = base;
            }
            return;
        }
        if (node.nodeType !== 1) return;
        if (SKIP.has(node.tagName) || node.hasAttribute('data-no-i18n')) return;

        ['alt', 'placeholder', 'title', 'aria-label'].forEach((attr) => {
            const val = node.getAttribute(attr);
            if (val === null) return;
            if (!node.__i18nAttrs) node.__i18nAttrs = {};
            if (!(attr in node.__i18nAttrs)) node.__i18nAttrs[attr] = val;
            const baseVal = node.__i18nAttrs[attr];
            const trimmed = baseVal.trim();
            if (map && map[trimmed]) {
                node.setAttribute(attr, baseVal.replace(trimmed, map[trimmed]));
            } else {
                node.setAttribute(attr, baseVal);
            }
        });

        for (const child of Array.from(node.childNodes)) walk(child, map);
    }

    function apply() {
        const map = current === 'ar' ? null : dict[current];
        document.documentElement.lang = current;
        document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
        walk(document.body, map);
        if (map && map[originalTitle.trim()]) {
            document.title = map[originalTitle.trim()];
        } else {
            document.title = originalTitle;
        }
        const sel = document.getElementById('lang-switcher');
        if (sel) sel.value = current;
    }

    function t(s) {
        if (current === 'ar') return s;
        return (dict[current] && dict[current][s]) || s;
    }

    function injectSwitcher() {
        const nav = document.querySelector('.navbar nav');
        if (!nav || document.getElementById('lang-switcher')) return;
        const sel = document.createElement('select');
        sel.id = 'lang-switcher';
        sel.className = 'lang-select';
        sel.setAttribute('data-no-i18n', '');
        sel.innerHTML = '<option value="ar">العربية</option><option value="fr">Français</option><option value="en">English</option>';
        sel.value = current;
        sel.addEventListener('change', () => {
            current = sel.value;
            localStorage.setItem('mat-lang', current);
            apply();
        });
        nav.appendChild(sel);
    }

    window.i18n = {
        t,
        apply,
        get lang() { return current; }
    };

    document.addEventListener('DOMContentLoaded', () => {
        injectSwitcher();
        apply();
    });
})();
