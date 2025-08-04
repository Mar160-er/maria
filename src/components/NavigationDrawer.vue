<template>
  <div>
    <v-btn icon class="toggle-button" @click="toggleDrawer">
      <v-icon color="white" size="32">
        {{ drawer ? 'mdi-close' : 'mdi-menu' }}
      </v-icon>
    </v-btn>

    <v-navigation-drawer
      :model-value="drawer"
      @update:model-value="$emit('update:drawer', $event)"
      :permanent="!isMobile"
      temporary
      app
      class="navigation-drawer"
      :width="drawer ? 280 : 72"
    >
      <v-list-item class="drawer-header">
        <v-icon color="#ffd700" class="logo-icon" :style="{ transform: drawer ? 'rotate(0deg)' : 'rotate(-15deg)' }">
          mdi-rice
        </v-icon>
        <v-list-item-content v-if="drawer">
          <v-list-item-title class="title-text">Rice Vendo</v-list-item-title>
        </v-list-item-content>
      </v-list-item>

      <v-divider class="divider" />

      <v-list dense nav>
        <v-list-item
          v-for="item in navItems"
          :key="item.title"
          :to="item.route"
          link
          class="nav-item"
        >
          <v-list-item-icon>
            <v-icon color="white" class="nav-icon">{{ item.icon }}</v-icon>
          </v-list-item-icon>
          <v-list-item-title v-if="drawer" class="nav-title">
            {{ item.title }}
          </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>

<script>
export default {
  name: "NavigationDrawer",
  props: {
    drawer: Boolean,
    isMobile: Boolean,
  },
  emits: ["update:drawer"],
  data() {
    return {
      navItems: [
        { title: "Dashboard", icon: "mdi-view-dashboard", route: "/dashboard" },
        { title: "Inventory", icon: "mdi-warehouse", route: "/inventory" },
        { title: "Refills", icon: "mdi-water", route: "/refills" },
        { title: "Sales", icon: "mdi-chart-line", route: "/sales" },
        { title: "Settings", icon: "mdi-cog", route: "/settings" },
      ],
    };
  },
  methods: {
    toggleDrawer() {
      this.$emit("update:drawer", !this.drawer);
    },
  },
};
</script>

<style scoped>
.navigation-drawer {
  background: linear-gradient(135deg, #512da8 0%, #9575cd 100%);
  color: white;
  transition: width 0.4s;
  border-radius: 12px;
}
.toggle-button {
  position: fixed;
  top: 16px;
  left: 16px;
  background: linear-gradient(135deg, #673ab7, #9575cd);
  border-radius: 50%;
}
.drawer-header {
  display: flex;
  align-items: center;
  padding: 20px;
}
.logo-icon {
  font-size: 36px;
}
.title-text {
  font-weight: 700;
  font-size: 1.5rem;
  color: white;
}
.nav-item {
  padding: 12px;
}
.nav-icon {
  font-size: 28px;
}
.nav-title {
  margin-left: 16px;
  color: white;
}
</style>
