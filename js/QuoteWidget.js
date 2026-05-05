// js/QuoteWidget.js
import UIComponent from './UIComponent.js';

export default class QuoteWidget extends UIComponent {
    constructor(id) {
        super(id);
        this.quote = null;
    }
    
    async render(container) {
        // Создаём DOM-элемент
        this.element = document.createElement('div');
        this.element.className = 'widget quote-widget';
        this.element.dataset.id = this.id;
        this.element.innerHTML = `
            <div class="widget-header">
                <h3>💬 Цитата дня</h3>
                <button class="delete-btn" data-id="${this.id}">✖️</button>
            </div>
            <div class="widget-content">
                <div class="quote-content">Загрузка...</div>
                <button class="refresh-quote">🔄 Обновить</button>
            </div>
        `;
        
        container.appendChild(this.element);
        
        // Кнопка удаления
        this.element.querySelector('.delete-btn').addEventListener('click', () => {
            this.destroy();
        });
        
        // Кнопка обновления цитаты
        this.element.querySelector('.refresh-quote').addEventListener('click', () => {
            this.fetchQuote();
        });
        
        // Загружаем первую цитату
        await this.fetchQuote();
    }
    
    async fetchQuote() {
    const quoteContent = this.element.querySelector('.quote-content');
    quoteContent.innerHTML = '⏳ Загрузка цитаты...';
    
    try {
        // Новое API с советами
        const response = await fetch('https://api.adviceslip.com/advice');
        
        if (!response.ok) {
            throw new Error('Ошибка загрузки');
        }
        
        const data = await response.json();
        
        // Изменённая обработка ответа (для API adviceslip)
        quoteContent.innerHTML = `
            <p class="quote-text">«${this.escapeHtml(data.slip.advice)}»</p>
            <p class="quote-author">— Совет дня</p>
        `;
    } catch (error) {
        quoteContent.innerHTML = `
            <p class="error">❌ Не удалось загрузить совет</p>
            <p class="hint">Попробуйте обновить позже</p>
        `;
        console.error('Ошибка API:', error);
    }
}
    
    escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
}