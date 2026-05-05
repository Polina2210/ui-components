// js/RandomRecipeWidget.js (упрощённая версия — без перевода)
import UIComponent from './UIComponent.js';

export default class RandomRecipeWidget extends UIComponent {
    constructor(id) {
        super(id);
        this.type = 'recipe';
        this.dashboard = null;
    }
    
    async render(container) {
        const element = document.createElement('div');
        element.className = 'widget recipe-widget';
        element.innerHTML = `
            <div class="widget-header">
                <h3>🍽️ Случайный рецепт</h3>
                <button class="delete-btn">✖️</button>
            </div>
            <div class="widget-content">
                <div class="loading">⏳ Загрузка рецепта...</div>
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
        
        await this.#fetchRecipe();
    }
    
    async #fetchRecipe() {
        const content = this.getElement().querySelector('.widget-content');
        
        try {
            const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
            const data = await response.json();
            const meal = data.meals[0];
            
            const ingredients = [];
            for (let i = 1; i <= 20; i++) {
                const ingredient = meal[`strIngredient${i}`];
                const measure = meal[`strMeasure${i}`];
                if (ingredient && ingredient.trim()) {
                    ingredients.push(`${measure} ${ingredient}`.trim());
                }
            }
            
            content.innerHTML = `
                <div class="recipe-category">🍴 ${this.escapeHtml(meal.strCategory || 'Блюдо')}</div>
                <h3 class="recipe-name">${this.escapeHtml(meal.strMeal)}</h3>
                <div class="recipe-ingredients">
                    <h4>📝 Ингредиенты:</h4>
                    <ul>${ingredients.map(ing => `<li>${this.escapeHtml(ing)}</li>`).join('')}</ul>
                </div>
                <div class="recipe-instructions">
                    <h4>👩‍🍳 Приготовление:</h4>
                    <p>${this.escapeHtml(meal.strInstructions.substring(0, 600))}</p>
                </div>
                <button class="refresh-recipe">🎲 Другой рецепт</button>
            `;
            
            content.querySelector('.refresh-recipe').addEventListener('click', () => this.#fetchRecipe());
        } catch (error) {
            content.innerHTML = `<div class="error">❌ Ошибка загрузки<br><button class="refresh-recipe">🔄 Повторить</button></div>`;
            content.querySelector('.refresh-recipe')?.addEventListener('click', () => this.#fetchRecipe());
        }
    }
}