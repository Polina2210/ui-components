// js/SeasonalWidget.js
import UIComponent from './UIComponent.js';

const SEASONAL_PRODUCTS = {
    winter: { name: "❄️ Зима", products: ["🍊 Мандарины", "🍋 Лимоны", "🥔 Картофель", "🥕 Морковь", "🧅 Лук", "🍎 Яблоки", "🥬 Капуста", "🍊 Хурма"] },
    spring: { name: "🌸 Весна", products: ["🥬 Шпинат", "🌿 Щавель", "🥒 Огурцы", "🍓 Клубника", "🌱 Редис", "🥑 Авокадо", "🍋 Лимон", "🥚 Яйца"] },
    summer: { name: "☀️ Лето", products: ["🍅 Помидоры", "🍑 Персики", "🍉 Арбуз", "🍓 Вишня", "🍆 Баклажаны", "🫑 Перец", "🌽 Кукуруза", "🍇 Виноград"] },
    autumn: { name: "🍂 Осень", products: ["🎃 Тыква", "🍎 Яблоки", "🍐 Груши", "🥔 Картофель", "🍄 Грибы", "🥕 Морковь", "🌰 Грецкие орехи", "🍊 Апельсины"] }
};

export default class SeasonalWidget extends UIComponent {
    constructor(id) {
        super(id);
        this.type = 'seasonal';   
        this.dashboard = null;
    }
    
    render(container) {
        const element = document.createElement('div');
        element.className = 'widget seasonal-widget';
        
        const currentSeason = this.#getCurrentSeason();
        const seasonData = SEASONAL_PRODUCTS[currentSeason];
        
        element.innerHTML = `
            <div class="widget-header">
                <h3>🌿 Сезонные продукты</h3>
                <button class="delete-btn">✖️</button>
            </div>
            <div class="widget-content">
                <div class="season-badge">${seasonData.name}</div>
                <div class="seasonal-list">
                    ${seasonData.products.map(p => `<div class="seasonal-item">${p}</div>`).join('')}
                </div>
                <p style="margin-top: 16px; font-size: 0.75rem; color: #888; text-align: center;">
                    🛒 Выбирайте сезонные продукты — они полезнее и доступнее!
                </p>
            </div>
        `;
        
        this.setElement(element);
        container.appendChild(element);
        
        element.querySelector('.delete-btn').addEventListener('click', () => {
            if (this.dashboard) {
                this.dashboard.removeWidget(this, this.type);
            } else {
                this.destroy();
            }
        });
    }
    
    #getCurrentSeason() {
        const month = new Date().getMonth();
        if (month >= 11 || month <= 1) return 'winter';
        if (month >= 2 && month <= 4) return 'spring';
        if (month >= 5 && month <= 7) return 'summer';
        return 'autumn';
    }
}