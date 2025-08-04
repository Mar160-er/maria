<template>
  <div style="padding: 40px;">
    <h1 style="color: green;">✅ HomeView is Loaded!</h1>
    <HelloWorld />
  </div>
</template>

<script>
import { defineComponent } from 'vue';
import HelloWorld from '../components/HelloWorld.vue';

export default defineComponent({
  name: 'HomeView',
  components: {
    HelloWorld
  }
});
</script>
