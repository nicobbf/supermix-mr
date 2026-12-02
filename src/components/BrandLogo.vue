<script setup>
import { RouterLink } from 'vue-router'

defineProps({
  light: { type: Boolean, default: false },
})
</script>

<template>
  <RouterLink class="brand" :class="{ 'brand-light': light }" to="/">
    <img class="brand-logo" src="/img/core-img/logo.png" alt="" />
    <span>supermix</span>
  </RouterLink>
</template>
