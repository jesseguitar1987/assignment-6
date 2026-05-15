<template>
  <div>
    <h1>Concerts</h1>

    <router-link to="/concerts/new">
      Add Concert
    </router-link>

    <div
      v-for="concert in concerts"
      :key="concert._id"
      style="border:1px solid #ccc; padding:12px; margin:12px 0;"
    >
      <h3>{{ concert.title }}</h3>

      <p>{{ concert.city }}</p>

      <p>{{ concert.venue }}</p>

      <router-link :to="`/concerts/${concert._id}`">
        View Details
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from "vue";
import { listConcerts } from "../services/concertService";

const concerts = ref([]);

async function loadConcerts() {
  concerts.value = await listConcerts();
}

onMounted(loadConcerts);
</script>