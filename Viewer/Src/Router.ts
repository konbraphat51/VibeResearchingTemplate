/** Hash-based router: home, one document (`#/doc/<path>`) and search (`#/search?q=`). */
import { createRouter, createWebHashHistory } from "vue-router";

import DocumentPage from "./Pages/DocumentPage.vue";
import HomePage from "./Pages/HomePage.vue";
import SearchPage from "./Pages/SearchPage.vue";

/** The app router. */
export const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: "/", name: "home", component: HomePage },
    { path: "/doc/:segments(.*)*", name: "document", component: DocumentPage },
    { path: "/search", name: "search", component: SearchPage },
    { path: "/:unknown(.*)*", redirect: "/" },
  ],
});
