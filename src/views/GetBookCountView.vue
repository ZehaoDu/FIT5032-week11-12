<script setup>
import { ref } from 'vue'
import axios from 'axios'

const count = ref(null)
const error = ref(null)

// Deployed Cloud Function URL
const BOOK_COUNT_URL = 'https://countbooks-vlg6ocvhma-uc.a.run.app'

const getBookCount = async () => {
  error.value = null
  try {
    const response = await axios.get(BOOK_COUNT_URL)
    const value = response?.data?.count ?? null
    if (typeof value === 'number') {
      count.value = value
    } else if (typeof value === 'string' && !isNaN(Number(value))) {
      count.value = Number(value)
    } else {
      throw new Error('Invalid response format')
    }
  } catch (e) {
    count.value = null
    error.value = 'error'
  }
}
</script>

<template>
  <div class="container mt-5">
    <h1>Book Counter</h1>
    <button class="btn btn-primary" @click="getBookCount">Get Book Count</button>

    <div class="mt-3" v-if="count !== null">
      Total number of books: {{ count }}
    </div>
    <div class="mt-3" v-else>
      {{ error || 'error' }}
    </div>
  </div>
</template>

<style scoped>
</style>


