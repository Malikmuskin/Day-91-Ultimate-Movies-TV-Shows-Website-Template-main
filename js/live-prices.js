// Live Trading Prices Script
// This script updates prices with simulated real-time data

class LivePricesUpdater {
    constructor() {
        this.prices = {
            'eur-usd': { value: 1.0856, volatility: 0.005 },
            'gbp-usd': { value: 1.2743, volatility: 0.006 },
            'usd-jpy': { value: 149.85, volatility: 0.007 },
            'gold-price': { value: 2450.50, volatility: 0.015 },
            'silver-price': { value: 29.85, volatility: 0.02 },
            'oil-price': { value: 78.45, volatility: 0.018 },
            'btc-price': { value: 43250.00, volatility: 0.03 },
            'eth-price': { value: 2285.75, volatility: 0.028 },
            'xrp-price': { value: 2.45, volatility: 0.035 }
        };
        
        this.previousPrices = { ...this.prices };
    }

    // Generate random price movement
    generatePriceChange(currentPrice, volatility) {
        const changePercent = (Math.random() - 0.5) * volatility;
        const change = currentPrice * changePercent;
        return currentPrice + change;
    }

    // Format price based on currency
    formatPrice(price, id) {
        if (id.includes('price')) {
            return price.toFixed(2);
        } else if (id === 'usd-jpy') {
            return price.toFixed(2);
        } else {
            return price.toFixed(4);
        }
    }

    // Calculate percentage change
    calculateChange(newPrice, oldPrice) {
        return ((newPrice - oldPrice) / oldPrice * 100).toFixed(2);
    }

    // Update a single price
    updatePrice(id) {
        const priceData = this.prices[id];
        const oldPrice = priceData.value;
        const newPrice = this.generatePriceChange(oldPrice, priceData.volatility);
        const changePercent = this.calculateChange(newPrice, oldPrice);
        
        priceData.value = newPrice;
        
        // Update DOM
        const priceElement = document.getElementById(id);
        if (priceElement) {
            priceElement.textContent = this.formatPrice(newPrice, id);
            priceElement.parentElement.style.animation = 'none';
            setTimeout(() => {
                priceElement.parentElement.style.animation = 'priceFlash 0.6s ease';
            }, 10);
        }
        
        // Update change indicator
        const changeElement = priceElement?.parentElement?.querySelector('.change');
        if (changeElement) {
            changeElement.textContent = (changePercent > 0 ? '+' : '') + changePercent + '%';
            changeElement.className = 'change ' + (changePercent > 0 ? 'up' : 'down');
        }
    }

    // Update all prices
    updateAllPrices() {
        Object.keys(this.prices).forEach(id => {
            this.updatePrice(id);
        });
    }

    // Start continuous updates
    start(interval = 3000) {
        this.updateAllPrices();
        setInterval(() => this.updateAllPrices(), interval);
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    const updater = new LivePricesUpdater();
    updater.start(3000); // Update every 3 seconds
});

// Add CSS animation for price flash effect
const style = document.createElement('style');
style.textContent = `
    @keyframes priceFlash {
        0% { background-color: rgba(4, 165, 228, 0.2); }
        100% { background-color: transparent; }
    }
    
    .price-data {
        transition: all 0.3s ease;
    }
`;
document.head.appendChild(style);
