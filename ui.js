// ui.js - Menangani UI dan loading screen
import { CONFIG } from './config.js';

export class UIManager {
  constructor() {
    this.loadingText = document.getElementById('loading-text');
    this.loadingScreen = document.getElementById('loading-screen');
    this.setupStyles();
  }

  setupStyles() {
    const style = document.createElement('style');
    style.textContent = `
      #loading-screen {
        transition: opacity 0.5s ease-out, transform 0.5s ease-out;
      }
      #loading-screen.hiding {
        pointer-events: none;
      }
    `;
    document.head.appendChild(style);
  }

  startTypingAnimation(onComplete) {
    const fullText = CONFIG.LOADING_TEXT;
    let textIndex = 0;

    const typeInterval = setInterval(() => {
      if (textIndex < fullText.length) {
        this.loadingText.textContent += fullText[textIndex++];
      } else {
        clearInterval(typeInterval);
        setTimeout(onComplete, 500);
      }
    }, CONFIG.TYPING_SPEED);
  }

  updateLoadingText(text) {
    if (this.loadingText) {
      this.loadingText.textContent = text;
    }
  }

  hideLoadingScreen() {
    if (this.loadingScreen && !this.loadingScreen.classList.contains('hiding')) {
      this.loadingScreen.classList.add('hiding');
      this.loadingScreen.style.opacity = '0';
      this.loadingScreen.style.transform = 'scale(1.2)';
      
      setTimeout(() => {
        if (this.loadingScreen && this.loadingScreen.parentElement) {
          this.loadingScreen.parentElement.removeChild(this.loadingScreen);
        }
      }, 1000);
    }
  }
}