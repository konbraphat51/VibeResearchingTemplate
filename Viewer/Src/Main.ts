// Entry point: mounts the viewer with its router and interface translations.
import { createApp } from "vue";

import App from "./App.vue";
import { i18n } from "./I18n/I18n.ts";
import { router } from "./Router.ts";
import "./Styles/Base.css";
import "./Styles/Markdown.css";

createApp(App).use(router).use(i18n).mount("#app");
