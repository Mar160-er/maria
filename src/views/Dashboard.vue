<template>
  <v-app>
    <v-main class="bg-grey-lighten-4">
      <v-container fluid>
        <v-row dense>
          <v-col cols="12">
            <v-card class="pa-6 gradient-card" elevation="6" tile>
              <v-card-title class="text-h5 text-white font-weight-bold">
                👋 Welcome Back!
              </v-card-title>
              <v-card-text class="text-white text-subtitle-1">
                Real-time analytics for your rice vending operations.
              </v-card-text>
            </v-card>
          </v-col>

          <v-col cols="12" md="4">
            <v-card elevation="2" class="pa-4">
              <v-card-title class="text-subtitle-1 font-weight-medium">
                Sales Overview
              </v-card-title>
              <LineChart />
            </v-card>
          </v-col>

          <v-col cols="12" md="4">
            <v-card elevation="2" class="pa-4">
              <v-card-title class="text-subtitle-1 font-weight-medium">
                Rice Distribution
              </v-card-title>
              <PieChart />
            </v-card>
          </v-col>

          <v-col cols="12" md="4">
            <v-card elevation="2" class="pa-4">
              <v-card-title class="text-subtitle-1 font-weight-medium">
                Inventory Tracking
              </v-card-title>
              <InventoryChart />
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import LineChart from '@/components/LineChart.vue'
import PieChart from '@/components/PieChart.vue'
import InventoryChart from '@/components/InventoryChart.vue'

export default {
  name: 'Dashboard',
  components: { LineChart, PieChart, InventoryChart }
}
</script>

<style scoped>
.gradient-card {
  background: linear-gradient(to right, #4a90e2, #50e3c2);
  color: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}
.v-card {
  border-radius: 8px;
  transition: box-shadow 0.3s;
}
.v-card:hover {
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
}
</style>
