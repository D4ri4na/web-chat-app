import './styles/main.scss';
import { App } from './App';

console.log('Main.ts loaded');

document.addEventListener('DOMContentLoaded', () => {
  console.log('DOMContentLoaded event fired');
  try {
    const app = new App();
    console.log('App instance created');
    app.init();
    console.log('App initialized');
  } catch (error) {
    console.error('Error initializing app:', error);
  }
});
