<template>
  <main
    class="min-h-screen bg-gradient-to-br from-yellow-100 via-yellow-200 to-yellow-100 text-brown-900 flex flex-col items-center justify-center p-6 sm:p-12 font-sans"
  >
    <section
      class="glassmorphism max-w-5xl w-full p-10 rounded-3xl shadow-2xl backdrop-blur-xl border border-yellow-300/40 flex flex-col"
    >
      <header class="mb-10 text-center relative overflow-hidden">
        <h1
          class="text-5xl sm:text-6xl font-extrabold tracking-tight text-gradient shimmer"
        >
          Rice Inventory
        </h1>
      </header>

      <p
        class="text-lg max-w-4xl mx-auto text-yellow-900/90 leading-relaxed font-light mb-12 text-center drop-shadow-md"
      >
        Monitor rice stock levels in real-time to keep your rice vending machine running smoothly and customers happy.
      </p>

      <!-- Search -->
      <div class="mb-10 flex justify-center">
        <input
          v-model="searchQuery"
          type="search"
          placeholder="Search rice type..."
          class="glass-input w-full max-w-lg px-6 py-4 rounded-full placeholder-yellow-700 text-yellow-900 font-semibold shadow-lg focus:outline-none focus:ring-4 focus:ring-yellow-400 focus:ring-opacity-50 transition"
        />
      </div>

      <!-- Inventory Table -->
      <div
        class="overflow-x-auto rounded-2xl shadow-inner bg-yellow-50/70 border border-yellow-300/50 custom-scrollbar"
      >
        <table class="min-w-full text-yellow-900">
          <thead>
            <tr>
              <th
                class="px-8 py-5 text-left text-sm font-semibold tracking-wide border-b border-yellow-300"
              >
                Rice Type
              </th>
              <th
                class="px-8 py-5 text-left text-sm font-semibold tracking-wide border-b border-yellow-300"
              >
                Stock (kg)
              </th>
              <th
                class="px-8 py-5 text-left text-sm font-semibold tracking-wide border-b border-yellow-300"
              >
                Last Updated
              </th>
              <th
                class="px-8 py-5 text-left text-sm font-semibold tracking-wide border-b border-yellow-300"
              >
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="item in filteredInventory"
              :key="item.id"
              class="cursor-pointer transition-transform hover:scale-[1.02] hover:shadow-neumorph rounded-xl mb-3 bg-yellow-100/70"
            >
              <td class="px-8 py-4 whitespace-nowrap font-semibold tracking-wide">{{ item.type }}</td>
              <td class="px-8 py-4 whitespace-nowrap font-mono">{{ item.stock.toFixed(2) }}</td>
              <td class="px-8 py-4 whitespace-nowrap font-light text-yellow-700">
                {{ formatDate(item.lastUpdated) }}
              </td>
              <td class="px-8 py-4 whitespace-nowrap">
                <span
                  class="inline-flex items-center px-4 py-1 rounded-full text-sm font-semibold tracking-wide shadow-sm"
                  :class="{
                    'bg-green-200 text-green-800 shadow-green': item.stock > 20,
                    'bg-yellow-200 text-yellow-800 shadow-yellow': item.stock > 5 && item.stock <= 20,
                    'bg-red-200 text-red-800 shadow-red': item.stock <= 5,
                  }"
                >
                  {{ stockStatus(item.stock) }}
                </span>
              </td>
            </tr>
            <tr v-if="filteredInventory.length === 0">
              <td colspan="4" class="text-center py-8 text-yellow-700 font-semibold tracking-wide text-lg">
                No rice types found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </main>
</template>

<script setup>
import { ref, computed } from 'vue'

const inventory = ref([
  { id: 1, type: 'Premium Rice', stock: 50.25, lastUpdated: '2025-05-15T10:30:00Z' },
  { id: 2, type: 'Regular Rice', stock: 15.5, lastUpdated: '2025-05-14T15:00:00Z' },
  { id: 3, type: 'Brown Rice', stock: 3.8, lastUpdated: '2025-05-16T08:45:00Z' },
  { id: 4, type: 'Organic Rice', stock: 25.0, lastUpdated: '2025-05-14T12:15:00Z' },
])

const searchQuery = ref('')

const filteredInventory = computed(() => {
  if (!searchQuery.value) return inventory.value
  return inventory.value.filter((item) =>
    item.type.toLowerCase().includes(searchQuery.value.toLowerCase())
  )
})

const formatDate = (isoString) => {
  return new Date(isoString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

const stockStatus = (stock) => {
  if (stock > 20) return 'In Stock'
  if (stock > 5) return 'Low Stock'
  return 'Critical'
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Nunito:wght@600;800&display=swap');

main {
  font-family: 'Nunito', sans-serif;
  background-attachment: fixed;
  background-size: cover;
}

.text-brown-900 {
  color: rgba(60, 40, 10, 0.95);
}

/* Glassmorphism card */
.glassmorphism {
  background: rgba(255, 243, 176, 0.35);
  border-radius: 24px;
  box-shadow:
    0 8px 32px 0 rgba(255, 215, 0, 0.2),
    inset 0 0 0 1px rgba(255, 215, 0, 0.1);
  backdrop-filter: blur(18px);
  -webkit-backdrop-filter: blur(18px);
  border: 1px solid rgba(255, 215, 0, 0.25);
  transition: box-shadow 0.3s ease;
}
.glassmorphism:hover {
  box-shadow:
    0 12px 48px 0 rgba(255, 215, 0, 0.4),
    inset 0 0 0 1.5px rgba(255, 215, 0, 0.3);
}

/* Glassmorphism input */
.glass-input {
  background: rgba(255, 243, 176, 0.4);
  border: 1.5px solid rgba(255, 215, 0, 0.3);
  backdrop-filter: blur(15px);
  -webkit-backdrop-filter: blur(15px);
  box-shadow: 0 8px 20px rgba(255, 215, 0, 0.15);
  transition: all 0.3s ease;
}
.glass-input::placeholder {
  color: #a17f00;
}
.glass-input:focus {
  background: rgba(255, 243, 176, 0.55);
  border-color: #ffde59;
  box-shadow: 0 0 10px 2px #fff67f;
  color: #4a3e00;
}

/* Text gradient and shimmer effect */
.text-gradient {
  background: linear-gradient(90deg, #f9d423, #ff4e50, #f9d423);
  background-size: 200% 200%;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 4s ease infinite;
}

@keyframes gradientShift {
  0% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
  100% {
    background-position: 0% 50%;
  }
}

/* Shimmer */
.shimmer {
  position: relative;
  overflow: hidden;
}
.shimmer::after {
  content: '';
  position: absolute;
  top: 0; left: -100%;
  width: 200%;
  height: 100%;
  background: linear-gradient(
    120deg,
    transparent 30%,
    rgba(255, 255, 255, 0.5) 50%,
    transparent 70%
  );
  animation: shimmerMove 3.5s infinite;
  pointer-events: none;
  z-index: 1;
}

@keyframes shimmerMove {
  0% {
    left: -100%;
  }
  100% {
    left: 100%;
  }
}

/* Neumorphism on table rows */
.hover\:shadow-neumorph:hover {
  box-shadow:
    8px 8px 15px #e6c94180,
    -8px -8px 15px #fff8a880;
  border-radius: 12px;
}

/* Status badges shadows */
.shadow-green {
  box-shadow: 0 0 6px 2px rgba(72, 187, 120, 0.5);
}
.shadow-yellow {
  box-shadow: 0 0 6px 2px rgba(250, 204, 21, 0.5);
}
.shadow-red {
  box-shadow: 0 0 6px 2px rgba(238, 83, 80, 0.5);
}

/* Scrollbar styling */
.custom-scrollbar::-webkit-scrollbar {
  height: 8px;
  background: transparent;
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: #f9d423;
  border-radius: 4px;
  box-shadow: inset 0 0 5px rgba(255, 215, 0, 0.8);
}

/* Responsive adjustments */
@media (max-width: 640px) {
  table {
    font-size: 0.9rem;
  }
  .glassmorphism {
    padding: 6rem 2rem 3rem;
  }
  h1 {
    font-size: 3rem !important;
  }
}
</style>
