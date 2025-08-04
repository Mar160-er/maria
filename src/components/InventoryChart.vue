<template>
  <v-card>
    <v-card-title class="text-subtitle-1 font-weight-medium">
      Inventory Levels
    </v-card-title>
    <v-card-text>
      <canvas ref="inventoryChart"></canvas>
    </v-card-text>
  </v-card>
</template>

<script>
import { Bar } from 'vue-chartjs';
import { Chart as ChartJS, Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale } from 'chart.js';

ChartJS.register(Title, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

export default {
  name: 'InventoryChart',
  components: {
    BarChart: Bar,
  },
  data() {
    return {
      chartData: {
        labels: ['Rice A', 'Rice B', 'Rice C', 'Rice D'],
        datasets: [
          {
            label: 'Inventory Levels',
            backgroundColor: '#42A5F5',
            data: [40, 30, 20, 50], // Sample inventory data
          },
        ],
      },
      chartOptions: {
        responsive: true,
        plugins: {
          legend: {
            display: true,
          },
        },
      },
    };
  },
  mounted() {
    this.renderChart();
  },
  methods: {
    renderChart() {
      this.$refs.inventoryChart.chartInstance = new ChartJS(this.$refs.inventoryChart, {
        type: 'bar',
        data: this.chartData,
        options: this.chartOptions,
      });
    },
  },
};
</script>

<style scoped>
/* Add any specific styles for the InventoryChart here */
</style>