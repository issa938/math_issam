class LivesManager {
    constructor() {
        this.currentLive = null;
        this.isStreaming = false;
        this.participants = [];
        this.chatMessages = [];
        this.gifts = [];
        this.moderationAlerts = [];
        this.bannedWords = ['insulte', 'idiot', 'stupide', 'nul', 'débile'];
        this.phoneNumberRegex = /(\+216|00216|216)?\s?[2-9]\d{7}/g;
        this.init();
    }

    init() {
        console.log('📺 Initialisation du système de lives...');
        this.setupEventListeners();
        this.loadLiveData();
    }

    setupEventListeners() {
        // Boutons de gestion des lives
        document.getElementById('startLiveBtn')?.addEventListener('click', () => this.requestLive());
        document.getElementById('joinLiveBtn')?.addEventListener('click', () => this.joinLive());
        document.getElementById('endLiveBtn')?.addEventListener('click', () => this.endLive());

        // Chat
        document.getElementById('sendChatBtn')?.addEventListener('click', () => this.sendChatMessage());
        document.getElementById('chatInput')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendChatMessage();
        });

        // Cadeaux
        document.querySelectorAll('.gift-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const giftType = e.target.dataset.gift;
                const price = parseInt(e.target.dataset.price);
                this.sendGift(giftType, price);
            });
        });

        // Modération admin
        document.getElementById('muteUserBtn')?.addEventListener('click', () => this.muteUser());
        document.getElementById('banUserBtn')?.addEventListener('click', () => this.banUser());
        document.getElementById('endLiveAdminBtn')?.addEventListener('click', () => this.endLiveAdmin());
    }

    loadLiveData() {
        // Charger les données des lives depuis localStorage ou API
        const savedLives = localStorage.getItem('activeLives');
        this.activeLives = savedLives ? JSON.parse(savedLives) : [];
        
        this.updateLivesDisplay();
    }

    saveLiveData() {
        localStorage.setItem('activeLives', JSON.stringify(this.activeLives));
    }

    async requestLive() {
        // Vérifier si l'utilisateur est professeur
        if (!this.isTeacher()) {
            this.showNotification('❌ Seuls les professeurs peuvent demander un live', 'error');
            return;
        }

        const liveData = {
            id: Date.now(),
            title: document.getElementById('liveTitle')?.value || 'Live de mathématiques',
            description: document.getElementById('liveDescription')?.value || 'Session de révision',
            teacherId: this.getCurrentUserId(),
            teacherName: this.getCurrentUserName(),
            status: 'pending',
            requestedAt: new Date().toISOString(),
            scheduledFor: document.getElementById('liveSchedule')?.value || new Date().toISOString()
        };

        // Simuler l'envoi de la demande à l'admin
        this.showNotification('📋 Demande de live envoyée à l\'administration', 'info');
        
        // Ajouter à la liste des demandes
        this.addLiveRequest(liveData);
        
        // Simuler l'approbation automatique pour la démo
        setTimeout(() => {
            this.approveLive(liveData.id);
        }, 3000);
    }

    addLiveRequest(liveData) {
        const requests = JSON.parse(localStorage.getItem('liveRequests') || '[]');
        requests.push(liveData);
        localStorage.setItem('liveRequests', JSON.stringify(requests));
    }

    approveLive(liveId) {
        const requests = JSON.parse(localStorage.getItem('liveRequests') || '[]');
        const liveIndex = requests.findIndex(live => live.id === liveId);
        
        if (liveIndex !== -1) {
            requests[liveIndex].status = 'approved';
            localStorage.setItem('liveRequests', JSON.stringify(requests));
            
            this.showNotification('✅ Votre live a été approuvé ! Vous pouvez maintenant le démarrer.', 'success');
            this.updateLivesDisplay();
        }
    }

    async startLive(liveId) {
        const requests = JSON.parse(localStorage.getItem('liveRequests') || '[]');
        const liveData = requests.find(live => live.id === liveId && live.status === 'approved');
        
        if (!liveData) {
            this.showNotification('❌ Live non trouvé ou non approuvé', 'error');
            return;
        }

        this.currentLive = {
            ...liveData,
            status: 'live',
            startedAt: new Date().toISOString(),
            participants: [],
            chatMessages: [],
            gifts: []
        };

        this.isStreaming = true;
        this.showNotification('🔴 Live démarré !', 'success');
        this.showLiveInterface();
        this.startModerationSystem();
    }

    showLiveInterface() {
        // Créer l'interface de live si elle n'existe pas
        if (!document.getElementById('liveInterface')) {
            this.createLiveInterface();
        }

        document.getElementById('liveInterface').classList.remove('hidden');
        this.updateLiveInfo();
    }

    createLiveInterface() {
        const liveHTML = `
        <div id="liveInterface" class="fixed inset-0 bg-black bg-opacity-90 z-50 hidden">
            <div class="flex h-full">
                <!-- Zone vidéo principale -->
                <div class="flex-1 flex flex-col">
                    <div class="bg-red-600 text-white p-2 flex justify-between items-center">
                        <div class="flex items-center space-x-2">
                            <div class="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                            <span class="font-bold">🔴 EN DIRECT</span>
                            <span id="liveTitle">Live de mathématiques</span>
                        </div>
                        <div class="flex items-center space-x-4">
                            <span id="participantCount">0 participants</span>
                            <button id="endLiveBtn" class="bg-red-800 px-3 py-1 rounded hover:bg-red-900">
                                Terminer
                            </button>
                        </div>
                    </div>
                    
                    <!-- Zone vidéo simulée -->
                    <div class="flex-1 bg-gray-900 flex items-center justify-center">
                        <div class="text-center text-white">
                            <div class="text-6xl mb-4">📹</div>
                            <h3 class="text-2xl font-bold mb-2">Caméra du professeur</h3>
                            <p class="text-gray-300">Streaming en cours...</p>
                            <div class="mt-4 flex justify-center space-x-4">
                                <button class="bg-blue-600 px-4 py-2 rounded hover:bg-blue-700">
                                    🎤 Micro
                                </button>
                                <button class="bg-green-600 px-4 py-2 rounded hover:bg-green-700">
                                    📹 Caméra
                                </button>
                                <button class="bg-purple-600 px-4 py-2 rounded hover:bg-purple-700">
                                    🖥️ Partager écran
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Chat et cadeaux -->
                <div class="w-80 bg-white flex flex-col">
                    <!-- Onglets -->
                    <div class="flex border-b">
                        <button id="chatTab" class="flex-1 py-2 px-4 bg-blue-500 text-white font-medium">
                            💬 Chat
                        </button>
                        <button id="giftsTab" class="flex-1 py-2 px-4 bg-gray-200 text-gray-700 font-medium">
                            🎁 Cadeaux
                        </button>
                    </div>

                    <!-- Zone chat -->
                    <div id="chatArea" class="flex-1 flex flex-col">
                        <div id="chatMessages" class="flex-1 overflow-y-auto p-4 space-y-2 max-h-96">
                            <!-- Messages du chat -->
                        </div>
                        
                        <div class="p-4 border-t">
                            <div class="flex space-x-2">
                                <input id="chatInput" type="text" placeholder="Tapez votre message..." 
                                       class="flex-1 border rounded px-3 py-2 text-sm">
                                <button id="sendChatBtn" class="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                                    Envoyer
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Zone cadeaux -->
                    <div id="giftsArea" class="flex-1 flex-col hidden">
                        <div class="p-4">
                            <h4 class="font-bold mb-3">🎁 Envoyer un cadeau</h4>
                            <div class="grid grid-cols-2 gap-2">
                                <button class="gift-btn bg-yellow-400 p-3 rounded text-center hover:bg-yellow-500" 
                                        data-gift="applause" data-price="1">
                                    👏<br>Applaudissements<br>1 coin
                                </button>
                                <button class="gift-btn bg-red-400 p-3 rounded text-center hover:bg-red-500" 
                                        data-gift="heart" data-price="2">
                                    ❤️<br>Cœur<br>2 coins
                                </button>
                                <button class="gift-btn bg-green-400 p-3 rounded text-center hover:bg-green-500" 
                                        data-gift="star" data-price="5">
                                    ⭐<br>Étoile<br>5 coins
                                </button>
                                <button class="gift-btn bg-purple-400 p-3 rounded text-center hover:bg-purple-500" 
                                        data-gift="trophy" data-price="10">
                                    🏆<br>Trophée<br>10 coins
                                </button>
                            </div>
                        </div>
                        
                        <div class="p-4 border-t">
                            <h4 class="font-bold mb-2">🎁 Cadeaux reçus</h4>
                            <div id="receivedGifts" class="space-y-1 max-h-32 overflow-y-auto">
                                <!-- Liste des cadeaux reçus -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', liveHTML);
        this.setupLiveEventListeners();
    }

    setupLiveEventListeners() {
        // Onglets
        document.getElementById('chatTab')?.addEventListener('click', () => this.showChatTab());
        document.getElementById('giftsTab')?.addEventListener('click', () => this.showGiftsTab());

        // Cadeaux
        document.querySelectorAll('.gift-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const giftType = e.target.dataset.gift;
                const price = parseInt(e.target.dataset.price);
                this.sendGift(giftType, price);
            });
        });

        // Chat
        document.getElementById('sendChatBtn')?.addEventListener('click', () => this.sendChatMessage());
        document.getElementById('chatInput')?.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.sendChatMessage();
        });

        // Terminer live
        document.getElementById('endLiveBtn')?.addEventListener('click', () => this.endLive());
    }

    showChatTab() {
        document.getElementById('chatTab').className = 'flex-1 py-2 px-4 bg-blue-500 text-white font-medium';
        document.getElementById('giftsTab').className = 'flex-1 py-2 px-4 bg-gray-200 text-gray-700 font-medium';
        document.getElementById('chatArea').classList.remove('hidden');
        document.getElementById('giftsArea').classList.add('hidden');
    }

    showGiftsTab() {
        document.getElementById('chatTab').className = 'flex-1 py-2 px-4 bg-gray-200 text-gray-700 font-medium';
        document.getElementById('giftsTab').className = 'flex-1 py-2 px-4 bg-blue-500 text-white font-medium';
        document.getElementById('chatArea').classList.add('hidden');
        document.getElementById('giftsArea').classList.remove('hidden');
    }

    sendChatMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message) return;

        // Vérification de modération
        const moderationResult = this.moderateMessage(message);
        if (!moderationResult.allowed) {
            this.showNotification(`❌ Message bloqué: ${moderationResult.reason}`, 'error');
            this.addModerationAlert(moderationResult);
            return;
        }

        const chatMessage = {
            id: Date.now(),
            userId: this.getCurrentUserId(),
            userName: this.getCurrentUserName(),
            message: message,
            timestamp: new Date().toISOString(),
            type: 'message'
        };

        this.addChatMessage(chatMessage);
        input.value = '';
    }

    moderateMessage(message) {
        const lowerMessage = message.toLowerCase();
        
        // Vérifier les mots interdits
        for (const word of this.bannedWords) {
            if (lowerMessage.includes(word)) {
                return {
                    allowed: false,
                    reason: 'Langage inapproprié détecté',
                    type: 'inappropriate_language',
                    content: word
                };
            }
        }

        // Vérifier les numéros de téléphone
        if (this.phoneNumberRegex.test(message)) {
            return {
                allowed: false,
                reason: 'Partage de numéro de téléphone interdit',
                type: 'phone_number',
                content: message.match(this.phoneNumberRegex)[0]
            };
        }

        // Vérifier les messages en majuscules (cris)
        if (message.length > 10 && message === message.toUpperCase()) {
            return {
                allowed: false,
                reason: 'Message en majuscules (cris) non autorisé',
                type: 'shouting',
                content: message
            };
        }

        return { allowed: true };
    }

    addModerationAlert(moderationResult) {
        const alert = {
            id: Date.now(),
            userId: this.getCurrentUserId(),
            userName: this.getCurrentUserName(),
            type: moderationResult.type,
            reason: moderationResult.reason,
            content: moderationResult.content,
            timestamp: new Date().toISOString(),
            liveId: this.currentLive?.id
        };

        this.moderationAlerts.push(alert);
        
        // Notifier l'admin
        this.notifyAdmin(alert);
        
        // Sauvegarder
        localStorage.setItem('moderationAlerts', JSON.stringify(this.moderationAlerts));
    }

    notifyAdmin(alert) {
        // Simuler une notification admin
        console.log('🚨 ALERTE MODÉRATION:', alert);
        
        // Dans un vrai système, ceci enverrait une notification en temps réel à l'admin
        if (window.adminNotifications) {
            window.adminNotifications.push(alert);
        }
    }

    addChatMessage(message) {
        this.chatMessages.push(message);
        
        const chatContainer = document.getElementById('chatMessages');
        if (chatContainer) {
            const messageElement = this.createMessageElement(message);
            chatContainer.appendChild(messageElement);
            chatContainer.scrollTop = chatContainer.scrollHeight;
        }
    }

    createMessageElement(message) {
        const div = document.createElement('div');
        div.className = 'chat-message p-2 rounded bg-gray-50';
        
        const time = new Date(message.timestamp).toLocaleTimeString('fr-FR', {
            hour: '2-digit',
            minute: '2-digit'
        });
        
        div.innerHTML = `
            <div class="flex justify-between items-start">
                <div class="flex-1">
                    <div class="font-medium text-sm text-blue-600">${message.userName}</div>
                    <div class="text-gray-800">${message.message}</div>
                </div>
                <div class="text-xs text-gray-500 ml-2">${time}</div>
            </div>
        `;
        
        return div;
    }

    sendGift(giftType, price) {
        // Vérifier si l'utilisateur a assez de coins
        if (window.coinsManager && !window.coinsManager.sendGiftInLive(this.currentLive?.teacherId, giftType, price)) {
            return;
        }

        const gift = {
            id: Date.now(),
            type: giftType,
            price: price,
            senderId: this.getCurrentUserId(),
            senderName: this.getCurrentUserName(),
            receiverId: this.currentLive?.teacherId,
            timestamp: new Date().toISOString()
        };

        this.addGift(gift);
        this.showGiftAnimation(giftType);
    }

    addGift(gift) {
        this.gifts.push(gift);
        
        // Ajouter au chat comme message spécial
        const giftMessage = {
            id: Date.now(),
            userId: gift.senderId,
            userName: gift.senderName,
            message: `a envoyé un cadeau ${this.getGiftEmoji(gift.type)}`,
            timestamp: gift.timestamp,
            type: 'gift'
        };
        
        this.addChatMessage(giftMessage);
        
        // Mettre à jour la liste des cadeaux reçus
        this.updateReceivedGifts();
    }

    getGiftEmoji(giftType) {
        const emojis = {
            'applause': '👏',
            'heart': '❤️',
            'star': '⭐',
            'trophy': '🏆'
        };
        return emojis[giftType] || '🎁';
    }

    showGiftAnimation(giftType) {
        // Créer une animation de cadeau
        const emoji = this.getGiftEmoji(giftType);
        const animation = document.createElement('div');
        animation.className = 'fixed text-6xl animate-bounce z-50';
        animation.style.left = '50%';
        animation.style.top = '50%';
        animation.style.transform = 'translate(-50%, -50%)';
        animation.textContent = emoji;
        
        document.body.appendChild(animation);
        
        setTimeout(() => {
            animation.remove();
        }, 2000);
    }

    updateReceivedGifts() {
        const container = document.getElementById('receivedGifts');
        if (!container) return;
        
        container.innerHTML = '';
        
        this.gifts.slice(-10).reverse().forEach(gift => {
            const giftElement = document.createElement('div');
            giftElement.className = 'flex justify-between items-center text-sm';
            giftElement.innerHTML = `
                <span>${this.getGiftEmoji(gift.type)} ${gift.senderName}</span>
                <span class="text-green-600">+${gift.price} coins</span>
            `;
            container.appendChild(giftElement);
        });
    }

    endLive() {
        if (!this.currentLive) return;
        
        this.isStreaming = false;
        this.currentLive.endedAt = new Date().toISOString();
        this.currentLive.status = 'ended';
        
        // Calculer les statistiques
        const stats = this.calculateLiveStats();
        
        this.showNotification(`✅ Live terminé ! ${stats.totalGifts} cadeaux reçus, ${stats.totalRevenue} coins gagnés`, 'success');
        
        // Fermer l'interface
        document.getElementById('liveInterface')?.classList.add('hidden');
        
        // Sauvegarder les données
        this.saveLiveData();
        
        this.currentLive = null;
    }

    calculateLiveStats() {
        const totalGifts = this.gifts.length;
        const totalRevenue = this.gifts.reduce((sum, gift) => sum + gift.price, 0);
        const totalMessages = this.chatMessages.length;
        const duration = this.currentLive ? 
            (new Date() - new Date(this.currentLive.startedAt)) / 1000 / 60 : 0; // en minutes
        
        return {
            totalGifts,
            totalRevenue,
            totalMessages,
            duration: Math.round(duration)
        };
    }

    joinLive(liveId) {
        // Simuler rejoindre un live
        this.showNotification('📺 Connexion au live...', 'info');
        
        setTimeout(() => {
            this.showNotification('✅ Connecté au live !', 'success');
            this.showLiveInterface();
            
            // Ajouter des messages de démonstration
            this.addDemoMessages();
        }, 1000);
    }

    addDemoMessages() {
        const demoMessages = [
            { userName: 'Ahmed', message: 'Bonjour professeur !' },
            { userName: 'Fatma', message: 'Merci pour ce cours' },
            { userName: 'Mohamed', message: 'Pouvez-vous répéter la dernière partie ?' }
        ];
        
        demoMessages.forEach((msg, index) => {
            setTimeout(() => {
                const message = {
                    id: Date.now() + index,
                    userId: `user_${index}`,
                    userName: msg.userName,
                    message: msg.message,
                    timestamp: new Date().toISOString(),
                    type: 'message'
                };
                this.addChatMessage(message);
            }, (index + 1) * 1000);
        });
    }

    updateLivesDisplay() {
        // Mettre à jour l'affichage des lives dans les dashboards
        this.updateTeacherLives();
        this.updateStudentLives();
        this.updateAdminLives();
    }

    updateTeacherLives() {
        // Mettre à jour la section lives du dashboard professeur
        const container = document.getElementById('teacherLivesContainer');
        if (!container) return;
        
        const requests = JSON.parse(localStorage.getItem('liveRequests') || '[]');
        const userRequests = requests.filter(live => live.teacherId === this.getCurrentUserId());
        
        container.innerHTML = userRequests.map(live => `
            <div class="bg-white p-4 rounded-lg border">
                <h4 class="font-bold">${live.title}</h4>
                <p class="text-sm text-gray-600">${live.description}</p>
                <div class="mt-2 flex justify-between items-center">
                    <span class="px-2 py-1 rounded text-xs ${this.getStatusColor(live.status)}">
                        ${this.getStatusText(live.status)}
                    </span>
                    ${live.status === 'approved' ? 
                        `<button onclick="livesManager.startLive(${live.id})" class="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">
                            🔴 Démarrer
                        </button>` : ''
                    }
                </div>
            </div>
        `).join('');
    }

    updateStudentLives() {
        // Mettre à jour la section lives du dashboard étudiant
        const container = document.getElementById('studentLivesContainer');
        if (!container) return;
        
        const activeLives = JSON.parse(localStorage.getItem('liveRequests') || '[]')
            .filter(live => live.status === 'live');
        
        container.innerHTML = activeLives.map(live => `
            <div class="bg-white p-4 rounded-lg border">
                <div class="flex items-center space-x-2 mb-2">
                    <div class="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                    <span class="font-bold text-red-500">EN DIRECT</span>
                </div>
                <h4 class="font-bold">${live.title}</h4>
                <p class="text-sm text-gray-600">Par ${live.teacherName}</p>
                <button onclick="livesManager.joinLive(${live.id})" class="mt-2 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    📺 Rejoindre
                </button>
            </div>
        `).join('');
    }

    updateAdminLives() {
        // Mettre à jour la section lives du dashboard admin
        const container = document.getElementById('adminLivesContainer');
        if (!container) return;
        
        const requests = JSON.parse(localStorage.getItem('liveRequests') || '[]');
        
        container.innerHTML = requests.map(live => `
            <div class="bg-white p-4 rounded-lg border">
                <h4 class="font-bold">${live.title}</h4>
                <p class="text-sm text-gray-600">Par ${live.teacherName}</p>
                <div class="mt-2 flex justify-between items-center">
                    <span class="px-2 py-1 rounded text-xs ${this.getStatusColor(live.status)}">
                        ${this.getStatusText(live.status)}
                    </span>
                    <div class="space-x-2">
                        ${live.status === 'pending' ? 
                            `<button onclick="livesManager.approveLive(${live.id})" class="bg-green-500 text-white px-3 py-1 rounded text-sm hover:bg-green-600">
                                ✅ Approuver
                            </button>
                            <button onclick="livesManager.rejectLive(${live.id})" class="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600">
                                ❌ Rejeter
                            </button>` : ''
                        }
                        ${live.status === 'live' ? 
                            `<button onclick="livesManager.endLiveAdmin(${live.id})" class="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700">
                                🛑 Arrêter
                            </button>` : ''
                        }
                    </div>
                </div>
            </div>
        `).join('');
    }

    getStatusColor(status) {
        const colors = {
            'pending': 'bg-yellow-100 text-yellow-800',
            'approved': 'bg-green-100 text-green-800',
            'live': 'bg-red-100 text-red-800',
            'ended': 'bg-gray-100 text-gray-800',
            'rejected': 'bg-red-100 text-red-800'
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    }

    getStatusText(status) {
        const texts = {
            'pending': 'En attente',
            'approved': 'Approuvé',
            'live': 'En direct',
            'ended': 'Terminé',
            'rejected': 'Rejeté'
        };
        return texts[status] || 'Inconnu';
    }

    // Méthodes utilitaires
    isTeacher() {
        return this.getCurrentUserRole() === 'teacher';
    }

    getCurrentUserId() {
        return window.mathApp?.currentUser?.id || 'user_' + Date.now();
    }

    getCurrentUserName() {
        return window.mathApp?.currentUser?.name || 'Utilisateur Anonyme';
    }

    getCurrentUserRole() {
        return window.mathApp?.currentUser?.role || 'student';
    }

    showNotification(message, type = 'info') {
        if (window.mathApp && window.mathApp.showNotification) {
            window.mathApp.showNotification(message, type);
        } else {
            console.log(`[${type.toUpperCase()}] ${message}`);
        }
    }

    startModerationSystem() {
        console.log('🛡️ Système de modération activé pour le live');
        
        // Simuler la surveillance automatique
        this.moderationInterval = setInterval(() => {
            this.checkForViolations();
        }, 5000);
    }

    checkForViolations() {
        // Simuler la détection automatique de violations
        if (Math.random() < 0.1) { // 10% de chance de détecter quelque chose
            const violations = [
                'Langage inapproprié détecté dans le chat',
                'Partage de numéro de téléphone détecté',
                'Messages répétitifs détectés (spam)'
            ];
            
            const violation = violations[Math.floor(Math.random() * violations.length)];
            this.addModerationAlert({
                type: 'auto_detection',
                reason: violation,
                content: 'Détection automatique'
            });
        }
    }

    endLiveAdmin(liveId) {
        // Fonction admin pour arrêter un live
        this.showNotification('🛑 Live arrêté par l\'administration', 'warning');
        this.endLive();
    }

    rejectLive(liveId) {
        const requests = JSON.parse(localStorage.getItem('liveRequests') || '[]');
        const liveIndex = requests.findIndex(live => live.id === liveId);
        
        if (liveIndex !== -1) {
            requests[liveIndex].status = 'rejected';
            localStorage.setItem('liveRequests', JSON.stringify(requests));
            
            this.showNotification('❌ Live rejeté', 'error');
            this.updateLivesDisplay();
        }
    }
}

// Initialiser le gestionnaire de lives
window.livesManager = new LivesManager();

