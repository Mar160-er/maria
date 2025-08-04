<template>
  <div class="flex h-screen">
    <Sidebar />
    <main class="flex-1 p-8">
      <h1 class="text-2xl font-bold text-primary mb-4">Sales Data</h1>
      <p>View recent transactions and rice sold.</p>
    </main>
  </div>
</template>

<script setup>
import Sidebar from '../components/Sidebar.vue';
</script>
