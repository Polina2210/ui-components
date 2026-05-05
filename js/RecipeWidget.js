// js/RecipeWidget.js
import UIComponent from './UIComponent.js';

// Вспомогательная функция для перевода текста через бесплатный API
async function translateText(text) {
    if (!text || text.length < 3) return text;
    try {
        // Используем бесплатный API MyMemory для перевода с English на Russian
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ru`;
        const response = await fetch(url);
        const data = await response.json();
        // API возвращает переведенный текст в data.responseData.translatedText
        if (data && data.responseData && data.responseData.translatedText) {
            return data.responseData.translatedText;
        }
    } catch (error) {
        console.warn("Ошибка перевода:", error);
    }
    return text; // В случае ошибки возвращаем оригинальный текст
}

export default class RecipeWidget extends UIComponent {
    #container;
    
    constructor(id) {
        super(id);
    }
    
    async render(container) {
        this.#container = container;
        
        const element = document.createElement('div');
        element.className = 'widget recipe-widget';
        element.dataset.id = this.getId();
        
        element.innerHTML = `
            <div class="widget-header">
                <h3>🍽️ Рецепт дня</h3>
                <button class="delete-btn">✖️</button>
            </div>
            <div class="widget-content">
                <div class="loading">⏳ Загрузка рецепта...</div>
            </div>
        `;
        
        this.setElement(element);
        this.#container.appendChild(element);
        
        element.querySelector('.delete-btn').addEventListener('click', () => this.destroy());
        
        await this.fetchAndTranslateRecipe();
    }
    
    async fetchAndTranslateRecipe() {
        const content = this.getElement().querySelector('.widget-content');
        
        try {
            // 1. Запрашиваем случайный рецепт из TheMealDB
            const response = await fetch('https://www.themealdb.com/api/json/v1/1/random.php');
            
            if (!response.ok) {
                throw new Error('Ошибка загрузки рецепта');
            }
            
            const data = await response.json();
            const meal = data.meals[0];
            
            // 2. Переводим основные поля на русский язык
            content.innerHTML = '<div class="loading">🔄 Переводим рецепт на русский...</div>';
            
            const [translatedName, translatedCategory, translatedInstructions] = await Promise.all([
                translateText(meal.strMeal),
                translateText(meal.strCategory),
                translateText(meal.strInstructions)
            ]);
            
            // 3. Собираем ингредиенты (их лучше не переводить, чтобы не было путаницы)
            const ingredients = [];
            for (let i = 1; i <= 20; i++) {
                const ingredient = meal[`strIngredient${i}`];
                const measure = meal[`strMeasure${i}`];
                if (ingredient && ingredient.trim()) {
                    ingredients.push(`${measure} ${ingredient}`.trim());
                }
            }
            
            // 4. Отображаем готовый переведенный рецепт
            content.innerHTML = `
                <div class="recipe-category">🍴 Категория: ${this.escapeHtml(translatedCategory || 'Не указана')}</div>
                <h3 class="recipe-name">${this.escapeHtml(translatedName)}</h3>
                
                <div class="recipe-ingredients">
                    <h4>📝 Ингредиенты:</h4>
                    <ul>
                        ${ingredients.map(ing => `<li>${this.escapeHtml(ing)}</li>`).join('')}
                    </ul>
                </div>
                
                <div class="recipe-instructions">
                    <h4>👩‍🍳 Приготовление:</h4>
                    <p>${this.escapeHtml(translatedInstructions.substring(0, 600))}${translatedInstructions.length > 600 ? '...' : ''}</p>
                </div>
                
                ${meal.strSource ? `<a href="${meal.strSource}" target="_blank" class="recipe-link">📖 Полный рецепт →</a>` : ''}
                
                <button class="refresh-recipe">🔄 Другой рецепт</button>
            `;
            
            // Вешаем обработчик на кнопку обновления
            content.querySelector('.refresh-recipe').addEventListener('click', () => this.fetchAndTranslateRecipe());
            
        } catch (error) {
            console.error('Ошибка API:', error);
            content.innerHTML = `
                <div class="error">
                    ❌ Не удалось загрузить рецепт<br>
                    <small>Проверьте подключение к интернету</small>
                </div>
                <button class="refresh-recipe" style="margin-top: 16px;">🔄 Попробовать снова</button>
            `;
            content.querySelector('.refresh-recipe')?.addEventListener('click', () => this.fetchAndTranslateRecipe());
        }
    }
}