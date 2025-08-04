<template>
  <v-container class="profile-container" fluid>
    <v-row justify="center" align="center">
      <v-col cols="12" md="6" class="text-center">
        <v-avatar size="120" class="mb-4 elevation-5">
          <img :src="user.photoURL" alt="Profile Picture" />
        </v-avatar>

        <h2 class="mb-2">{{ user.displayName }}</h2>
        <p class="subtitle-1 mb-4">{{ user.email }}</p>

        <v-card class="pa-4" elevation="3">
          <v-list dense>
            <v-list-item>
              <v-list-item-icon>
                <v-icon color="indigo">mdi-account</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title>Name</v-list-item-title>
                <v-list-item-subtitle>{{ user.displayName }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>

            <v-list-item>
              <v-list-item-icon>
                <v-icon color="indigo">mdi-email</v-icon>
              </v-list-item-icon>
              <v-list-item-content>
                <v-list-item-title>Email</v-list-item-title>
                <v-list-item-subtitle>{{ user.email }}</v-list-item-subtitle>
              </v-list-item-content>
            </v-list-item>
          </v-list>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import { getAuth } from 'firebase/auth'

export default {
  name: 'Profile',
  data() {
    return {
      user: {
        displayName: '',
        email: '',
        photoURL: '',
      },
    }
  },
  mounted() {
    const auth = getAuth()
    const currentUser = auth.currentUser
    if (currentUser) {
      this.user = currentUser
    } else {
      // If no user, redirect to login
      this.$router.push('/login')
    }
  },
}
</script>

<style scoped>
.profile-container {
  min-height: 80vh;
  padding-top: 3rem;
  color: #e0e0e0;
}
h2 {
  font-weight: 700;
}
</style>
