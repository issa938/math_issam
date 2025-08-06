class CoinsManager {
    constructor() {
        this.userCoins = 0;
        this.transactionHistory = [];
        this.coinPrices = {
            '10': { price: 5, currency: 'TND' },
            '50': { price: 20, currency: 'TND' },
            '100': { price: 35, currency: 'TND' },
            '250': { price: 80, currency: 'TND' },
            '500': { price: 150, currency: 'TND' }
        };
        this.init();
    }

    init() {
        console.log('💰 Initialisation du système de coins...');
        this.loadUserCoins();
        this.setupEventListeners();
        this.updateCoinsDisplay();
    }

    setupEventListeners() {
        // Boutons d'achat de coins
        document.querySelectorAll('.buy-coins-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const amount = e.target.dataset.amount;
                this.showPurchaseModal(amount);
            });
        });

        // Boutons de paiement
        document.getElementById('payByPhoneBtn')?.addEventListener('click', () => this.payByPhone());
        document.getElementById('payByCardBtn')?.addEventListener('click', () => this.payByCard());
        document.getElementById('payByCashBtn')?.addEventListener('click', () => this.payByCash());

        // Fermer les modales
        document.getElementById('closePurchaseModal')?.addEventListener('click', () => this.hidePurchaseModal());
        document.getElementById('closePaymentModal')?.addEventListener('click', () => this.hidePaymentModal());

        // Historique des transactions
        document.getElementById('showHistoryBtn')?.addEventListener('click', () => this.showTransactionHistory());
    }

    loadUserCoins() {
        // Charger les coins depuis localStorage ou API
        const savedCoins = localStorage.getItem('userCoins');
        this.userCoins = savedCoins ? parseInt(savedCoins) : 50; // 50 coins de départ

        const savedHistory = localStorage.getItem('transactionHistory');
        this.transactionHistory = savedHistory ? JSON.parse(savedHistory) : [];
    }

    saveUserCoins() {
        localStorage.setItem('userCoins', this.userCoins.toString());
        localStorage.setItem('transactionHistory', JSON.stringify(this.transactionHistory));
    }

    updateCoinsDisplay() {
        const coinsElements = document.querySelectorAll('.coins-count');
        coinsElements.forEach(element => {
            element.textContent = this.userCoins;
        });

        // Mettre à jour l'affichage principal
        const mainCoinsDisplay = document.getElementById('coinsCount');
        if (mainCoinsDisplay) {
            mainCoinsDisplay.textContent = this.userCoins;
        }
    }

    addCoins(amount, reason = 'Achat') {
        this.userCoins += amount;
        this.addTransaction(amount, 'credit', reason);
        this.updateCoinsDisplay();
        this.saveUserCoins();
        
        this.showNotification(`✅ +${amount} coins ajoutés ! Total: ${this.userCoins}`, 'success');
    }

    deductCoins(amount, reason = 'Utilisation') {
        if (this.userCoins >= amount) {
            this.userCoins -= amount;
            this.addTransaction(amount, 'debit', reason);
            this.updateCoinsDisplay();
            this.saveUserCoins();
            return true;
        } else {
            this.showNotification('❌ Coins insuffisants !', 'error');
            return false;
        }
    }

    addTransaction(amount, type, reason) {
        const transaction = {
            id: Date.now(),
            amount: amount,
            type: type, // 'credit' ou 'debit'
            reason: reason,
            timestamp: new Date().toISOString(),
            balance: this.userCoins
        };
        
        this.transactionHistory.unshift(transaction);
        
        // Garder seulement les 100 dernières transactions
        if (this.transactionHistory.length > 100) {
            this.transactionHistory = this.transactionHistory.slice(0, 100);
        }
    }

    showPurchaseModal(amount) {
        const modal = document.getElementById('purchaseModal');
        if (!modal) {
            this.createPurchaseModal();
        }

        const price = this.coinPrices[amount];
        if (!price) return;

        document.getElementById('coinAmount').textContent = amount;
        document.getElementById('coinPrice').textContent = `${price.price} ${price.currency}`;
        document.getElementById('purchaseModal').dataset.amount = amount;
        document.getElementById('purchaseModal').classList.remove('hidden');
    }

    hidePurchaseModal() {
        document.getElementById('purchaseModal')?.classList.add('hidden');
    }

    hidePaymentModal() {
        document.getElementById('paymentModal')?.classList.add('hidden');
    }

    createPurchaseModal() {
        const modalHTML = `
        <div id="purchaseModal" class="modal fixed inset-0 bg-black bg-opacity-50 hidden z-50 flex items-center justify-center">
            <div class="bg-white rounded-lg p-6 max-w-md w-full mx-4">
                <div class="flex justify-between items-center mb-4">
                    <h3 class="text-xl font-bold">💰 Acheter des Coins</h3>
                    <button id="closePurchaseModal" class="text-gray-500 hover:text-gray-700">✕</button>
                </div>
                
                <div class="text-center mb-6">
                    <div class="text-3xl font-bold text-blue-600 mb-2">
                        <span id="coinAmount">0</span> Coins
                    </div>
                    <div class="text-xl text-gray-600">
                        Prix: <span id="coinPrice">0 TND</span>
                    </div>
                </div>

                <div class="space-y-3">
                    <button id="payByPhoneBtn" class="w-full bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 transition-colors">
                        📱 Payer par Téléphone (Tunisie)
                    </button>
                    <button id="payByCardBtn" class="w-full bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition-colors">
                        💳 Payer par Carte
                    </button>
                    <button id="payByCashBtn" class="w-full bg-orange-500 text-white py-3 px-4 rounded-lg hover:bg-orange-600 transition-colors">
                        💵 Paiement en Espèces (Simulation)
                    </button>
                </div>
            </div>
        </div>`;

        document.body.insertAdjacentHTML('beforeend', modalHTML);
        this.setupEventListeners();
    }

    async payByPhone() {
        const modal = document.getElementById('purchaseModal');
        const amount = parseInt(modal.dataset.amount);
        const price = this.coinPrices[amount];

        this.hidePurchaseModal();
        this.showNotification('📱 Redirection vers le paiement par téléphone...', 'info');

        // Simuler le paiement par téléphone tunisien
        setTimeout(() => {
            this.simulatePayment(amount, 'Paiement par téléphone');
        }, 2000);
    }

    async payByCard() {
        const modal = document.getElementById('purchaseModal');
        const amount = parseInt(modal.dataset.amount);

        this.hidePurchaseModal();
        this.showNotification('💳 Redirection vers le paiement par carte...', 'info');

        // Simuler le paiement par carte
        setTimeout(() => {
            this.simulatePayment(amount, 'Paiement par carte');
        }, 2000);
    }

    async payByCash() {
        const modal = document.getElementById('purchaseModal');
        const amount = parseInt(modal.dataset.amount);

        this.hidePurchaseModal();
        this.showNotification('💵 Simulation du paiement en espèces...', 'info');

        // Simuler le paiement en espèces
        setTimeout(() => {
            this.simulatePayment(amount, 'Paiement en espèces (simulation)');
        }, 1000);
    }

    simulatePayment(amount, method) {
        // Simuler un paiement réussi
        const success = Math.random() > 0.1; // 90% de chance de succès

        if (success) {
            this.addCoins(amount, method);
            this.showNotification(`✅ Paiement réussi ! ${amount} coins ajoutés.`, 'success');
        } else {
            this.showNotification('❌ Échec du paiement. Veuillez réessayer.', 'error');
        }
    }

    showTransactionHistory() {
        const historyHTML = this.generateHistoryHTML();
        
        // Créer ou mettre à jour la modale d'historique
        let historyModal = document.getElementById('historyModal');
        if (!historyModal) {
            const modalHTML = `
            <div id="historyModal" class="modal fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center">
                <div class="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-96 overflow-y-auto">
                    <div class="flex justify-between items-center mb-4">
                        <h3 class="text-xl font-bold">📊 Historique des Transactions</h3>
                        <button id="closeHistoryModal" class="text-gray-500 hover:text-gray-700">✕</button>
                    </div>
                    <div id="historyContent"></div>
                </div>
            </div>`;
            
            document.body.insertAdjacentHTML('beforeend', modalHTML);
            document.getElementById('closeHistoryModal').addEventListener('click', () => {
                document.getElementById('historyModal').classList.add('hidden');
            });
        }

        document.getElementById('historyContent').innerHTML = historyHTML;
        document.getElementById('historyModal').classList.remove('hidden');
    }

    generateHistoryHTML() {
        if (this.transactionHistory.length === 0) {
            return '<p class="text-gray-500 text-center">Aucune transaction pour le moment.</p>';
        }

        let html = '<div class="space-y-2">';
        
        this.transactionHistory.forEach(transaction => {
            const date = new Date(transaction.timestamp).toLocaleString('fr-FR');
            const icon = transaction.type === 'credit' ? '➕' : '➖';
            const colorClass = transaction.type === 'credit' ? 'text-green-600' : 'text-red-600';
            
            html += `
            <div class="flex justify-between items-center p-3 bg-gray-50 rounded">
                <div>
                    <div class="font-medium">${icon} ${transaction.reason}</div>
                    <div class="text-sm text-gray-500">${date}</div>
                </div>
                <div class="text-right">
                    <div class="font-bold ${colorClass}">
                        ${transaction.type === 'credit' ? '+' : '-'}${transaction.amount} coins
                    </div>
                    <div class="text-sm text-gray-500">Solde: ${transaction.balance}</div>
                </div>
            </div>`;
        });
        
        html += '</div>';
        return html;
    }

    // Méthodes pour utiliser les coins dans différentes parties du site
    purchaseContent(contentId, price) {
        if (this.deductCoins(price, `Achat contenu #${contentId}`)) {
            this.showNotification(`✅ Contenu débloqué ! -${price} coins`, 'success');
            return true;
        }
        return false;
    }

    sendGiftInLive(recipientId, giftType, price) {
        if (this.deductCoins(price, `Cadeau ${giftType} en live`)) {
            this.showNotification(`🎁 Cadeau envoyé ! -${price} coins`, 'success');
            return true;
        }
        return false;
    }

    askAIQuestion(price = 1) {
        if (this.deductCoins(price, 'Question IA')) {
            return true;
        }
        return false;
    }

    showNotification(message, type = 'info') {
        // Utiliser le système de notification existant
        if (window.mathApp && window.mathApp.showNotification) {
            window.mathApp.showNotification(message, type);
        } else {
            console.log(`[${type.toUpperCase()}] ${message}`);
        }
    }

    // Méthodes pour l'administration
    getCoinsStatistics() {
        const totalTransactions = this.transactionHistory.length;
        const totalSpent = this.transactionHistory
            .filter(t => t.type === 'debit')
            .reduce((sum, t) => sum + t.amount, 0);
        const totalEarned = this.transactionHistory
            .filter(t => t.type === 'credit')
            .reduce((sum, t) => sum + t.amount, 0);

        return {
            currentBalance: this.userCoins,
            totalTransactions,
            totalSpent,
            totalEarned,
            history: this.transactionHistory
        };
    }
}

// Initialiser le gestionnaire de coins
window.coinsManager = new CoinsManager();

