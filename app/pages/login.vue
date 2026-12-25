<script setup lang="ts">
definePageMeta({ layout: 'auth' })
import { ref } from 'vue'
import { useAuth } from '../composables/useAuth'
import BaseButton from '../components/atoms/BaseButton.vue'
const email = ref('')
const { loginDemo } = useAuth()
const submit = () => { loginDemo(email.value || 'musteri@loccitane.com.tr'); navigateTo('/account') }
</script>
<template>
  <form class="space-y-4" @submit.prevent="submit">
    <h1 class="font-serif text-2xl text-center">Giriş Yap</h1>
    <input v-model="email" type="email" required placeholder="E-posta" class="w-full border border-[#E5E0D8] px-3 py-2 text-sm" />
    <input type="password" required placeholder="Şifre" class="w-full border border-[#E5E0D8] px-3 py-2 text-sm" />
    <BaseButton block type="submit">Giriş</BaseButton>
  </form>
</template>
