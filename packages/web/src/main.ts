import { createApp } from 'vue';
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query';
import App from './App.vue';
import { i18n } from './plugins/i18n';
import { router } from './router';
import { vuetify } from './plugins/vuetify';
import './styles/tailwind.css';

const app = createApp(App);
const queryClient = new QueryClient();

app.use(VueQueryPlugin, { queryClient });
app.use(i18n);
app.use(router);
app.use(vuetify);

app.mount('#app');
