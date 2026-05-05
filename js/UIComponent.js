// js/UIComponent.js
export default class UIComponent {
    #id;
    #element;
    
    constructor(id) {
        this.#id = id || Date.now();
        this.#element = null;
    }
    
    getId() {
        return this.#id;
    }
    
    getElement() {
        return this.#element;
    }
    
    setElement(element) {
        if (element instanceof HTMLElement) {
            this.#element = element;
        } else {
            throw new Error('Элемент должен быть HTMLElement');
        }
    }
    
    render(container) {
        throw new Error('Метод render должен быть реализован в дочернем классе');
    }
    
    destroy() {
        if (this.#element && this.#element.remove) {
            this.#element.remove();
            this.#element = null;
        }
    }
    
    showLoading() {
        if (this.#element) {
            this.#element.querySelector('.widget-content').innerHTML = '<div class="loading">⏳ Загрузка...</div>';
        }
    }
    
    showError(message) {
        if (this.#element) {
            this.#element.querySelector('.widget-content').innerHTML = `<div class="error">❌ ${message}</div>`;
        }
    }
    
    escapeHtml(str) {
        if (!str) return '';
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }
}