// main.js
import Dashboard from './js/Dashboard.js';

// Ждём полной загрузки DOM
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM загружен');
    
    const container = document.getElementById('dashboardContainer');
    console.log('Контейнер:', container);
    
    const dashboard = new Dashboard(container);
    
    // Показываем приветственное сообщение
    dashboard.showWelcome();
    
    // Получаем все кнопки меню
    const menuBtns = document.querySelectorAll('.menu-btn');
    console.log('Найдено кнопок:', menuBtns.length);
    
    // Добавляем обработчики на каждую кнопку
    menuBtns.forEach(btn => {
        btn.addEventListener('click', (event) => {
            const widgetType = btn.dataset.widget;
            console.log('🔘 Нажата кнопка:', widgetType);
            
            // Убираем активный класс со всех кнопок
            menuBtns.forEach(b => b.classList.remove('active'));
            // Добавляем активный класс на текущую
            btn.classList.add('active');
            
            // Открываем нужный виджет
            switch (widgetType) {
                case 'grocery':
                    dashboard.addGroceryWidget();
                    break;
                case 'recipe':
                    dashboard.addRecipeWidget();
                    break;
                case 'timer':
                    dashboard.addTimerWidget();
                    break;
                case 'mealideas':
                    dashboard.addMealIdeasWidget();
                    break;
                case 'seasonal':
                    dashboard.addSeasonalWidget();
                    break;
                default:
                    console.log('❌ Неизвестный тип виджета:', widgetType);
            }
        });
    });
    
    console.log('🍳 Кулинарный дашборд "EAT, PRAY, LOVE" готов!');
});