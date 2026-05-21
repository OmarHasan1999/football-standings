<template>
    <div class="table-wrapper">

      <!-- Spinner -->
    <div v-if="loading" class="spinner-wrapper">
      <div class="spinner"></div>
    </div>

    <!-- Error -->
    <div v-else-if="error" class="error">
      {{ error }}
    </div>

    <table v-else>
      <thead>
        <tr>
          <th class="team-col"></th>
          <th></th>
          <th v-for="header,i in headers[lang]" :key="i">{{ header }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="team in data" :key="team.team.id">
          <td class="pos">{{ team.rank }}</td>
          <td class="team-col">
            <div class="team-cell">
              <img class="team-logo" :src="team.team.logo" alt="image of the team"/>
              <span class="team-name">{{ team.team.name }}</span>
            </div>
          </td>
          <td>{{ team.all.played }}</td>
          <td>{{ team.all.win }}</td>
          <td>{{ team.all.draw }}</td>
          <td>{{ team.all.lose }}</td>
          <td>{{ team.all.goals.for }}</td>
          <td>{{ team.all.goals.against }}</td>
          <td>{{ team.goalsDiff }}</td>
          <td class="pts">{{ team.points }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { store } from "../store/store.js";
import { storeToRefs } from "pinia";
import { onMounted, watch, inject } from "vue";
const standingTableStore = store();
const { data, loading, error } = storeToRefs(standingTableStore);
const { getLeagues, selectLeague, selectSeason } = standingTableStore;

const lang = inject("lang");
const headers = {
    en: [ "P", "W", "D", "L", "GF", "GA", "GD", "PTS" ],
    ar: [ "لعب", "فوز", "تعادل", "خسارة", "له", "عليه", "الفرق", "نقاط" ]
}

onMounted(() => {
    getLeagues();
})

// Watch for changes in selectedLeague and selectedSeason to fetch new data
watch([() => standingTableStore.selectedLeague, () => standingTableStore.selectedSeason], () => {
    if (standingTableStore.selectedLeague && standingTableStore.selectedSeason) {
        getLeagues();
    }
})

</script>
<style lang="css">
    .table-wrapper {
      background: var(--bg-card);
      border: 1px solid var(--border);
      overflow: hidden;
      width: 100%;
      box-sizing: border-box;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      background: var(--bg-card);
    }
    
    thead th:first-child,
    tbody td:first-child {
      padding-left: 3rem;
      text-align: center;
}

    thead tr {
      border-bottom: 1px solid var(--border);
      width: 100%;
    }

    thead th {
      padding: 12px 16px;
      font-size: 12px;
      font-weight: 500;
      color: var(--text-secondary);;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      text-align: center;
    }

    thead th.team-col { text-align: left; }

    tbody tr {
      border-bottom: 1px solid var(--border-row);
      transition: background 0.12s;
    }

    tbody tr:last-child { border-bottom: none; }
    tbody tr:hover { background: var(--hover); }

    tbody td {
      padding: 14px 16px;
      font-size: 14px;
      color: var(--text-primary);
      text-align: center;
    }

    .pos {
      font-size: 13px;
      font-weight: 500;
      color: var(--text-secondary);
      width: 40px;
    }

    .team-col { text-align: left; }

    .team-cell {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .team-logo {
      width: 28px;
      height: 28px;
      object-fit: contain;
      flex-shrink: 0;
    }

    .team-name {
      font-size: 14px;
      font-weight: 500;
      color: var(--text-primary);
    }

    .pts {
      font-weight: 600;
      color: var(--text-primary);
    }

    .pos-indicator {
      display: inline-block;
      width: 3px;
      height: 20px;
      border-radius: 2px;
      margin-right: 10px;
      vertical-align: middle;
    }

    /* // Spinner styles */
    .spinner-wrapper {
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 4rem 2rem;
      background: var(--bg-card);
      width: 100%;
      min-height: 100vh;
    }

    .spinner {
      border: 4px solid var(--border);
      border-top: 4px solid #1a56db;
      border-radius: 50%;
      width: 40px;
      height: 40px;
      animation: spin 1.8s linear infinite;
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }


    /* Mobile */
@media (max-width: 768px) {

  .table-wrapper {
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }

  table {
    min-width: 600px;
  }

 thead th:first-child,
  tbody td:first-child {
    position: sticky;
    left: 0;
    z-index: 1;
    background: var(--bg-card);
    padding-left: 1rem;
  }

  thead th:nth-child(2),
  tbody td:nth-child(2) {
    position: sticky;
    left: 40px;  /* ← نفس عرض عمود الـ rank */
    z-index: 1;
    background: var(--bg-card);
  }
  tbody td,
  thead th {
    padding: 10px 10px;
    font-size: 13px;
  }

  .team-name {
    font-size: 13px;
  }

  .team-logo {
    width: 23px;
    height: 23px;
  }

  .team-cell {
    gap: 8px;
  }
}
</style>