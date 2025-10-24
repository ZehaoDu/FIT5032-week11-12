<template>
  <div class="container py-4">
    <div class="header">
      <h1>WEATHER APP</h1>
      <div class="search-bar">
        <input
          type="text"
          v-model="city"
          placeholder="Enter city name"
          class="search-input"
        />
        <button @click="searchByCity" class="search-button">Search</button>
      </div>
      <div v-if="errorMessage" class="text-danger mt-2">{{ errorMessage }}</div>
    </div>

    <!--The <main> tag in HTML is used to specify the main content of a document-->
    <main>
      <!--If there are no data returned, then skip rendering the information-->
      <div v-if="weatherData">
        <!--Display the weather data attribute returned from API-->
        <h2>
          {{ weatherData.name }}, {{ weatherData.sys.country }}
        </h2>
        <div>
          <!--The image source of the weather icon comes from computed iconUrl-->
          <img :src="iconUrl" alt="Weather Icon" />
          <p>{{ temperature }} °C</p>
        </div>
        <!-- weather[0] means the current weather according to the API JSON structure -->
        <span>{{ weatherData.weather[0].description }}</span>
      </div>
    </main>
  </div>
  
</template>

<script>
// The info section in 10.1.1 provided detailed information about this package
import axios from 'axios'

// Follow 10.1.2 to obtain your API key
const apikey = '6ea8242ea5bd78dcc111133b3c0836c2'

export default {
  name: 'WeatherView',
  data() {
    return {
      city: '',
      weatherData: null,
      hourlyForecast: [],
      dailyForecast: [],
      errorMessage: ''
    }
  },
  // computed properties derive values from reactive state
  computed: {
    // Convert Kelvin to Celsius if using default units
    // You may also set units=metric in API URL instead
    temperature() {
      // Using units=metric in request, no conversion needed
      return this.weatherData ? Math.round(this.weatherData.main.temp) : null
    },
    // Current weather icon URL
    iconUrl() {
      return this.weatherData
        ? `https://openweathermap.org/img/wn/${this.weatherData.weather[0].icon}@2x.png`
        : null
    }
  },
  // step 1: detect current location; step 2: fetch weather for that location
  mounted() {
    this.fetchCurrentLocationWeather()
  },
  methods: {
    async fetchCurrentLocationWeather() {
      if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(async (position) => {
          const { latitude, longitude } = position.coords
          const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${apikey}&units=metric`
          await this.fetchWeatherData(url)
        })
      }
    },
    async searchByCity() {
      if (!this.city) return
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(this.city)}&appid=${apikey}&units=metric`
      await this.fetchWeatherData(url)
    },
    async fetchWeatherData(url) {
      try {
        const response = await axios.get(url)
        // Returned data from API is stored as JSON in weatherData
        this.weatherData = response.data
        this.errorMessage = ''
      } catch (error) {
        console.error('Error fetching weather data:', error)
        this.weatherData = null
        if (error?.response?.status === 401) {
          this.errorMessage = 'API key invalid or not yet active (401). Verify email and retry in ~10 minutes.'
        } else if (error?.message?.includes('ERR_BLOCKED_BY_CLIENT')) {
          this.errorMessage = 'Request blocked by browser extension (e.g., ad blocker). Disable it for this site.'
        } else {
          this.errorMessage = 'Failed to fetch weather data. Please try again later.'
        }
      }
    }
  }
}
</script>

<style scoped>
.header {
  margin-bottom: 1rem;
}
.search-bar {
  display: flex;
  gap: 0.5rem;
}
.search-input {
  max-width: 240px;
}
</style>