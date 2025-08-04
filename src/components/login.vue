<template>
  <div class="h-screen flex items-center justify-center bg-gradient-to-br from-green-100 to-green-300">
    <div class="bg-white rounded-2xl p-10 shadow-xl text-center space-y-5 max-w-md">
      <h1 class="text-3xl font-bold text-primary">Rice Vendo Dashboard</h1>
      <p class="text-gray-500">Login to continue</p>
      <button @click="login" class="bg-primary text-white px-6 py-2 rounded-lg shadow hover:bg-green-700 transition">
        Sign in with Google
      </button>
    </div>
  </div>
</template>

<script setup>
import { auth, provider, signInWithPopup } from '../firebase';
import { useRouter } from 'vue-router';

const router = useRouter();
const login = async () => {
  try {
    await signInWithPopup(auth, provider);
    router.push('/dashboard');
  } catch (err) {
    alert('Login failed');
    console.error(err);
  }
};
</script>