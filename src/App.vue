
<template>
  <v-app>
  <div>
  <RouterView/>

  </div>
  </v-app>
</template>


<script setup>
import { RouterView } from 'vue-router'

</script>

<style>

html,body{
  overflow-x: hidden; 
  scroll-behavior:smooth;
  margin: 0%;
  padding: 0%;
  font-family:'Poppins', sans-serif; 
  box-sizing: border-box; 
  background-color: var(--bg-card);   
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
*{
  scroll-behavior: smooth;
}

</style>
