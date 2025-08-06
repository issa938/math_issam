class TranslationManager {
    constructor() {
        this.currentLanguage = 'fr';
        this.translations = {
            fr: {
                // Navigation
                'dashboard': 'Dashboard',
                'logout': 'Déconnexion',
                'login': 'Se connecter',
                'register': 'S\'inscrire',
                'language_toggle': '🇹🇳 العربية',
                
                // Hero Section
                'hero_title': 'Résolvez vos problèmes de mathématiques avec l\'IA',
                'hero_subtitle': 'Plateforme éducative complète pour les élèves tunisiens 🇹🇳',
                'hero_start_btn': '🚀 Commencer maintenant',
                'hero_learn_btn': '📚 En savoir plus',
                
                // Math Section
                'math_title': '🤖 Posez votre question mathématique',
                'input_placeholder': 'Entrez votre question mathématique :',
                'solve_btn': '🔥 Résoudre la Question',
                'text_btn': 'Texte',
                'image_btn': 'Image',
                'audio_btn': 'Audio',
                'pdf_btn': 'PDF',
                
                // Features
                'features_title': '🌟 Fonctionnalités de la plateforme',
                'ai_feature_title': '🤖 IA Avancée',
                'ai_feature_desc': 'Résolution automatique de tous types de problèmes mathématiques',
                'roles_feature_title': '👥 Multi-rôles',
                'roles_feature_desc': 'Élèves, Professeurs, Parents et Administrateurs',
                'coins_feature_title': '💰 Système de Coins',
                'coins_feature_desc': 'Paiement local tunisien et gestion des contenus',
                'lives_feature_title': '📺 Lives Intégrés',
                'lives_feature_desc': 'Streaming en direct avec chat et cadeaux virtuels',
                
                // Auth
                'email': 'Email',
                'password': 'Mot de passe',
                'confirm_password': 'Confirmer le mot de passe',
                'full_name': 'Nom complet',
                'role': 'Rôle',
                'student': 'Élève',
                'teacher': 'Professeur',
                'parent': 'Parent',
                'admin': 'Administrateur',
                'google_login': 'Continuer avec Google',
                'anonymous_login': 'Continuer anonymement',
                'no_account': 'Pas de compte ? S\'inscrire',
                'have_account': 'Déjà un compte ? Se connecter',
                
                // Dashboard
                'student_dashboard': 'Dashboard Élève',
                'teacher_dashboard': 'Dashboard Professeur',
                'parent_dashboard': 'Dashboard Parent',
                'admin_dashboard': 'Dashboard Administrateur',
                'home': 'Accueil',
                'ask_ai': 'Poser une question IA',
                'solve_problem': 'Résoudre un problème math',
                'free_courses': 'Cours gratuits',
                'access_content': 'Accéder aux contenus',
                'live_courses': 'Lives en cours',
                'join_live': 'Rejoindre un live',
                'buy_coins': 'Acheter des coins',
                'tunisian_payment': 'Paiement tunisien',
                'access': 'Accéder',
                'buy': 'Acheter',
                
                // Lives
                'live_title': 'Live de mathématiques',
                'live_status': 'EN DIRECT',
                'participants': 'participants',
                'end_live': 'Terminer',
                'camera': 'Caméra',
                'microphone': 'Micro',
                'share_screen': 'Partager écran',
                'chat': 'Chat',
                'gifts': 'Cadeaux',
                'send_gift': 'Envoyer un cadeau',
                'received_gifts': 'Cadeaux reçus',
                'applause': 'Applaudissements',
                'heart': 'Cœur',
                'star': 'Étoile',
                'trophy': 'Trophée',
                'coin': 'coin',
                'coins': 'coins',
                'type_message': 'Tapez votre message...',
                'send': 'Envoyer',
                
                // Coins
                'coins_count': 'Coins',
                'insufficient_coins': 'Coins insuffisants',
                'buy_more_coins': 'Achetez des coins pour continuer',
                'payment_phone': 'Payer par Téléphone (Tunisie)',
                'payment_card': 'Payer par Carte',
                'payment_cash': 'Paiement en Espèces (Simulation)',
                'purchase_successful': 'Paiement réussi !',
                'purchase_failed': 'Échec du paiement. Veuillez réessayer.',
                
                // Notifications
                'app_initialized': 'Application initialisée avec succès !',
                'login_successful': 'Connexion réussie !',
                'logout_successful': 'Déconnexion réussie !',
                'problem_solved': 'Problème résolu avec succès !',
                'live_started': 'Live démarré !',
                'live_ended': 'Live terminé !',
                'gift_sent': 'Cadeau envoyé !',
                'coins_added': 'coins ajoutés ! Total:',
                
                // Errors
                'error_login': 'Erreur de connexion',
                'error_solving': 'Erreur lors de la résolution',
                'error_empty_question': 'Veuillez entrer une question',
                'error_inappropriate': 'Langage inapproprié détecté',
                'error_phone_number': 'Partage de numéro de téléphone interdit',
                'error_shouting': 'Message en majuscules (cris) non autorisé'
            },
            ar: {
                // Navigation
                'dashboard': 'لوحة التحكم',
                'logout': 'تسجيل الخروج',
                'login': 'تسجيل الدخول',
                'register': 'إنشاء حساب',
                'language_toggle': '🇫🇷 Français',
                
                // Hero Section
                'hero_title': 'حل مسائل الرياضيات باستخدام الذكاء الاصطناعي',
                'hero_subtitle': 'منصة تعليمية شاملة للطلاب التونسيين 🇹🇳',
                'hero_start_btn': '🚀 ابدأ الآن',
                'hero_learn_btn': '📚 اعرف المزيد',
                
                // Math Section
                'math_title': '🤖 اطرح سؤالك في الرياضيات',
                'input_placeholder': 'أدخل سؤالك في الرياضيات:',
                'solve_btn': '🔥 حل المسألة',
                'text_btn': 'نص',
                'image_btn': 'صورة',
                'audio_btn': 'صوت',
                'pdf_btn': 'ملف PDF',
                
                // Features
                'features_title': '🌟 مميزات المنصة',
                'ai_feature_title': '🤖 ذكاء اصطناعي متقدم',
                'ai_feature_desc': 'حل تلقائي لجميع أنواع مسائل الرياضيات',
                'roles_feature_title': '👥 أدوار متعددة',
                'roles_feature_desc': 'طلاب، أساتذة، أولياء أمور ومديرين',
                'coins_feature_title': '💰 نظام العملات',
                'coins_feature_desc': 'دفع محلي تونسي وإدارة المحتويات',
                'lives_feature_title': '📺 بث مباشر متكامل',
                'lives_feature_desc': 'بث مباشر مع دردشة وهدايا افتراضية',
                
                // Auth
                'email': 'البريد الإلكتروني',
                'password': 'كلمة المرور',
                'confirm_password': 'تأكيد كلمة المرور',
                'full_name': 'الاسم الكامل',
                'role': 'الدور',
                'student': 'طالب',
                'teacher': 'أستاذ',
                'parent': 'ولي أمر',
                'admin': 'مدير',
                'google_login': 'متابعة مع جوجل',
                'anonymous_login': 'متابعة بدون حساب',
                'no_account': 'ليس لديك حساب؟ إنشاء حساب',
                'have_account': 'لديك حساب؟ تسجيل الدخول',
                
                // Dashboard
                'student_dashboard': 'لوحة تحكم الطالب',
                'teacher_dashboard': 'لوحة تحكم الأستاذ',
                'parent_dashboard': 'لوحة تحكم ولي الأمر',
                'admin_dashboard': 'لوحة تحكم المدير',
                'home': 'الرئيسية',
                'ask_ai': 'اسأل الذكاء الاصطناعي',
                'solve_problem': 'حل مسألة رياضيات',
                'free_courses': 'دروس مجانية',
                'access_content': 'الوصول للمحتويات',
                'live_courses': 'البث المباشر الجاري',
                'join_live': 'انضم للبث المباشر',
                'buy_coins': 'شراء العملات',
                'tunisian_payment': 'دفع تونسي',
                'access': 'الوصول',
                'buy': 'شراء',
                
                // Lives
                'live_title': 'بث مباشر للرياضيات',
                'live_status': 'مباشر',
                'participants': 'مشاركين',
                'end_live': 'إنهاء',
                'camera': 'الكاميرا',
                'microphone': 'الميكروفون',
                'share_screen': 'مشاركة الشاشة',
                'chat': 'الدردشة',
                'gifts': 'الهدايا',
                'send_gift': 'إرسال هدية',
                'received_gifts': 'الهدايا المستلمة',
                'applause': 'تصفيق',
                'heart': 'قلب',
                'star': 'نجمة',
                'trophy': 'كأس',
                'coin': 'عملة',
                'coins': 'عملات',
                'type_message': 'اكتب رسالتك...',
                'send': 'إرسال',
                
                // Coins
                'coins_count': 'العملات',
                'insufficient_coins': 'عملات غير كافية',
                'buy_more_coins': 'اشتر عملات للمتابعة',
                'payment_phone': 'الدفع بالهاتف (تونس)',
                'payment_card': 'الدفع بالبطاقة',
                'payment_cash': 'الدفع نقداً (محاكاة)',
                'purchase_successful': 'تم الدفع بنجاح!',
                'purchase_failed': 'فشل الدفع. يرجى المحاولة مرة أخرى.',
                
                // Notifications
                'app_initialized': 'تم تهيئة التطبيق بنجاح!',
                'login_successful': 'تم تسجيل الدخول بنجاح!',
                'logout_successful': 'تم تسجيل الخروج بنجاح!',
                'problem_solved': 'تم حل المسألة بنجاح!',
                'live_started': 'تم بدء البث المباشر!',
                'live_ended': 'تم إنهاء البث المباشر!',
                'gift_sent': 'تم إرسال الهدية!',
                'coins_added': 'عملات مضافة! المجموع:',
                
                // Errors
                'error_login': 'خطأ في تسجيل الدخول',
                'error_solving': 'خطأ أثناء الحل',
                'error_empty_question': 'يرجى إدخال سؤال',
                'error_inappropriate': 'تم اكتشاف لغة غير مناسبة',
                'error_phone_number': 'مشاركة رقم الهاتف ممنوعة',
                'error_shouting': 'الرسائل بالأحرف الكبيرة (الصراخ) غير مسموحة'
            }
        };
        this.init();
    }

    init() {
        console.log('🌍 Initialisation du système de traductions...');
        this.loadLanguagePreference();
        this.setupEventListeners();
    }

    setupEventListeners() {
        // Bouton de changement de langue
        document.getElementById('languageToggle')?.addEventListener('click', () => {
            this.toggleLanguage();
        });
    }

    loadLanguagePreference() {
        // Charger la préférence de langue depuis localStorage
        const savedLanguage = localStorage.getItem('preferredLanguage');
        if (savedLanguage && this.translations[savedLanguage]) {
            this.currentLanguage = savedLanguage;
        }
        
        this.applyTranslations();
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'fr' ? 'ar' : 'fr';
        localStorage.setItem('preferredLanguage', this.currentLanguage);
        this.applyTranslations();
        this.updateLanguageButton();
        this.updatePageDirection();
        
        // Notifier les autres composants du changement de langue
        this.notifyLanguageChange();
    }

    applyTranslations() {
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            const translation = this.getTranslation(key);
            if (translation) {
                if (element.tagName === 'INPUT' && element.type === 'text') {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });
    }

    getTranslation(key) {
        return this.translations[this.currentLanguage][key] || this.translations['fr'][key] || key;
    }

    updateLanguageButton() {
        const languageBtn = document.getElementById('languageToggle');
        if (languageBtn) {
            languageBtn.textContent = this.getTranslation('language_toggle');
        }
    }

    updatePageDirection() {
        const html = document.documentElement;
        if (this.currentLanguage === 'ar') {
            html.setAttribute('dir', 'rtl');
            html.setAttribute('lang', 'ar');
            document.body.style.fontFamily = 'Arial, sans-serif'; // Police compatible avec l'arabe
        } else {
            html.setAttribute('dir', 'ltr');
            html.setAttribute('lang', 'fr');
            document.body.style.fontFamily = 'Inter, system-ui, sans-serif';
        }
    }

    notifyLanguageChange() {
        // Notifier les autres gestionnaires du changement de langue
        const event = new CustomEvent('languageChanged', {
            detail: { language: this.currentLanguage }
        });
        window.dispatchEvent(event);
        
        // Mettre à jour les composants spécifiques
        this.updateCoinsManager();
        this.updateLivesManager();
        this.updateMathSolver();
    }

    updateCoinsManager() {
        if (window.coinsManager) {
            // Mettre à jour les textes du gestionnaire de coins
            window.coinsManager.updateLanguage(this.currentLanguage);
        }
    }

    updateLivesManager() {
        if (window.livesManager) {
            // Mettre à jour les textes du gestionnaire de lives
            window.livesManager.updateLanguage(this.currentLanguage);
        }
    }

    updateMathSolver() {
        if (window.mathApp) {
            // Mettre à jour les textes du solveur de maths
            window.mathApp.updateLanguage(this.currentLanguage);
        }
    }

    // Méthodes utilitaires pour les autres composants
    t(key) {
        return this.getTranslation(key);
    }

    getCurrentLanguage() {
        return this.currentLanguage;
    }

    isRTL() {
        return this.currentLanguage === 'ar';
    }

    // Formatage des nombres selon la langue
    formatNumber(number) {
        if (this.currentLanguage === 'ar') {
            // Utiliser les chiffres arabes-indiens
            return number.toString().replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
        }
        return number.toString();
    }

    // Formatage des dates selon la langue
    formatDate(date) {
        const options = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        
        if (this.currentLanguage === 'ar') {
            return new Intl.DateTimeFormat('ar-TN', options).format(date);
        } else {
            return new Intl.DateTimeFormat('fr-FR', options).format(date);
        }
    }

    // Ajouter des traductions dynamiquement
    addTranslations(newTranslations) {
        Object.keys(newTranslations).forEach(lang => {
            if (this.translations[lang]) {
                Object.assign(this.translations[lang], newTranslations[lang]);
            }
        });
    }

    // Traduire du contenu dynamique
    translateDynamicContent(content, context = {}) {
        // Remplacer les placeholders dans le contenu
        let translatedContent = content;
        Object.keys(context).forEach(key => {
            const placeholder = `{{${key}}}`;
            translatedContent = translatedContent.replace(
                new RegExp(placeholder, 'g'), 
                context[key]
            );
        });
        return translatedContent;
    }

    // Méthode pour traduire les messages de notification
    translateNotification(messageKey, type = 'info', context = {}) {
        const message = this.translateDynamicContent(this.getTranslation(messageKey), context);
        return { message, type };
    }

    // Méthode pour traduire les erreurs
    translateError(errorKey, context = {}) {
        return this.translateNotification(errorKey, 'error', context);
    }

    // Méthode pour traduire les succès
    translateSuccess(successKey, context = {}) {
        return this.translateNotification(successKey, 'success', context);
    }
}

// Initialiser le gestionnaire de traductions
window.translationManager = new TranslationManager();

// Écouter les changements de langue pour mettre à jour l'interface
window.addEventListener('languageChanged', (event) => {
    console.log('🌍 Langue changée vers:', event.detail.language);
    
    // Recharger les traductions pour tous les éléments
    setTimeout(() => {
        window.translationManager.applyTranslations();
    }, 100);
});

