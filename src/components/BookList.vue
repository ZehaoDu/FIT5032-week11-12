<template>
  <div class="container py-4">
    <h2>Book List</h2>
    <div v-if="loading" class="text-center">
      <p>Loading books...</p>
    </div>
    <div v-else-if="books.length === 0" class="text-center">
      <p>No books found.</p>
    </div>
    <div v-else>
      <div class="row">
        <div v-for="book in books" :key="book.id" class="col-md-6 col-lg-4 mb-3">
          <div class="card">
            <div class="card-body">
              <h5 class="card-title">{{ book.name }}</h5>
              <p class="card-text">ISBN: {{ book.isbn }}</p>
              <div class="d-flex gap-2">
                <button @click="editBook(book)" class="btn btn-sm btn-warning">Edit</button>
                <button @click="deleteBook(book.id)" class="btn btn-sm btn-danger">Delete</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Edit Modal -->
    <div v-if="editingBook" class="modal show d-block" tabindex="-1" style="background-color: rgba(0,0,0,0.5)">
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 class="modal-title">Edit Book</h5>
            <button type="button" class="btn-close" @click="closeEditModal"></button>
          </div>
          <div class="modal-body">
            <div class="mb-3">
              <label for="editName" class="form-label">Name:</label>
              <input type="text" id="editName" v-model="editingBook.name" class="form-control">
            </div>
            <div class="mb-3">
              <label for="editIsbn" class="form-label">ISBN:</label>
              <input type="text" id="editIsbn" v-model="editingBook.isbn" class="form-control">
            </div>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeEditModal">Cancel</button>
            <button type="button" class="btn btn-primary" @click="saveEdit">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import db from '../firebase/init.js'
import { collection, getDocs, doc, updateDoc, deleteDoc } from 'firebase/firestore'

const books = ref([])
const loading = ref(true)
const editingBook = ref(null)

const fetchBooks = async () => {
  try {
    loading.value = true
    const querySnapshot = await getDocs(collection(db, 'books'))
    books.value = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (error) {
    console.error('Error fetching books:', error)
  } finally {
    loading.value = false
  }
}

const editBook = (book) => {
  editingBook.value = { ...book }
}

const closeEditModal = () => {
  editingBook.value = null
}

const saveEdit = async () => {
  try {
    const bookRef = doc(db, 'books', editingBook.value.id)
    await updateDoc(bookRef, {
      name: editingBook.value.name,
      isbn: Number(editingBook.value.isbn)
    })
    
    // Update local state
    const index = books.value.findIndex(book => book.id === editingBook.value.id)
    if (index !== -1) {
      books.value[index] = { ...editingBook.value }
    }
    
    closeEditModal()
    alert('Book updated successfully!')
  } catch (error) {
    console.error('Error updating book:', error)
    alert('Failed to update book. Check console for details.')
  }
}

const deleteBook = async (bookId) => {
  if (confirm('Are you sure you want to delete this book?')) {
    try {
      await deleteDoc(doc(db, 'books', bookId))
      
      // Remove from local state
      books.value = books.value.filter(book => book.id !== bookId)
      
      alert('Book deleted successfully!')
    } catch (error) {
      console.error('Error deleting book:', error)
      alert('Failed to delete book. Check console for details.')
    }
  }
}

onMounted(() => {
  fetchBooks()
})
</script>

<style scoped>
.card {
  height: 100%;
}
</style>
