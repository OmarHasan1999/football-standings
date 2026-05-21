import axios from "axios";
import { defineStore } from "pinia";


export const store = defineStore("standingTable", {
    state: () => ({
        data:[],
        loading: false,
        error : null,
        cache: {}, // for caching API responses (for do not fetch data again if already fetched for the same league and season)
        selectedLeague: "140",
        selectedSeason: "2023",

        leagues: [
            { id: "140", name: "La Liga", flag: "flag-es" },
            { id: "78",  name: "Bundesliga", flag: "flag-de" },
            { id: "39",  name: "Premier League", flag: "flag-en" },
        ],

        seasons: ["2024","2023", "2022"],

        isDarkMode: false, // for dark mode
    }),

    actions: {
        async getLeagues(){

            const key = `${this.selectedLeague}_${this.selectedSeason}`
            // Check if the data for the selected league and season is already in the cache
            if (this.cache[key]) {
                this.data = this.cache[key]
                return
            }
            this.loading = true
            this.error = null
            try {
            const response = await axios.get("https://v3.football.api-sports.io/standings",
            {
                params: {
                    league: this.selectedLeague,
                    season: this.selectedSeason
                },
                headers: {            
                    "x-apisports-key": import.meta.env.VITE_RAPIDAPI_KEY,
                }
            }
        )
            this.data = response.data.response[0].league.standings[0]
            // Store the fetched data in the cache
            this.cache[key] = this.data

    }         
        catch (error) {
            this.error = error.message || "An error occurred while fetching data."
        } 
        finally {
            this.loading = false
        }
        },

        // for filter data by league and season
        selectLeague(leagueId) {
            this.selectedLeague = leagueId
            this.getLeagues()
        },

        selectSeason(season) {
            this.selectedSeason = season
            this.getLeagues()
        },

        // for toggle dark mode
        toggleDarkMode() {
            this.isDarkMode = !this.isDarkMode
            document.documentElement.classList.toggle("dark", this.isDarkMode)
        }
}})