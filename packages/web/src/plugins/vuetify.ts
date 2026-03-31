import '@mdi/font/css/materialdesignicons.css';
import 'vuetify/styles';
import { createVuetify } from 'vuetify';
import { de } from 'vuetify/locale';

export const vuetify = createVuetify({
  locale: {
    locale: 'de',
    fallback: 'en',
    messages: {
      de,
    },
  },
  theme: {
    defaultTheme: 'light',
  },
});
