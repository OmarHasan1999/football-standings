<template>
<div class="season-bar">
    <span class="season-label">Season</span>
    <select class="season-select"
    :value="selectedSeason"
    @change="selectSeason($event.target.value)"
    >
      <option v-for="season in seasons" :key="season" :value="season">
        {{ season }}/ {{ Number(season) + 1 }}
      </option>
    </select>
</div>
</template>

<script setup>
import { store } from "../store/store.js";
import { storeToRefs } from "pinia";
const standingTableStore = store();
const { seasons, selectedSeason } = storeToRefs(standingTableStore);
const { selectSeason } = standingTableStore;
</script>


<style lang="css">
    .season-bar {
      display: flex;
      align-items: center;
      gap: 10px;
      padding-top:3rem;
      padding-left: 3rem;
      background: var(--bg-card);   
    }

    .season-label {
      font-size: 14px;
      color: var(--text-secondary);
    }

    .season-select {
      appearance: none;
      background: var(--bg-card);
      border-radius: 8px;
      padding: 5px 36px 5px 14px;
      font-size: 14px;
      font-weight: 500;
      color: var(--text-primary);
      cursor: pointer;
      font-family: inherit;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 12px center;
      transition: border-color 0.15s;
    }

    .season-select:hover { border-color: var(--border); }
    .season-select:focus { outline: none; border-color: var(--text-primary); }

    @media (max-width:768px) {
      .season-bar {
        padding-left: 1rem;
      }
      .season-select {
        padding: 5px 30px 5px 10px;
        background-position: right 8px center;
      }
    }
</style>