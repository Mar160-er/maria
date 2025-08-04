<template>
  <div class="flex h-screen bg-gradient-to-tr from-indigo-50 via-purple-50 to-pink-50">
    <Sidebar />
    <main class="flex-1 p-12 max-w-6xl mx-auto overflow-auto">
      <div
        class="bg-white bg-opacity-90 backdrop-blur-md rounded-3xl shadow-xl p-10"
      >
        <h1 class="text-4xl font-extrabold text-purple-700 mb-6 tracking-wide">
          Refill Logs
        </h1>
        <p class="text-lg text-gray-700 mb-8 leading-relaxed max-w-xl">
          Monitor refill history and schedule refills efficiently to keep your
          rice vending machine always stocked and ready.
        </p>

        <div
          v-if="logs.length"
          class="overflow-x-auto rounded-2xl border border-purple-200 shadow-md"
        >
          <table class="min-w-full text-gray-800">
            <thead class="bg-purple-100 text-purple-700">
              <tr>
                <th class="py-3 px-6 text-left font-semibold tracking-wide">Date</th>
                <th class="py-3 px-6 text-left font-semibold tracking-wide">Rice Type</th>
                <th class="py-3 px-6 text-left font-semibold tracking-wide">Quantity (kg)</th>
                <th class="py-3 px-6 text-left font-semibold tracking-wide">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr
                v-for="log in logs"
                :key="log.id"
                class="border-b border-purple-200 hover:bg-purple-50 transition-colors cursor-default"
              >
                <td class="py-3 px-6 whitespace-nowrap font-medium">
                  {{ formatDate(log.date) }}
                </td>
                <td class="py-3 px-6 whitespace-nowrap font-semibold text-purple-600">
                  {{ log.riceType }}
                </td>
                <td class="py-3 px-6 whitespace-nowrap font-mono text-gray-700">
                  {{ log.quantity.toFixed(2) }}
                </td>
                <td class="py-3 px-6 whitespace-nowrap">
                  <span
                    :class="[
                      'inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold',
                      {
                        'bg-green-100 text-green-700': log.status === 'Completed',
                        'bg-yellow-100 text-yellow-700': log.status === 'Pending',
                        'bg-red-100 text-red-700': log.status === 'Failed',
                      }
                    ]"
                  >
                    {{ log.status }}
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div
          v-else
          class="border-2 border-purple-200 rounded-2xl p-6 text-center text-purple-500 font-semibold text-xl"
        >
          No refill logs available yet.
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>

import { ref } from 'vue'

const logs = ref([
  {
    id: 1,
    date: '2025-05-15T10:00:00Z',
    riceType: 'Premium Rice',
    quantity: 20,
    status: 'Completed',
  },
  {
    id: 2,
    date: '2025-05-18T14:30:00Z',
    riceType: 'Organic Rice',
    quantity: 15.5,
    status: 'Pending',
  },
  {
    id: 3,
    date: '2025-05-20T09:15:00Z',
    riceType: 'Brown Rice',
    quantity: 10,
    status: 'Failed',
  },
])

const formatDate = (isoString) => {
  return new Date(isoString).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
</script>

<style scoped>
.text-primary {
  color: #7c3aed; /* Indigo/Purple - matches theme */
}

main::-webkit-scrollbar {
  height: 8px;
}
main::-webkit-scrollbar-thumb {
  background-color: #a78bfa; /* Purple scrollbar thumb */
  border-radius: 4px;
}
main::-webkit-scrollbar-track {
  background-color: #ede9fe;
}
</style>
