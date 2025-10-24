<template>
  <div class="container min-vh-100 d-flex justify-content-center align-items-center">
    <div class="w-100" style="max-width: 420px;">
      <h1 class="h3 mb-3 text-center">Firebase Login</h1>
      <div class="mb-3">
        <input class="form-control" type="email" placeholder="Email" v-model="email" />
      </div>
      <div class="mb-3">
        <input class="form-control" type="password" placeholder="Password" v-model="password" />
      </div>
      <button class="btn btn-primary w-100" @click="login">Sign in via Firebase</button>
    </div>
  </div>
  
</template>

<script setup>
import { ref } from 'vue'
import { getAuth, signInWithEmailAndPassword } from 'firebase/auth'
import { useRouter } from 'vue-router'

const email = ref('')
const password = ref('')
const router = useRouter()
const auth = getAuth()

const login = () => {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      console.log('Firebase Login Successful!')
      router.push('/')
      console.log(auth.currentUser)
    })
    .catch((error) => {
      console.log(error.code)
    })
}
</script>

<style scoped>

</style>


