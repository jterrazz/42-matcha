import { createApp } from "vue";

import App from "./App.vue";
import router from "./router";
import store from "./store";
import installStyles from "./styles";
import matchaAPI from "./services/matcha-api";

const app = createApp(App);
app.config.globalProperties.$matchaAPI = matchaAPI;
app.use(store);
app.use(router);
app.use(installStyles);
app.mount("#root");
