// js/CookingTimerWidget.js
import UIComponent from './UIComponent.js';

export default class CookingTimerWidget extends UIComponent {
    #time = 0;
    #interval = null;
    #isRunning = false;
    
    constructor(id) {
        super(id);
        this.type = 'timer';     
        this.dashboard = null;   
    }
    
    render(container) {
        const element = document.createElement('div');
        element.className = 'widget timer-widget';
        element.innerHTML = `
            <div class="widget-header">
                <h3>⏲️ Таймер приготовления</h3>
                <button class="delete-btn">✖️</button>
            </div>
            <div class="widget-content">
                <div class="timer-display">
                    <div class="timer-time" id="timerDisplay">00:00</div>
                </div>
                <div class="timer-controls">
                    <button class="timer-btn primary" id="timerStart">▶ Старт</button>
                    <button class="timer-btn" id="timerPause">⏸ Пауза</button>
                    <button class="timer-btn warning" id="timerReset">🔄 Сброс</button>
                </div>
                <div class="timer-presets">
                    <button class="preset-btn" data-time="60">1 мин</button>
                    <button class="preset-btn" data-time="300">5 мин</button>
                    <button class="preset-btn" data-time="600">10 мин</button>
                    <button class="preset-btn" data-time="1200">20 мин</button>
                    <button class="preset-btn" data-time="1800">30 мин</button>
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
        
        element.querySelector('#timerStart').addEventListener('click', () => this.#start());
        element.querySelector('#timerPause').addEventListener('click', () => this.#pause());
        element.querySelector('#timerReset').addEventListener('click', () => this.#reset());
        element.querySelectorAll('.preset-btn').forEach(btn => {
            btn.addEventListener('click', (e) => this.#setTime(parseInt(e.target.dataset.time)));
        });
        
        this.#updateDisplay();
    }
    
    #setTime(seconds) {
        this.#pause();
        this.#time = seconds;
        this.#updateDisplay();
    }
    
    #start() {
        if (this.#isRunning) return;
        if (this.#time <= 0) {
            this.#time = 300;
            this.#updateDisplay();
        }
        this.#isRunning = true;
        this.#interval = setInterval(() => {
            if (this.#time > 0) {
                this.#time--;
                this.#updateDisplay();
                if (this.#time === 0) {
                    this.#pause();
                    alert('⏰ Время вышло! Блюдо готово!');
                }
            }
        }, 1000);
    }
    
    #pause() {
        if (this.#interval) {
            clearInterval(this.#interval);
            this.#interval = null;
        }
        this.#isRunning = false;
    }
    
    #reset() {
        this.#pause();
        this.#time = 0;
        this.#updateDisplay();
    }
    
    #updateDisplay() {
        const minutes = Math.floor(this.#time / 60);
        const seconds = this.#time % 60;
        const display = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        const timerDisplay = this.getElement()?.querySelector('#timerDisplay');
        if (timerDisplay) timerDisplay.textContent = display;
    }
    
    destroy() {
        this.#pause();
        super.destroy();
    }
}