<script setup lang="ts">
import SiteHeader from '../components/organisms/SiteHeader.vue'
import SiteFooter from '../components/organisms/SiteFooter.vue'

const menu = [
  { label: 'Profilim', to: '/account' },
  { label: 'Siparişlerim', to: '/account/orders' },
  { label: 'Adreslerim', to: '/account/addresses' },
  { label: 'Favorilerim', to: '/account/favorites' },
  { label: 'Yorumlarım', to: '/account/reviews' }
]
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-[#1C1C1C]">
    <SiteHeader />
    <div class="loc-container grid flex-1 grid-cols-1 gap-8 py-10 md:grid-cols-4">
      <aside class="border border-[#E5E0D8] bg-[#FAF8F5] p-6">
        <h2 class="font-serif text-2xl font-semibold">Hesabım</h2>
        <nav class="mt-4 flex flex-col gap-2 text-sm">
          <NuxtLink
            v-for="item in menu"
            :key="item.to"
            :to="item.to"
            class="px-3 py-2 transition hover:bg-white hover:text-[#B5840E]"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </aside>
      <main class="md:col-span-3">
        <slot />
      </main>
    </div>
    <SiteFooter />
  </div>
</template>