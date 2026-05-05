// js/Dashboard.js
import GroceryWidget from './GroceryWidget.js';
import RandomRecipeWidget from './RandomRecipeWidget.js';
import CookingTimerWidget from './CookingTimerWidget.js';
import MealIdeasWidget from './MealIdeasWidget.js';
import SeasonalWidget from './SeasonalWidget.js';

export default class Dashboard {
    constructor(container) {
        this.container = container;
        this.widgets = [];  // Массив всех открытых виджетов
        console.log('📋 Dashboard создан');
    }
    
    // Очистить ВСЕ виджеты (если понадобится)
    clearAllWidgets() {
        this.widgets.forEach(widget => widget.destroy());
        this.widgets = [];
        this.container.innerHTML = '';
        this.showWelcome();
    }
    
    // Показать приветствие (только если нет ни одного виджета)
    showWelcome() {
        if (this.widgets.length === 0) {
            this.container.innerHTML = `
                <div class="welcome-message">
                    <div style="font-size: 4rem; margin-bottom: 20px;">🍳</div>
                    <h2>Добро пожаловать!</h2>
                    <p>Выберите виджет из меню, чтобы начать</p>
                </div>
            `;
        }
    }
    
    // Удалить виджет из массива и из DOM
    removeWidget(widget, widgetType) {
        const index = this.widgets.findIndex(w => w.type === widgetType);
        if (index !== -1) {
            this.widgets[index].destroy();
            this.widgets.splice(index, 1);
            console.log(`🗑️ Виджет "${widgetType}" удалён, осталось: ${this.widgets.length}`);
            
            if (this.widgets.length === 0) {
                this.showWelcome();
            }
        }
    }
    
    // Добавить виджет "Список продуктов"
    addGroceryWidget() {
        console.log('🛒 addGroceryWidget вызван');
        
        // Проверяем, нет ли уже такого виджета
        const alreadyExists = this.widgets.some(w => w.type === 'grocery');
        if (alreadyExists) {
            console.log('⚠️ Виджет "Список продуктов" уже открыт');
            return;
        }
        
        const widget = new GroceryWidget();
        widget.type = 'grocery';
        widget.dashboard = this;  // Передаём ссылку на Dashboard
        widget.render(this.container);
        this.widgets.push(widget);
        
        // Убираем приветствие, если оно было
        if (this.widgets.length === 1 && this.container.querySelector('.welcome-message')) {
            this.container.innerHTML = '';
            this.widgets.forEach(w => {
                if (!w.getElement() || !w.getElement().isConnected) {
                    w.render(this.container);
                }
            });
        }
        
        console.log(`✅ Всего виджетов: ${this.widgets.length}`);
    }
    
    // Добавить виджет "Случайный рецепт"
    addRecipeWidget() {
        console.log('🍽️ addRecipeWidget вызван');
        
        const alreadyExists = this.widgets.some(w => w.type === 'recipe');
        if (alreadyExists) {
            console.log('⚠️ Виджет "Случайный рецепт" уже открыт');
            return;
        }
        
        const widget = new RandomRecipeWidget();
        widget.type = 'recipe';
        widget.dashboard = this;
        widget.render(this.container);
        this.widgets.push(widget);
        
        if (this.widgets.length === 1 && this.container.querySelector('.welcome-message')) {
            this.container.innerHTML = '';
            this.widgets.forEach(w => {
                if (!w.getElement() || !w.getElement().isConnected) {
                    w.render(this.container);
                }
            });
        }
        
        console.log(`✅ Всего виджетов: ${this.widgets.length}`);
    }
    
    // Добавить виджет "Таймер приготовления"
    addTimerWidget() {
        console.log('⏲️ addTimerWidget вызван');
        
        const alreadyExists = this.widgets.some(w => w.type === 'timer');
        if (alreadyExists) {
            console.log('⚠️ Виджет "Таймер приготовления" уже открыт');
            return;
        }
        
        const widget = new CookingTimerWidget();
        widget.type = 'timer';
        widget.dashboard = this;
        widget.render(this.container);
        this.widgets.push(widget);
        
        if (this.widgets.length === 1 && this.container.querySelector('.welcome-message')) {
            this.container.innerHTML = '';
            this.widgets.forEach(w => {
                if (!w.getElement() || !w.getElement().isConnected) {
                    w.render(this.container);
                }
            });
        }
        
        console.log(`✅ Всего виджетов: ${this.widgets.length}`);
    }
    
    // Добавить виджет "Идеи на день"
    addMealIdeasWidget() {
        console.log('🍳 addMealIdeasWidget вызван');
        
        const alreadyExists = this.widgets.some(w => w.type === 'mealideas');
        if (alreadyExists) {
            console.log('⚠️ Виджет "Идеи на день" уже открыт');
            return;
        }
        
        const widget = new MealIdeasWidget();
        widget.type = 'mealideas';
        widget.dashboard = this;
        widget.render(this.container);
        this.widgets.push(widget);
        
        if (this.widgets.length === 1 && this.container.querySelector('.welcome-message')) {
            this.container.innerHTML = '';
            this.widgets.forEach(w => {
                if (!w.getElement() || !w.getElement().isConnected) {
                    w.render(this.container);
                }
            });
        }
        
        console.log(`✅ Всего виджетов: ${this.widgets.length}`);
    }
    
    // Добавить виджет "Сезонные продукты"
    addSeasonalWidget() {
        console.log('🌿 addSeasonalWidget вызван');
        
        const alreadyExists = this.widgets.some(w => w.type === 'seasonal');
        if (alreadyExists) {
            console.log('⚠️ Виджет "Сезонные продукты" уже открыт');
            return;
        }
        
        const widget = new SeasonalWidget();
        widget.type = 'seasonal';
        widget.dashboard = this;
        widget.render(this.container);
        this.widgets.push(widget);
        
        if (this.widgets.length === 1 && this.container.querySelector('.welcome-message')) {
            this.container.innerHTML = '';
            this.widgets.forEach(w => {
                if (!w.getElement() || !w.getElement().isConnected) {
                    w.render(this.container);
                }
            });
        }
        
        console.log(`✅ Всего виджетов: ${this.widgets.length}`);
    }
    
    // Получить все виджеты
    getAllWidgets() {
        return this.widgets;
    }
}