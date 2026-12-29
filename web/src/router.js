import { createRouter, createWebHistory } from "vue-router";

import Home from "./components/pages/Home";
import Login from "./components/pages/Login";
import Register from "./components/pages/Register";
import Search from "./components/pages/Search";
import Profile from "./components/pages/User";
import Messages from "./components/pages/Messages";
import Settings from "./components/pages/Settings";

// TODO Add redirection if not logged to page
const routes = [
  { path: "/", component: Home, name: "home" },
  { path: "/login", component: Login, name: "login", meta: { authPage: true } },
  {
    path: "/register",
    component: Register,
    name: "register",
    meta: { authPage: true }
  },
  { path: "/discover", component: Search, name: "discover" },
  { path: "/search", component: Search, name: "search" },
  { path: "/users/:username", component: Profile, name: "user" },
  { path: "/messages", component: Messages, name: "messages" },
  { path: "/messages/:username", component: Messages, name: "message" },
  { path: "/settings", component: Settings, name: "settings" }
];

const router = createRouter({ routes, history: createWebHistory() });

router.beforeEach(to => {
  const loggedIn = true;
  const authPage = to.matched.some(record => record.meta.authPage);
  if (!loggedIn && !authPage) {
    return { name: "login", query: { redirect: to.fullPath } };
  }
  if (loggedIn && authPage) return { name: "home" };
});

export default router;
