// js/MealIdeasWidget.js
import UIComponent from './UIComponent.js';

const MEAL_IDEAS = {
    breakfast: [
        { name: "🥣 Овсяная каша с ягодами", desc: "Полезный завтрак для энергии на весь день" },
        { name: "🍳 Яичница с авокадо", desc: "Белковый завтрак с полезными жирами" },
        { name: "🥞 Сырники со сметаной", desc: "Классический русский завтрак" },
        { name: "🥑 Тосты с лососем", desc: "Изысканный и быстрый завтрак" }
    ],
    lunch: [
        { name: "🥗 Греческий салат", desc: "Свежий и лёгкий обед" },
        { name: "🍲 Борщ со сметаной", desc: "Сытный традиционный суп" },
        { name: "🍝 Паста Карбонара", desc: "Итальянская классика" },
        { name: "🥘 Суп-пюре из тыквы", desc: "Нежный и согревающий суп" }
    ],
    dinner: [
        { name: "🍣 Роллы домашние", desc: "Вечер японской кухни" },
        { name: "🍗 Запечённая курица с овощами", desc: "Полезный ужин для всей семьи" },
        { name: "🐟 Лосось на пару", desc: "Лёгкий и полезный ужин" },
        { name: "🍛 Карри с рисом", desc: "Ароматное блюдо с восточными нотками" }
    ]
};

export default class MealIdeasWidget extends UIComponent {
    #currentMeal = 'breakfast';

    constructor(id) {
        super(id);
        this.type = 'mealideas';     
        this.dashboard = null;   
    }
    
    render(container) {
        const element = document.createElement('div');
        element.className = 'widget mealideas-widget';
        element.innerHTML = `
            <div class="widget-header">
                <h3>🍳 Идеи на день</h3>
                <button class="delete-btn">✖️</button>
            </div>
            <div class="widget-content">
                <div class="meal-tabs">
                    <button class="meal-tab ${this.#currentMeal === 'breakfast' ? 'active' : ''}" data-meal="breakfast">🌅 Завтрак</button>
                    <button class="meal-tab ${this.#currentMeal === 'lunch' ? 'active' : ''}" data-meal="lunch">☀️ Обед</button>
                    <button class="meal-tab ${this.#currentMeal === 'dinner' ? 'active' : ''}" data-meal="dinner">🌙 Ужин</button>
                </div>
                <div id="mealIdeaContainer"></div>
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
        element.querySelectorAll('.meal-tab').forEach(tab => {
            tab.addEventListener('click', (e) => {
                this.#currentMeal = e.target.dataset.meal;
                this.#updateTabs();
                this.#renderIdea();
            });
        });
        
        this.#renderIdea();
    }
    
    #updateTabs() {
        const element = this.getElement();
        element.querySelectorAll('.meal-tab').forEach(tab => {
            if (tab.dataset.meal === this.#currentMeal) {
                tab.classList.add('active');
            } else {
                tab.classList.remove('active');
            }
        });
    }
    
    #renderIdea() {
        const ideas = MEAL_IDEAS[this.#currentMeal];
        const randomIdea = ideas[Math.floor(Math.random() * ideas.length)];
        const container = this.getElement().querySelector('#mealIdeaContainer');
        
        container.innerHTML = `
            <div class="meal-idea-card">
                <div class="meal-idea-icon">${randomIdea.name.charAt(0)}</div>
                <div class="meal-idea-title">${this.escapeHtml(randomIdea.name)}</div>
                <div class="meal-idea-desc">${this.escapeHtml(randomIdea.desc)}</div>
                <button class="refresh-idea">🎲 Другая идея</button>
            </div>
        `;
        
        container.querySelector('.refresh-idea').addEventListener('click', () => this.#renderIdea());
    }
}