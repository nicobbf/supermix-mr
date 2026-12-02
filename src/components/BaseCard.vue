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
  featured: 'min-h-[132px] rounded-lg border border-[#e5e0f2] bg-gradient-to-br from-[#fbfaff] to-[#f4f1fb] p-[16px_18px_14px]',
  panel: 'min-w-0 min-h-[254px] rounded-lg border border-line bg-white',
  focus: 'relative min-w-0 overflow-hidden rounded-lg border border-line bg-[#f1eff8] p-5',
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
