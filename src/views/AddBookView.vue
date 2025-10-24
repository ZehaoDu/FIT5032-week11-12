<template>
    <div class="container py-4">
        <div class="row justify-content-center">
            <div class="col-md-6">
                <h1>Add Book</h1>
                <form @submit.prevent="addBook">
                    <div>
                        <label for="isbn">ISBN: </label>
                        <input type="text" id="isbn" v-model="isbn" required/>
                    </div>
                    <div>  
                        <label for="name">Name: </label>
                        <input type="text" id="name" v-model="name" required/>
                    </div>
                    <button type="submit">Add Book</button>
                </form>
            </div>
        </div>
        <BookList />
    </div>
</template>
<script>
import { ref } from 'vue'
import db from '../firebase/init.js'
import { collection, addDoc } from 'firebase/firestore'
import BookList from '../components/BookList.vue'

export default {
  components: { BookList },
  setup() {
    const isbn = ref('')
    const name = ref('')

    const addBook = async () => {
      try {
        const isbnNumber = Number(isbn.value)
        if (isNaN(isbnNumber)) {
          alert('ISBN must be a valid number')
          return
        }

        await addDoc(collection(db, 'books'), {
          isbn: isbnNumber,
          name: name.value
        })

        isbn.value = ''
        name.value = ''
        alert('Book added successfully!')
      } catch (error) {
        console.error('Error adding book:', error)
        alert('Failed to add book. Check console for details.')
      }
    }
    return {
      isbn,
      name,
      addBook
    }
  }
}
</script>
