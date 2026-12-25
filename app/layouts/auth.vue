<template>
  <div class="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] px-4 py-12">
    <NuxtLink to="/" class="mb-8 text-center">
      <span class="block font-serif text-3xl font-bold tracking-[0.22em] text-[#1C1C1C]">L’OCCITANE</span>
      <span class="text-[10px] uppercase tracking-[0.35em] text-[#D4A017]">en Provence</span>
    </NuxtLink>
    <div class="w-full max-w-md border border-[#E5E0D8] bg-white p-8 shadow-sm">
      <slot />
    </div>
  </div>
</template>