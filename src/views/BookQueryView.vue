<template>
  <div class="container py-4">
    <div class="row justify-content-center">
      <div class="col-md-8">
        <h1>Book Query</h1>
        <p class="text-muted">Use Firestore queries with where, orderBy, and limit clauses</p>
        
        <!-- Query Form -->
        <div class="card mb-4">
          <div class="card-header">
            <h5>Query Options</h5>
          </div>
          <div class="card-body">
            <div class="row">
              <div class="col-md-6">
                <div class="mb-3">
                  <label for="searchName" class="form-label">Search by Name (contains):</label>
                  <input type="text" id="searchName" v-model="searchName" class="form-control" placeholder="Enter book name">
                </div>
                <div class="mb-3">
                  <label for="minIsbn" class="form-label">Minimum ISBN:</label>
                  <input type="number" id="minIsbn" v-model="minIsbn" class="form-control" placeholder="Enter minimum ISBN">
                </div>
              </div>
              <div class="col-md-6">
                <div class="mb-3">
                  <label for="orderByField" class="form-label">Order By:</label>
                  <select id="orderByField" v-model="orderByField" class="form-select">
                    <option value="name">Name</option>
                    <option value="isbn">ISBN</option>
                  </select>
                </div>
                <div class="mb-3">
                  <label for="limitCount" class="form-label">Limit Results:</label>
                  <select id="limitCount" v-model="limitCount" class="form-select">
                    <option value="">No Limit</option>
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                  </select>
                </div>
              </div>
            </div>
            <div class="d-flex gap-2">
              <button @click="executeQuery" class="btn btn-primary">Execute Query</button>
              <button @click="clearQuery" class="btn btn-secondary">Clear</button>
              <button @click="showAllBooks" class="btn btn-info">Show All Books</button>
            </div>
          </div>
        </div>

        <!-- Query Results -->
        <div class="card">
          <div class="card-header d-flex justify-content-between align-items-center">
            <h5>Query Results</h5>
            <span class="badge bg-primary">{{ queryResults.length }} books found</span>
          </div>
          <div class="card-body">
            <div v-if="loading" class="text-center">
              <p>Loading...</p>
            </div>
            <div v-else-if="queryResults.length === 0" class="text-center">
              <p class="text-muted">No books found matching your criteria.</p>
            </div>
            <div v-else>
              <div class="row">
                <div v-for="book in queryResults" :key="book.id" class="col-md-6 col-lg-4 mb-3">
                  <div class="card">
                    <div class="card-body">
                      <h6 class="card-title">{{ book.name }}</h6>
                      <p class="card-text small">ISBN: {{ book.isbn }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import db from '../firebase/init.js'
import { collection, query, where, orderBy, limit, getDocs } from 'firebase/firestore'

const searchName = ref('')
const minIsbn = ref('')
const orderByField = ref('name')
const limitCount = ref('')
const queryResults = ref([])
const loading = ref(false)
// removed lastQuery panel

const executeQuery = async () => {
  try {
    loading.value = true
    let q = collection(db, 'books')
    
    // Build query based on conditions
    const conditions = []
    
    // Add where conditions
    if (searchName.value.trim()) {
      q = query(q, where('name', '>=', searchName.value.trim()))
      conditions.push(`where('name', '>=', '${searchName.value.trim()}')`)
    }
    
    if (minIsbn.value) {
      q = query(q, where('isbn', '>=', Number(minIsbn.value)))
      conditions.push(`where('isbn', '>=', ${minIsbn.value})`)
    }
    
    // Add orderBy
    q = query(q, orderBy(orderByField.value))
    conditions.push(`orderBy('${orderByField.value}')`)
    
    // Add limit
    if (limitCount.value) {
      q = query(q, limit(Number(limitCount.value)))
      conditions.push(`limit(${limitCount.value})`)
    }
    
    // Execute query
    const querySnapshot = await getDocs(q)
    queryResults.value = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    
    
    
  } catch (error) {
    console.error('Error executing query:', error)
    alert('Error executing query. Check console for details.')
  } finally {
    loading.value = false
  }
}

const clearQuery = () => {
  searchName.value = ''
  minIsbn.value = ''
  orderByField.value = 'name'
  limitCount.value = ''
  queryResults.value = []
  
}

const showAllBooks = async () => {
  try {
    loading.value = true
    const querySnapshot = await getDocs(collection(db, 'books'))
    queryResults.value = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
    
  } catch (error) {
    console.error('Error fetching all books:', error)
    alert('Error fetching books. Check console for details.')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.card {
  margin-bottom: 1rem;
}
 
</style>
