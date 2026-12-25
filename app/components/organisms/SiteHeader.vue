
     <script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../../stores/cart'
import { useFavoritesStore } from '../../stores/favorites'
import { useUiStore } from '../../stores/ui'

const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const router = useRouter()

const query = ref('')

const navItems = [
  { label: 'Çok Satanlar', to: '/category/el-bakimi?sort=rating' },
  { label: 'Yüz Bakımı', to: '/category/yuz-bakimi' },
  { label: 'Vücut Bakımı', to: '/category/vucut-bakimi' },
  { label: 'El Bakımı', to: '/category/el-bakimi' },
  { label: 'Parfüm', to: '/category/parfum' },
  { label: 'Hediye Setleri', to: '/category/hediye-setleri' },
  { label: 'Eko Yedekler', to: '/category/eko-yedek' },
  { label: 'Kampanyalar', to: '/campaign/sezon-firsatlari' }
]

const submitSearch = () => {
  const trimmed = query.value.trim()
  router.push(trimmed ? { path: '/search', query: { q: trimmed } } : '/search')
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-[#E5E0D8] bg-white text-[#1C1C1C]">
    <!-- Üst Duyuru Bandı -->
    <div class="bg-[#1C1C1C] px-4 py-2 text-center text-[11px] tracking-[0.12em] text-[#FAF8F5]">
      Provence&apos;tan ücretsiz kargo avantajı · Seçili serilerde <span class="text-[#D4A017]">Eko Yedek</span> fırsatları
    </div>

    <!-- Ana Header Satırı -->
    <div class="loc-container flex h-20 items-center justify-between gap-4">
      <div class="flex items-center gap-3">
        <button
          type="button"
          aria-label="Menüyü Aç"
          class="flex h-10 w-10 items-center justify-center border border-[#E5E0D8] text-[#1C1C1C] transition hover:border-[#D4A017]"
          @click="ui.mobileMenuOpen = true"
        >
          <span class="text-lg leading-none">☰</span>
        </button>

        <NuxtLink to="/" class="flex flex-col leading-none">
          <span class="font-serif text-2xl font-bold tracking-[0.22em] text-[#1C1C1C]">L&apos;OCCITANE</span>
          <span class="mt-1 text-[9px] uppercase tracking-[0.35em] text-[#D4A017]">en Provence</span>
        </NuxtLink>
      </div>

      <!-- Arama Çubuğu -->
      <form class="hidden max-w-md flex-1 md:flex" @submit.prevent="submitSearch">
        <input
          v-model="query"
          type="search"
          placeholder="Karite, Badem, Immortelle ara..."
          class="w-full border border-r-0 border-[#E5E0D8] bg-[#FAF8F5] px-4 py-2.5 text-sm text-[#1C1C1C] outline-none focus:border-[#1C1C1C]"
        />
        <button
          type="submit"
          class="bg-[#1C1C1C] px-6 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#333333]"
        >
          Ara
        </button>
      </form>

      <!-- Sağ Hızlı Aksiyonlar -->
      <div class="flex items-center gap-3 text-xs font-medium">
        <NuxtLink to="/account" class="hidden px-2 py-2 transition hover:text-[#B5840E] sm:inline-block">
          Hesabım
        </NuxtLink>
        <NuxtLink to="/account/favorites" class="hidden px-2 py-2 transition hover:text-[#B5840E] sm:inline-block">
          Favoriler ({{ favorites.count }})
        </NuxtLink>
        <NuxtLink
          to="/cart"
          class="border border-[#1C1C1C] px-4 py-2 transition hover:bg-[#1C1C1C] hover:text-white"
        >
          Sepet ({{ cart.totalQuantity }})
        </NuxtLink>
      </div>
    </div>

    <!-- Masaüstü Kategori Şeridi -->
    <nav class="hidden border-t border-[#E5E0D8] bg-[#FAF8F5] lg:block">
      <ul class="loc-container flex items-center justify-center gap-7 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em]">
        <li v-for="item in navItems" :key="item.label">
          <NuxtLink :to="item.to" class="transition hover:text-[#B5840E]">
            {{ item.label }}
          </NuxtLink>
        </li>
      </ul>
    </nav>
  </header>
</template>