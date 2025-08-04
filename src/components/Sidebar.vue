<template>
  <aside class="w-64 bg-primary text-white p-6 space-y-6 h-full">
    <h2 class="text-2xl font-bold">Rice Vendo</h2>
    <nav class="space-y-3">
      <RouterLink to="/dashboard" class="block hover:text-accent">📊 Dashboard</RouterLink>
      <RouterLink to="/inventory" class="block hover:text-accent">🥣 Inventory</RouterLink>
      <RouterLink to="/sales" class="block hover:text-accent">💰 Sales</RouterLink>
      <RouterLink to="/refills" class="block hover:text-accent">🚚 Refills</RouterLink>
      <RouterLink to="/settings" class="block hover:text-accent">⚙️ Settings</RouterLink>
    </nav>
  </aside>
</template>

<script setup></script>
