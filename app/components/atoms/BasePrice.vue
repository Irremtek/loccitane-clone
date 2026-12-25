<script setup lang="ts">
const props = defineProps<{
  price: number
  compareAtPrice?: number
  size?: 'sm' | 'md' | 'lg'
}>()

const formatTry = (val: number) =>
  new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY', maximumFractionDigits: 0 }).format(val)
</script>

<template>
  <div class="flex items-baseline gap-2">
    <span
      :class="[
        'font-semibold text-[#1C1C1C]',
        props.size === 'lg' ? 'text-2xl' : props.size === 'sm' ? 'text-xs' : 'text-sm'
      ]"
    >
      {{ formatTry(price) }}
    </span>
    <span
      v-if="compareAtPrice && compareAtPrice > price"
      class="text-xs text-[#666666] line-through"
    >
      {{ formatTry(compareAtPrice) }}
    </span>
  </div>
</template>