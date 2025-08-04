<template>
  <v-app dark>
    <!-- Navigation Drawer -->
    <NavigationDrawer
      :drawer="drawer"
      :isMobile="isMobile"
      @update:drawer="drawer = $event"
    />

    <!-- App Bar -->
    <v-app-bar app dense color="indigo darken-3" dark elevate-on-scroll>
      <v-app-bar-nav-icon @click="drawer = !drawer" />

      <v-toolbar-title>Rice Vendo</v-toolbar-title>

      <v-spacer></v-spacer>

      <!-- User Menu -->
      <v-menu offset-y>
        <template v-slot:activator="{ props }">
          <v-btn icon v-bind="props" class="profile-btn" aria-label="User Menu" rounded>
            <v-avatar size="36" class="elevation-3">
              <img
                :src="user.photoURL || '/default-avatar.png'"
                alt="User Avatar"
              />
            </v-avatar>
          </v-btn>
        </template>

        <v-list>
          <v-list-item>
            <v-list-item-content>
              <v-list-item-title class="font-weight-bold">
                {{ user.displayName || 'Guest' }}
              </v-list-item-title>
              <v-list-item-subtitle>{{ user.email }}</v-list-item-subtitle>
            </v-list-item-content>
          </v-list-item>

          <v-divider></v-divider>

          <v-list-item link @click="goToProfile" class="menu-item">
            <v-list-item-icon>
              <v-icon>mdi-account-circle</v-icon>
            </v-list-item-icon>
            <v-list-item-title>Profile</v-list-item-title>
          </v-list-item>

          <v-list-item link @click="showLogoutConfirm = true" class="menu-item">
            <v-list-item-icon>
              <v-icon color="red lighten-1">mdi-logout</v-icon>
            </v-list-item-icon>
            <v-list-item-title class="red--text">Logout</v-list-item-title>
          </v-list-item>
        </v-list>
      </v-menu>
    </v-app-bar>

    <!-- Router Content -->
    <v-main class="bg-grey-darken-4">
      <v-container fluid class="pa-4">
        <router-view />
      </v-container>
    </v-main>

    <!-- Logout Dialog -->
    <v-dialog v-model="showLogoutConfirm" max-width="400">
      <v-card>
        <v-card-title class="headline">Confirm Logout</v-card-title>
        <v-card-text>Are you sure you want to logout?</v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn text color="primary" @click="showLogoutConfirm = false">Cancel</v-btn>
          <v-btn text color="red darken-1" @click="confirmLogout">Logout</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-app>
</template>

<script>
import NavigationDrawer from './components/NavigationDrawer.vue'
import { getAuth, signOut } from 'firebase/auth'

export default {
  name: 'MainLayout',
  components: { NavigationDrawer },
  data() {
    return {
      drawer: true,
      isMobile: false,
      showLogoutConfirm: false,
      user: {
        displayName: '',
        email: '',
        photoURL: '',
      },
    }
  },
  mounted() {
    this.handleResize()
    window.addEventListener('resize', this.handleResize)

    const auth = getAuth()
    this.user = auth.currentUser || {}

    auth.onAuthStateChanged(user => {
      this.user = user || { displayName: '', email: '', photoURL: '' }
    })
  },
  beforeUnmount() {
    window.removeEventListener('resize', this.handleResize)
  },
  methods: {
    handleResize() {
      this.isMobile = window.innerWidth < 768
      this.drawer = !this.isMobile
    },
    goToProfile() {
      this.$router.push('/profile')
    },
    confirmLogout() {
      const auth = getAuth()
      signOut(auth)
        .then(() => {
          this.showLogoutConfirm = false
          this.$router.push('/login')
        })
        .catch((error) => {
          console.error('Logout error:', error)
          this.showLogoutConfirm = false
        })
    },
  },
}
</script>

<style scoped>
.profile-btn {
  transition: box-shadow 0.3s ease;
}
.profile-btn:hover {
  box-shadow: 0 0 12px 3px rgba(255, 255, 255, 0.5);
}

.menu-item {
  transition: background-color 0.3s ease;
}
.menu-item:hover {
  background-color: rgba(255, 255, 255, 0.1);
  border-radius: 6px;
}

.v-dialog .v-card {
  border-radius: 12px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}
</style>
