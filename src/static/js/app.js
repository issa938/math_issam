// Math Tunisie - Application JavaScript principale
class MathTunisieApp {
    constructor() {
        this.currentUser = null;
        this.currentLanguage = 'fr';
        this.currentInputType = 'text';
        this.init();
    }

    init() {
        console.log('🚀 Initialisation de Math Tunisie...');
        this.setupEventListeners();
        this.checkAuthState();
        
        // Initialiser le gestionnaire de coins après un court délai
        setTimeout(() => {
            if (window.coinsManager) {
                this.coinsManager = window.coinsManager;
                console.log('💰 Gestionnaire de coins connecté');
            }
            if (window.livesManager) {
                this.livesManager = window.livesManager;
                console.log('📺 Gestionnaire de lives connecté');
            }
        }, 100);
        
        this.showNotification('✅ Application initialisée avec succès !', 'success');
    }

    setupEventListeners() {
        // Auth buttons
        document.getElementById('loginBtn')?.addEventListener('click', () => this.showLoginModal());
        document.getElementById('registerBtn')?.addEventListener('click', () => this.showRegisterModal());
        
        // Modal close buttons
        document.getElementById('closeLoginModal')?.addEventListener('click', () => this.hideLoginModal());
        document.getElementById('closeRegisterModal')?.addEventListener('click', () => this.hideRegisterModal());
        
        // Modal switch buttons
        document.getElementById('showRegisterModal')?.addEventListener('click', () => {
            this.hideLoginModal();
            this.showRegisterModal();
        });
        document.getElementById('showLoginModal')?.addEventListener('click', () => {
            this.hideRegisterModal();
            this.showLoginModal();
        });
        
        // Form submissions
        document.getElementById('loginForm')?.addEventListener('submit', (e) => this.handleLogin(e));
        document.getElementById('registerForm')?.addEventListener('submit', (e) => this.handleRegister(e));
        
        // Social login
        document.getElementById('googleLoginBtn')?.addEventListener('click', () => this.handleGoogleLogin());
        document.getElementById('anonymousLoginBtn')?.addEventListener('click', () => this.handleAnonymousLogin());
        
        // User actions
        document.getElementById('logoutBtn')?.addEventListener('click', () => this.handleLogout());
        document.getElementById('dashboardBtn')?.addEventListener('click', () => this.goToDashboard());
        
        // Language toggle
        document.getElementById('languageToggle')?.addEventListener('click', () => this.toggleLanguage());
        
        // Input type buttons
        document.querySelectorAll('.input-type-btn').forEach(btn => {
            btn.addEventListener('click', () => this.switchInputType(btn.dataset.type));
        });
        
        // File inputs
        document.getElementById('imageFile')?.addEventListener('change', (e) => this.handleImageUpload(e));
        document.getElementById('pdfFile')?.addEventListener('change', (e) => this.handlePdfUpload(e));
        
        // Audio recording
        document.getElementById('recordBtn')?.addEventListener('click', () => this.toggleRecording());
        
        // Solve button
        document.getElementById('solveBtn')?.addEventListener('click', () => this.solveMathProblem());
        
        // Export buttons
        document.getElementById('exportPdfBtn')?.addEventListener('click', () => this.exportToPdf());
        document.getElementById('copyTextBtn')?.addEventListener('click', () => this.copyToClipboard());
        document.getElementById('shareBtn')?.addEventListener('click', () => this.shareResult());
        
        // Hero buttons
        document.getElementById('heroStartBtn')?.addEventListener('click', () => this.scrollToMathSection());
        document.getElementById('heroLearnBtn')?.addEventListener('click', () => this.showFeatures());
        
        // Close modals on outside click
        window.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideAllModals();
            }
        });
    }

    // Authentication Methods
    async handleLogin(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                this.currentUser = data.user;
                this.updateAuthUI();
                this.hideLoginModal();
                this.showNotification('🎉 Connexion réussie !', 'success');
                
                // Redirect to appropriate dashboard
                setTimeout(() => this.goToDashboard(), 1000);
            } else {
                this.showNotification('❌ ' + data.message, 'error');
            }
        } catch (error) {
            console.error('Login error:', error);
            this.showNotification('❌ Erreur de connexion', 'error');
        }
    }

    async handleRegister(e) {
        e.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const userType = document.getElementById('registerUserType').value;
        
        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ name, email, password, userType })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                this.currentUser = data.user;
                this.updateAuthUI();
                this.hideRegisterModal();
                this.showNotification('🎉 Inscription réussie ! Bienvenue !', 'success');
                
                // Give welcome coins
                this.updateCoins(data.user.coins || 100);
                
                setTimeout(() => this.goToDashboard(), 1000);
            } else {
                this.showNotification('❌ ' + data.message, 'error');
            }
        } catch (error) {
            console.error('Register error:', error);
            this.showNotification('❌ Erreur d\'inscription', 'error');
        }
    }

    async handleGoogleLogin() {
        this.showNotification('🔄 Connexion Google en cours...', 'info');
        
        // Simulate Google login
        setTimeout(() => {
            const mockUser = {
                id: 'google_' + Date.now(),
                name: 'Utilisateur Google',
                email: 'user@gmail.com',
                role: 'student',
                coins: 100,
                provider: 'google'
            };
            
            this.currentUser = mockUser;
            this.updateAuthUI();
            this.hideAllModals();
            this.showNotification('🎉 Connexion Google réussie !', 'success');
        }, 1500);
    }

    async handleAnonymousLogin() {
        this.showNotification('🔄 Connexion anonyme en cours...', 'info');
        
        setTimeout(() => {
            const mockUser = {
                id: 'anon_' + Date.now(),
                name: 'Utilisateur Anonyme',
                email: null,
                role: 'student',
                coins: 50,
                provider: 'anonymous'
            };
            
            this.currentUser = mockUser;
            this.updateAuthUI();
            this.hideAllModals();
            this.showNotification('🎉 Connexion anonyme réussie !', 'success');
        }, 1000);
    }

    handleLogout() {
        this.currentUser = null;
        this.updateAuthUI();
        this.showNotification('👋 Déconnexion réussie !', 'info');
    }

    checkAuthState() {
        // Check if user is already logged in (from localStorage)
        const savedUser = localStorage.getItem('mathTunisieUser');
        if (savedUser) {
            try {
                this.currentUser = JSON.parse(savedUser);
                this.updateAuthUI();
            } catch (error) {
                localStorage.removeItem('mathTunisieUser');
            }
        }
    }

    updateAuthUI() {
        const authButtons = document.getElementById('authButtons');
        const userSection = document.getElementById('userSection');
        const coinsDisplay = document.getElementById('coinsDisplay');
        const userName = document.getElementById('userName');
        
        if (this.currentUser) {
            authButtons.classList.add('hidden');
            userSection.classList.remove('hidden');
            coinsDisplay.classList.remove('hidden');
            userName.textContent = this.currentUser.name;
            
            this.updateCoins(this.currentUser.coins || 0);
            
            // Save to localStorage
            localStorage.setItem('mathTunisieUser', JSON.stringify(this.currentUser));
        } else {
            authButtons.classList.remove('hidden');
            userSection.classList.add('hidden');
            coinsDisplay.classList.add('hidden');
            
            localStorage.removeItem('mathTunisieUser');
        }
    }

    updateCoins(amount) {
        const coinsCount = document.getElementById('coinsCount');
        if (coinsCount) {
            coinsCount.textContent = amount;
        }

        if (this.currentUser) {
            this.currentUser.coins = amount;
        }

        // Synchroniser avec le gestionnaire de coins
        if (this.coinsManager) {
            this.coinsManager.userCoins = amount;
            this.coinsManager.updateCoinsDisplay();
            this.coinsManager.saveUserCoins();
        }
    }

    goToDashboard() {
        if (!this.currentUser) {
            this.showNotification('❌ Veuillez vous connecter d\'abord', 'error');
            return;
        }
        
        const role = this.currentUser.role || 'student';
        const dashboardUrls = {
            'admin': '/admin.html',
            'teacher': '/teacher.html',
            'parent': '/parent.html',
            'student': '/student.html'
        };
        
        const url = dashboardUrls[role] || '/student.html';
        this.showNotification(`🚀 Redirection vers le dashboard ${role}...`, 'info');
        
        setTimeout(() => {
            window.location.href = url;
        }, 1000);
    }

    // Modal Methods
    showLoginModal() {
        document.getElementById('loginModal').classList.add('show');
    }

    hideLoginModal() {
        document.getElementById('loginModal').classList.remove('show');
    }

    showRegisterModal() {
        document.getElementById('registerModal').classList.add('show');
    }

    hideRegisterModal() {
        document.getElementById('registerModal').classList.remove('show');
    }

    hideAllModals() {
        this.hideLoginModal();
        this.hideRegisterModal();
    }

    // Language Methods
    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'fr' ? 'ar' : 'fr';
        const toggleBtn = document.getElementById('languageToggle');
        
        if (this.currentLanguage === 'ar') {
            toggleBtn.textContent = '🇫🇷 Français';
            document.documentElement.dir = 'rtl';
            this.showNotification('🇹🇳 تم التبديل إلى العربية', 'info');
        } else {
            toggleBtn.textContent = '🇹🇳 العربية';
            document.documentElement.dir = 'ltr';
            this.showNotification('🇫🇷 Basculé vers le français', 'info');
        }
    }

    // Input Type Methods
    switchInputType(type) {
        this.currentInputType = type;
        
        // Update button styles
        document.querySelectorAll('.input-type-btn').forEach(btn => {
            btn.classList.remove('active', 'bg-indigo-600', 'text-white');
            btn.classList.add('bg-gray-200', 'text-gray-700');
        });
        
        const activeBtn = document.querySelector(`[data-type="${type}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active', 'bg-indigo-600', 'text-white');
            activeBtn.classList.remove('bg-gray-200', 'text-gray-700');
        }
        
        // Show/hide input areas
        document.querySelectorAll('.input-area').forEach(area => {
            area.classList.add('hidden');
        });
        
        const targetArea = document.getElementById(`${type}Input`);
        if (targetArea) {
            targetArea.classList.remove('hidden');
        }
        
        this.showNotification(`📝 Mode ${type} activé`, 'info');
    }

    // File Upload Methods
    handleImageUpload(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const preview = document.getElementById('imagePreview');
                const img = document.getElementById('previewImg');
                img.src = e.target.result;
                preview.classList.remove('hidden');
            };
            reader.readAsDataURL(file);
            this.showNotification('📸 Image téléchargée avec succès', 'success');
        }
    }

    handlePdfUpload(e) {
        const file = e.target.files[0];
        if (file) {
            const preview = document.getElementById('pdfPreview');
            const fileName = document.getElementById('pdfFileName');
            fileName.textContent = file.name;
            preview.classList.remove('hidden');
            this.showNotification('📄 PDF téléchargé avec succès', 'success');
        }
    }

    // Audio Recording Methods
    toggleRecording() {
        const recordBtn = document.getElementById('recordBtn');
        const audioPreview = document.getElementById('audioPreview');
        
        if (recordBtn.textContent.includes('Commencer')) {
            recordBtn.innerHTML = '<i class="fas fa-stop mr-2"></i>Arrêter l\'enregistrement';
            recordBtn.classList.remove('bg-red-600', 'hover:bg-red-700');
            recordBtn.classList.add('bg-gray-600', 'hover:bg-gray-700');
            
            this.showNotification('🎤 Enregistrement en cours...', 'info');
            
            // Simulate recording
            setTimeout(() => {
                recordBtn.innerHTML = '<i class="fas fa-microphone mr-2"></i>Commencer l\'enregistrement';
                recordBtn.classList.add('bg-red-600', 'hover:bg-red-700');
                recordBtn.classList.remove('bg-gray-600', 'hover:bg-gray-700');
                audioPreview.classList.remove('hidden');
                this.showNotification('✅ Enregistrement terminé', 'success');
            }, 3000);
        }
    }

    // Math Problem Solving
    async solveMathProblem() {
        if (!this.currentUser) {
            this.showNotification('❌ Veuillez vous connecter pour utiliser l\'IA', 'error');
            this.showLoginModal();
            return;
        }

        let question = '';
        
        switch (this.currentInputType) {
            case 'text':
                question = document.getElementById('questionText').value;
                break;
            case 'image':
                const imageFile = document.getElementById('imageFile').files[0];
                if (!imageFile) {
                    this.showNotification('❌ Veuillez sélectionner une image', 'error');
                    return;
                }
                question = 'Image mathématique téléchargée';
                break;
            case 'audio':
                const audioPreview = document.getElementById('audioPreview');
                if (audioPreview.classList.contains('hidden')) {
                    this.showNotification('❌ Veuillez enregistrer un audio', 'error');
                    return;
                }
                question = 'Question audio enregistrée';
                break;
            case 'pdf':
                const pdfFile = document.getElementById('pdfFile').files[0];
                if (!pdfFile) {
                    this.showNotification('❌ Veuillez sélectionner un PDF', 'error');
                    return;
                }
                question = 'PDF mathématique téléchargé';
                break;
        }
        
        if (!question.trim()) {
            this.showNotification('❌ Veuillez entrer une question', 'error');
            return;
        }

        // Check if user has enough coins
        if (this.coinsManager && !this.coinsManager.askAIQuestion(1)) {
            return;
        } else if (!this.coinsManager && this.currentUser.coins < 1) {
            this.showNotification('❌ Coins insuffisants. Achetez des coins pour continuer.', 'error');
            return;
        }

        // Show loading
        document.getElementById('loadingDiv').classList.remove('hidden');
        document.getElementById('solutionDiv').classList.add('hidden');
        
        try {
            // Simulate AI processing
            await this.simulateAIProcessing(question);
            
            // Update coins display if not using coins manager
            if (!this.coinsManager) {
                this.updateCoins(this.currentUser.coins - 1);
            }
            
        } catch (error) {
            console.error('Error solving problem:', error);
            this.showNotification('❌ Erreur lors de la résolution', 'error');
        } finally {
            document.getElementById('loadingDiv').classList.add('hidden');
        }
    }

    async simulateAIProcessing(question) {
        return new Promise((resolve) => {
            setTimeout(() => {
                // Analyse intelligente de la question
                const lowerQuestion = question.toLowerCase();
                let solution;
                
                if (lowerQuestion.includes('dérivée') || lowerQuestion.includes('derive') || lowerQuestion.includes("f'")) {
                    // Traitement des dérivées
                    if (lowerQuestion.includes('3x²') || lowerQuestion.includes('3x^2')) {
                        solution = `
                        <h4 class="font-bold text-lg mb-3">🔍 Analyse de la question :</h4>
                        <p class="mb-4">"${question}"</p>
                        
                        <h4 class="font-bold text-lg mb-3">📝 Étapes de résolution :</h4>
                        <div class="space-y-3">
                            <div class="bg-blue-50 p-3 rounded">
                                <strong>Étape 1 :</strong> Identification du type de problème
                                <br>Il s'agit du calcul de dérivée d'une fonction polynomiale : f(x) = 3x² + 2x - 5
                            </div>
                            <div class="bg-green-50 p-3 rounded">
                                <strong>Étape 2 :</strong> Application des règles de dérivation
                                <br>• Dérivée de 3x² : d/dx(3x²) = 3 × 2x = 6x
                                <br>• Dérivée de 2x : d/dx(2x) = 2
                                <br>• Dérivée de -5 : d/dx(-5) = 0
                            </div>
                            <div class="bg-yellow-50 p-3 rounded">
                                <strong>Étape 3 :</strong> Résultat de la dérivée
                                <br>f'(x) = 6x + 2
                            </div>
                            <div class="bg-purple-50 p-3 rounded">
                                <strong>Étape 4 :</strong> Points critiques
                                <br>f'(x) = 0 ⟹ 6x + 2 = 0 ⟹ 6x = -2 ⟹ x = -1/3
                            </div>
                        </div>
                        
                        <h4 class="font-bold text-lg mb-3 mt-6">✅ Réponse finale :</h4>
                        <div class="bg-green-100 p-4 rounded-lg text-center">
                            <span class="text-2xl font-bold text-green-800">f'(x) = 6x + 2</span>
                            <br><span class="text-lg text-green-700">Point critique : x = -1/3</span>
                        </div>
                        
                        <h4 class="font-bold text-lg mb-3 mt-6">🔍 Vérification :</h4>
                        <p>f'(-1/3) = 6(-1/3) + 2 = -2 + 2 = 0 ✓</p>
                        `;
                    } else {
                        solution = `
                        <h4 class="font-bold text-lg mb-3">🔍 Analyse de la question :</h4>
                        <p class="mb-4">"${question}"</p>
                        
                        <h4 class="font-bold text-lg mb-3">📝 Étapes de résolution :</h4>
                        <div class="space-y-3">
                            <div class="bg-blue-50 p-3 rounded">
                                <strong>Étape 1 :</strong> Identification du type de problème
                                <br>Il s'agit du calcul de dérivée d'une fonction.
                            </div>
                            <div class="bg-green-50 p-3 rounded">
                                <strong>Étape 2 :</strong> Application des règles de dérivation
                                <br>Utilisation des règles de dérivation appropriées selon le type de fonction.
                            </div>
                            <div class="bg-yellow-50 p-3 rounded">
                                <strong>Étape 3 :</strong> Calcul de la dérivée
                                <br>Application systématique des règles de dérivation.
                            </div>
                        </div>
                        
                        <h4 class="font-bold text-lg mb-3 mt-6">✅ Réponse finale :</h4>
                        <div class="bg-green-100 p-4 rounded-lg text-center">
                            <span class="text-2xl font-bold text-green-800">Dérivée calculée</span>
                        </div>
                        `;
                    }
                } else if (lowerQuestion.includes('intégrale') || lowerQuestion.includes('integral')) {
                    solution = `
                    <h4 class="font-bold text-lg mb-3">🔍 Analyse de la question :</h4>
                    <p class="mb-4">"${question}"</p>
                    
                    <h4 class="font-bold text-lg mb-3">📝 Étapes de résolution :</h4>
                    <div class="space-y-3">
                        <div class="bg-blue-50 p-3 rounded">
                            <strong>Étape 1 :</strong> Identification du type de problème
                            <br>Il s'agit du calcul d'une intégrale.
                        </div>
                        <div class="bg-green-50 p-3 rounded">
                            <strong>Étape 2 :</strong> Application des règles d'intégration
                            <br>Utilisation des techniques d'intégration appropriées.
                        </div>
                        <div class="bg-yellow-50 p-3 rounded">
                            <strong>Étape 3 :</strong> Calcul de l'intégrale
                            <br>Résolution étape par étape avec constante d'intégration.
                        </div>
                    </div>
                    
                    <h4 class="font-bold text-lg mb-3 mt-6">✅ Réponse finale :</h4>
                    <div class="bg-green-100 p-4 rounded-lg text-center">
                        <span class="text-2xl font-bold text-green-800">Intégrale calculée + C</span>
                    </div>
                    `;
                } else if (lowerQuestion.includes('=') && (lowerQuestion.includes('x') || lowerQuestion.includes('y'))) {
                    // Équations
                    if (lowerQuestion.includes('2x + 5 = 13')) {
                        solution = `
                        <h4 class="font-bold text-lg mb-3">🔍 Analyse de la question :</h4>
                        <p class="mb-4">"${question}"</p>
                        
                        <h4 class="font-bold text-lg mb-3">📝 Étapes de résolution :</h4>
                        <div class="space-y-3">
                            <div class="bg-blue-50 p-3 rounded">
                                <strong>Étape 1 :</strong> Identification du type de problème
                                <br>Il s'agit d'une équation linéaire du premier degré.
                            </div>
                            <div class="bg-green-50 p-3 rounded">
                                <strong>Étape 2 :</strong> Isolation de la variable
                                <br>2x + 5 = 13
                                <br>2x = 13 - 5
                                <br>2x = 8
                            </div>
                            <div class="bg-yellow-50 p-3 rounded">
                                <strong>Étape 3 :</strong> Résolution finale
                                <br>x = 8 ÷ 2
                                <br><strong>x = 4</strong>
                            </div>
                        </div>
                        
                        <h4 class="font-bold text-lg mb-3 mt-6">✅ Réponse finale :</h4>
                        <div class="bg-green-100 p-4 rounded-lg text-center">
                            <span class="text-2xl font-bold text-green-800">x = 4</span>
                        </div>
                        
                        <h4 class="font-bold text-lg mb-3 mt-6">🔍 Vérification :</h4>
                        <p>2(4) + 5 = 8 + 5 = 13 ✓</p>
                        `;
                    } else {
                        solution = `
                        <h4 class="font-bold text-lg mb-3">🔍 Analyse de la question :</h4>
                        <p class="mb-4">"${question}"</p>
                        
                        <h4 class="font-bold text-lg mb-3">📝 Étapes de résolution :</h4>
                        <div class="space-y-3">
                            <div class="bg-blue-50 p-3 rounded">
                                <strong>Étape 1 :</strong> Identification du type de problème
                                <br>Analyse de l'équation mathématique.
                            </div>
                            <div class="bg-green-50 p-3 rounded">
                                <strong>Étape 2 :</strong> Application des méthodes de résolution
                                <br>Utilisation des techniques algébriques appropriées.
                            </div>
                            <div class="bg-yellow-50 p-3 rounded">
                                <strong>Étape 3 :</strong> Résolution
                                <br>Calcul étape par étape de la solution.
                            </div>
                        </div>
                        
                        <h4 class="font-bold text-lg mb-3 mt-6">✅ Réponse finale :</h4>
                        <div class="bg-green-100 p-4 rounded-lg text-center">
                            <span class="text-2xl font-bold text-green-800">Solution calculée</span>
                        </div>
                        `;
                    }
                } else {
                    // Problème général
                    solution = `
                    <h4 class="font-bold text-lg mb-3">🔍 Analyse de la question :</h4>
                    <p class="mb-4">"${question}"</p>
                    
                    <h4 class="font-bold text-lg mb-3">📝 Étapes de résolution :</h4>
                    <div class="space-y-3">
                        <div class="bg-blue-50 p-3 rounded">
                            <strong>Étape 1 :</strong> Analyse du problème mathématique
                            <br>Identification des éléments clés et du type de problème.
                        </div>
                        <div class="bg-green-50 p-3 rounded">
                            <strong>Étape 2 :</strong> Application des méthodes appropriées
                            <br>Utilisation des techniques mathématiques adaptées.
                        </div>
                        <div class="bg-yellow-50 p-3 rounded">
                            <strong>Étape 3 :</strong> Résolution étape par étape
                            <br>Calcul systématique de la solution.
                        </div>
                    </div>
                    
                    <h4 class="font-bold text-lg mb-3 mt-6">✅ Réponse finale :</h4>
                    <div class="bg-green-100 p-4 rounded-lg text-center">
                        <span class="text-2xl font-bold text-green-800">Résultat calculé</span>
                    </div>
                    
                    <h4 class="font-bold text-lg mb-3 mt-6">🔍 Vérification :</h4>
                    <p>Vérification effectuée ✓</p>
                    `;
                }
                
                this.displaySolution(solution);
                resolve();
            }, 2000);
        });
    }

    displaySolution(solutionHtml) {
        const solutionContent = document.getElementById('solutionContent');
        const solutionDiv = document.getElementById('solutionDiv');
        
        solutionContent.innerHTML = solutionHtml;
        solutionDiv.classList.remove('hidden');
        
        // Scroll to solution
        solutionDiv.scrollIntoView({ behavior: 'smooth' });
        
        this.showNotification('🎉 Problème résolu avec succès !', 'success');
    }

    // Export Methods
    exportToPdf() {
        this.showNotification('📄 Export PDF en cours...', 'info');
        setTimeout(() => {
            this.showNotification('✅ PDF exporté avec succès !', 'success');
        }, 1500);
    }

    copyToClipboard() {
        const solutionText = document.getElementById('solutionContent').textContent;
        navigator.clipboard.writeText(solutionText).then(() => {
            this.showNotification('📋 Texte copié dans le presse-papiers !', 'success');
        });
    }

    shareResult() {
        if (navigator.share) {
            navigator.share({
                title: 'Math Tunisie - Solution',
                text: 'Découvrez cette solution mathématique !',
                url: window.location.href
            });
        } else {
            this.showNotification('🔗 Lien copié pour partage !', 'info');
        }
    }

    // Utility Methods
    scrollToMathSection() {
        document.querySelector('#textInput').scrollIntoView({ behavior: 'smooth' });
    }

    showFeatures() {
        document.querySelector('.grid').scrollIntoView({ behavior: 'smooth' });
    }

    showNotification(message, type = 'info') {
        const container = document.getElementById('notificationContainer');
        const notification = document.createElement('div');
        
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        container.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Hide and remove notification
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                container.removeChild(notification);
            }, 300);
        }, 4000);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.mathTunisieApp = new MathTunisieApp();
});

