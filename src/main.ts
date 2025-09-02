import { mount } from 'svelte';
import App from './App.svelte';

const app = mount(App, {
  target: (() => {
    const app = document.createElement('div');
    document.querySelector('.app > .section-page > .container > .row > .text-right')
           ?.appendChild(app);
    return app;
  })(),
});

export default app;
