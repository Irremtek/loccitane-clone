<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'outline' | 'gold' | 'ghost'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  block?: boolean
}>(), {
  variant: 'primary',
  type: 'button',
  disabled: false,
  loading: false,
  block: false
})
</script>

<template>
  <button
    :type="type"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] transition disabled:cursor-not-allowed disabled:opacity-50',
      block ? 'w-full' : '',
      variant === 'primary' && 'bg-[#1C1C1C] px-6 py-3 text-white hover:bg-[#D4A017] hover:text-[#1C1C1C]',
      variant === 'gold' && 'bg-[#D4A017] px-6 py-3 text-[#1C1C1C] hover:bg-[#B5840E] hover:text-white',
      variant === 'outline' && 'border border-[#1C1C1C] bg-transparent px-6 py-3 text-[#1C1C1C] hover:bg-[#1C1C1C] hover:text-white',
      variant === 'ghost' && 'px-3 py-2 text-[#1C1C1C] hover:bg-[#F2EDE4]'
    ]"
  >
    <span v-if="loading" class="h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent" />
    <slot />
  </button>
</template>