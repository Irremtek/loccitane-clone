<script setup lang="ts">
import SiteHeader from '../components/organisms/SiteHeader.vue'
import SiteFooter from '../components/organisms/SiteFooter.vue'
import SideNavDrawer from '../components/organisms/SideNavDrawer.vue'
import { useUiStore } from '../stores/ui'

const ui = useUiStore()
</script>

<template>
  <div class="flex min-h-screen flex-col bg-white text-[#1C1C1C]">
    <SiteHeader />
    <SideNavDrawer :open="ui.mobileMenuOpen" @close="ui.mobileMenuOpen = false" />
    <main class="flex-1">
      <slot />
    </main>
    <SiteFooter />
  </div>
</template>