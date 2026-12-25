<template>
  <div class="min-h-screen bg-[#FAF8F5] text-[#1C1C1C]">
    <header class="border-b border-[#E5E0D8] bg-white">
      <div class="loc-container flex h-20 items-center justify-between">
        <NuxtLink to="/" class="font-serif text-2xl font-bold tracking-[0.2em]">L’OCCITANE</NuxtLink>
        <div class="flex items-center gap-4 text-xs uppercase tracking-[0.14em] text-[#666666]">
          <span class="font-semibold text-[#1C1C1C]">1. Adres</span>
          <span>→</span>
          <span>2. Kargo</span>
          <span>→</span>
          <span>3. Ödeme</span>
        </div>
        <NuxtLink to="/cart" class="text-xs underline">Sepete Dön</NuxtLink>
      </div>
    </header>
    <main class="loc-container py-10">
      <slot />
    </main>
  </div>
</template>