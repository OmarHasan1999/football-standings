<template>
  <div>
    <LeagueSelect/>
    <SeasonSelect/>
    <StandingTable/>
  </div>
</template>
<script setup>
import LeagueSelect from '@/components/LeagueSelect.vue'
import SeasonSelect from '@/components/SeasonSelect.vue'  
import StandingTable from '@/components/StandingTable.vue'

import { ref, provide } from "vue";
const lang = ref("en");
provide("lang", lang);
</script>
<style lang="css">
  
</style>
