<template>
    <!-- <header class="header"> -->
    <!-- <span class="logo"><span>Football</span>Standings</span> -->
    <!-- <nav class="nav"> -->
      <!-- <button v-for="league in leagues" :key="league.id" 
      :class="['nav-btn', { active: selectedLeague === league.id }]"
      @click="selectLeague(league.id)">
        <span :class="`flag ${league.flag}`"></span>
        {{ league.name }}
      </button> -->


      <!-- Dark mode toggle -->
      <!-- <button class="dark-btn" @click="toggleDarkMode">
        <span v-if="isDarkMode">☀️</span>
        <span v-else>🌙</span>
      </button> -->

      <!-- Language menu -->
      <!-- <select class="lang-select" v-model="lang">
        <option value="en">En</option>
        <option value="ar">Ar</option>
      </select> -->

    <!-- </nav> -->
    <!-- </header> -->

  <header class="header">

    <div class="top-row">
      <span class="logo"><span>Football</span>Standings</span>
      <div class="controls">
        <button class="dark-btn" @click="toggleDarkMode">
          <span v-if="isDarkMode">☀️</span>
          <span v-else>🌙</span>
        </button>
        <select class="lang-select" v-model="lang">
          <option value="en">En</option>
          <option value="ar">Ar</option>
        </select>
      </div>
    </div>

    <nav class="nav">
      <button v-for="league in leagues" :key="league.id"
        :class="['nav-btn', { active: selectedLeague === league.id }]"
        @click="selectLeague(league.id)">
        <span :class="`flag ${league.flag}`"></span>
        {{ league.name }}
      </button>
    </nav>
  </header>
</template>
<script setup>
import { ref, inject } from "vue";
import { store } from "../store/store.js";
import { storeToRefs } from "pinia";

const lang = inject("lang");

const standingTableStore = store();
const { leagues, selectedLeague, isDarkMode } = storeToRefs(standingTableStore);
const { selectLeague, toggleDarkMode } = standingTableStore;
</script>

<style lang="css">
    .header {
      background: var(--bg-card);   
      border-bottom: 1px solid var(--border);
      padding: 0 3rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      height: 64px;
    }

    .top-row {
      display: flex;
      align-items: center;
      gap: 16px;
}

    .logo {
      font-size: 18px;
      font-weight: 600;
      color: var(--text-primary);
      letter-spacing: -0.3px;
    }

    .logo span { color: #1a56db; }

    .nav {
      display: flex;
      align-items: center;
      gap: 2px;
    }

    .nav-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      background: none;
      border: none;
      cursor: pointer;
      padding: 12px 25px 12px 3px;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 400;
      color: var(--text-secondary);
      transition: background 0.15s, color 0.15s;
      font-family: inherit;
      white-space: nowrap;
      position: relative;
      text-align: center;
    }

    .nav-btn .flag {
      width: 20px;
      height: 14px;
      border-radius: 2px;
      display: block;
    }

    .nav-btn:hover {
     background: var(--hover);
     color: var(--text-primary);
    }

    .nav-btn.active {
      color: #1a56db;
      font-weight: 500;
    }
    


  /* for dark mode */
  .dark-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 8px;
  border-radius: 8px;
  font-size: 18px;
  margin-left: 8px;
  transition: background 0.15s;
}

.dark-btn:hover { background: var(--hover); }

.lang-select {
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text-primary);
  font: inherit;
  padding: 8px 12px;
  margin-left: 8px;
  cursor: pointer;
}

.lang-select:focus {
  outline: none;
  border-color: #1a56db;
}

/* Light - default */
:root {
  --bg: #f5f5f5;
  --bg-card: #ffffff;
  --text-primary: #111827;
  --text-secondary: #6b7280;
  --border: #e5e7eb;
  --border-row: #f3f4f6;
  --hover: #f9fafb;
}

/* Dark */
:root.dark {
  --bg: #111827;
  --bg-card: #1f2937;
  --text-primary: #f9fafb;
  --text-secondary: #9ca3af;
  --border: #374151;
  --border-row: #374151;
  --hover: #374151;
}


@media (max-width: 768px) {

  .header {
    flex-wrap: wrap;
    height: auto;
    padding: 0 1rem;
  }

  .top-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    padding: 12px 0;
    flex-wrap: wrap;
  }

  .nav {
    width: 100%;
    padding-bottom: 8px;
    gap: 4px;
    justify-content: center;

  }

  .nav-btn {
    padding: 12px 20px 12px 10px;
    font-size: 14px;
    flex-shrink: 0;
  }

  .controls {
    display: flex;
    align-items: center;
    gap: 4px;
  }
}
@media (max-width: 450px) {
  .nav{
    gap: 0px;
    text-align: center;
    flex-wrap: wrap;
  }
  .nav-btn {
    padding: 12px 15px 12px 0px;
    text-align: center;
    gap: 0px;
  }
}
</style>