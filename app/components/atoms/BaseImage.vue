<script setup lang="ts">
import { ref, watch } from 'vue'

const props = withDefaults(defineProps<{
  src: string
  alt: string
  aspect?: 'square' | 'hero' | 'card'
}>(), {
  aspect: 'card'
})

const fallback = 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=900&q=80'
const currentSrc = ref<string>(props.src || fallback)

watch(
  () => props.src,
  (next: string) => {
    currentSrc.value = next || fallback
  }
)
</script>

<template>
  <img
    :src="currentSrc"
    :alt="alt"
    loading="lazy"
    :class="[
      'h-full w-full object-cover transition duration-500',
      aspect === 'hero' ? 'max-h-[560px]' : 'aspect-[4/5]'
    ]"
    @error="currentSrc = fallback"
  />
</template>