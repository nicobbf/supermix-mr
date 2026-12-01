<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  light: { type: Boolean, default: false },
})
</script>

<template>
  <RouterLink class="brand" :class="{ 'brand-light': light }" to="/">
    <span class="brand-mark" aria-hidden="true"><i></i><i></i><i></i></span>
    <span>supermix</span>
  </RouterLink>
</template>
