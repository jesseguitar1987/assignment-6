import { createRouter, createWebHistory } from "vue-router";

import ConcertList from "../pages/ConcertList.vue";
import ConcertDetail from "../pages/ConcertDetail.vue";
import ConcertCreate from "../pages/ConcertCreate.vue";

const routes = [
  {
    path: "/",
    component: ConcertList
  },
  {
    path: "/concerts/new",
    component: ConcertCreate
  },
  {
    path: "/concerts/:id",
    component: ConcertDetail
  }
];

export const router = createRouter({
  history: createWebHistory(),
  routes
});