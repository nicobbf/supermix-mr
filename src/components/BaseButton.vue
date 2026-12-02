<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  to: { type: [String, Object], default: null },
  variant: { type: String, default: 'primary' },
  size: { type: String, default: 'default' },
  type: { type: String, default: 'button' },
  disabled: { type: Boolean, default: false },
})

const tag = computed(() => (props.to ? RouterLink : 'button'))
const sizeClasses = {
  default: 'min-h-[47px] gap-[22px] px-[21px] text-[13px]',
  small: 'min-h-10 gap-4 px-[17px] text-xs',
  compact: 'min-h-[39px] gap-[18px] px-[14px] text-[10px]',
  nav: 'min-h-0 justify-start gap-[10px] rounded-[5px] px-2 py-[9px] text-left text-[10px]',
  round: 'h-[42px] min-h-0 w-[42px] gap-0 rounded-full p-0 text-[15px]',
}
const variantClasses = {
  primary: 'border-transparent bg-brand-blue text-white shadow-[0_5px_15px_rgba(35,0,128,0.18)] hover:bg-brand-blue-dark',
  outline: 'border-[#e2deed] bg-transparent text-ink hover:border-brand-blue hover:bg-white',
  dark: 'border-transparent bg-ink text-white hover:bg-[#302a45]',
  ghost: 'border-transparent bg-transparent text-[#777383] hover:bg-[#f1eff8] hover:text-[#302a45]',
  circle: 'border-[#e2deed] bg-transparent text-brand-blue hover:border-brand-blue hover:bg-[#f1eff8]',
}

const classes = computed(() => [
  'inline-flex items-center justify-center rounded-[7px] border font-bold transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60',
  sizeClasses[props.size] || sizeClasses.default,
  variantClasses[props.variant] || variantClasses.primary,
])
</script>

<template>
  <component
    :is="tag"
    :to="to || undefined"
    :type="to ? undefined : type"
    :disabled="!to && disabled"
    :aria-disabled="to && disabled ? 'true' : undefined"
    :class="classes"
  >
    <slot />
  </component>
</template>
