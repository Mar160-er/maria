<template>
  <v-container class="fill-height d-flex align-center justify-center">
    <v-card class="pa-8" max-width="400" elevation="12">
      <v-card-title class="text-h5 text-center">Login to Vendo Dashboard</v-card-title>
      <v-card-text>
        <v-btn block color="primary" @click="loginWithGoogle">
          <v-icon left>mdi-google</v-icon>
          Login with Google
        </v-btn>
      </v-card-text>
    </v-card>
  </v-container>
</template>

<script setup>
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../firebase";
import { useRouter } from "vue-router";

const router = useRouter();
const provider = new GoogleAuthProvider();

const loginWithGoogle = async () => {
  try {
    await signInWithPopup(auth, provider);
    router.push("/dashboard");
  } catch (err) {
    console.error("Login failed", err);
  }
};
</script>