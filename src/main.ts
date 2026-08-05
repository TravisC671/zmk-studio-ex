import App from "./App.vue";
import { createApp } from "vue";
import PrimeVue from "primevue/config";
import "./style.css";
import Aura from "@primeuix/themes/aura";

const app = createApp(App);
app.use(PrimeVue, {
    theme: {
        preset: Aura,
        options: {
            cssLayer: {
                name: "primevue",
                order: "theme, base, primevue",
            },
        },
    },
});

app.mount("#app");
