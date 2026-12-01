<script setup>
import { computed } from 'vue'

defineOptions({ inheritAttrs: false })

const props = defineProps({
  as: { type: String, default: 'article' },
  variant: { type: String, default: 'default' },
})

const variants = {
  default: 'min-w-0 rounded-lg border border-line bg-white',
  metric: 'min-h-[132px] rounded-lg border border-line bg-white p-[16px_18px_14px]',
  featured: 'min-h-[132px] rounded-lg border border-[#e1ebd4] bg-gradient-to-br from-[#fbfdf7] to-[#f6f9ef] p-[16px_18px_14px]',
  panel: 'min-w-0 min-h-[254px] rounded-lg border border-line bg-white',
  focus: 'relative min-w-0 overflow-hidden rounded-lg border border-line bg-[#eef4e5] p-5',
}

const classes = computed(() => [
  variants[props.variant] || variants.default,
  props.variant === 'focus' ? 'focus-panel' : '',
])
</script>

<template>
  <component :is="as" v-bind="$attrs" :class="classes">
    <slot />
  </component>
</template>
