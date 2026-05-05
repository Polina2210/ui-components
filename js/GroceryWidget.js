// js/GroceryWidget.js
import UIComponent from './UIComponent.js';

export default class GroceryWidget extends UIComponent {
    #items = [];
    
    constructor(id) {
        super(id);
        this.type = 'grocery';     
        this.dashboard = null;    
        this.#loadFromStorage();
    }
    
    render(container) {
        const element = document.createElement('div');
        element.className = 'widget grocery-widget';
        element.innerHTML = `
            <div class="widget-header">
                <h3>🛒 Список продуктов</h3>
                <button class="delete-btn">✖️</button>
            </div>
            <div class="widget-content">
                <ul class="grocery-list"></ul>
                <div class="grocery-input-group">
                    <input type="text" class="grocery-input" placeholder="Например: Помидоры, сыр, хлеб...">
                    <button class="add-grocery-btn">➕ Добавить</button>
                </div>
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
        
        element.querySelector('.add-grocery-btn').addEventListener('click', () => this.#addItem());
        element.querySelector('.grocery-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.#addItem();
        });
        
        this.#renderList();
    }
    
    #addItem() {
        const input = this.getElement().querySelector('.grocery-input');
        const text = input.value.trim();
        if (text) {
            this.#items.push({ id: Date.now(), text, completed: false });
            this.#saveToStorage();
            this.#renderList();
            input.value = '';
        }
    }
    
    #toggleItem(id) {
        const item = this.#items.find(i => i.id === id);
        if (item) {
            item.completed = !item.completed;
            this.#saveToStorage();
            this.#renderList();
        }
    }
    
    #deleteItem(id) {
        this.#items = this.#items.filter(i => i.id !== id);
        this.#saveToStorage();
        this.#renderList();
    }
    
    #renderList() {
        const list = this.getElement().querySelector('.grocery-list');
        if (this.#items.length === 0) {
            list.innerHTML = '<li style="justify-content: center; color: #aaa;">✨ Добавьте продукты для покупки</li>';
            return;
        }
        
        list.innerHTML = this.#items.map(item => `
            <li class="${item.completed ? 'completed' : ''}">
                <input type="checkbox" ${item.completed ? 'checked' : ''} data-id="${item.id}">
                <span>${this.escapeHtml(item.text)}</span>
                <button class="delete-grocery" data-id="${item.id}">🗑️</button>
            </li>
        `).join('');
        
        list.querySelectorAll('input[type="checkbox"]').forEach(cb => {
            cb.addEventListener('change', (e) => this.#toggleItem(parseInt(e.target.dataset.id)));
        });
        list.querySelectorAll('.delete-grocery').forEach(btn => {
            btn.addEventListener('click', (e) => this.#deleteItem(parseInt(e.target.dataset.id)));
        });
    }
    
    #saveToStorage() {
        localStorage.setItem(`grocery_${this.getId()}`, JSON.stringify(this.#items));
    }
    
    #loadFromStorage() {
        const saved = localStorage.getItem(`grocery_${this.getId()}`);
        if (saved) this.#items = JSON.parse(saved);
    }
    
    destroy() {
        this.#saveToStorage();
        super.destroy();
    }
}