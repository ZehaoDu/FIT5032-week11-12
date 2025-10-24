<template>
  <div class="container py-4">
    <h1>All Books (JSON)</h1>
    <div v-if="loading">Loading...</div>
    <div v-else>
      <pre>{{ jsonOutput }}</pre>
    </div>
  </div>
  
</template>

<script setup>
import { ref, onMounted } from 'vue'
import db from '../firebase/init.js'
import { collection, getDocs } from 'firebase/firestore'

const loading = ref(true)
const jsonOutput = ref('[]')

const loadAllBooks = async () => {
  try {
    const snap = await getDocs(collection(db, 'books'))
    const books = snap.docs.map(d => ({ id: d.id, ...d.data() }))
    jsonOutput.value = JSON.stringify(books, null, 2)
  } catch (e) {
    jsonOutput.value = JSON.stringify({ error: 'Failed to load books' }, null, 2)
  } finally {
    loading.value = false
  }
}

onMounted(loadAllBooks)
</script>

<style scoped>
pre {
  background: #f8f9fa;
  padding: 12px;
  border-radius: 6px;
  max-height: 60vh;
  overflow: auto;
}
</style>


