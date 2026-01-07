import { createWebHistory, createRouter } from "vue-router";
import LoginView from "../modules/auth/views/LoginView.vue";
import DashboardView from "../modules/dashboard/views/DashboardView.vue";

const routes = [
  { path: "/login", component: LoginView },
  { path: "/", component: DashboardView },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
