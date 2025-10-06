<script setup lang="ts">
import { cn, formatPriceToRub } from '@/shared'

const {
  type = 'income',
  title,
  money,
} = defineProps<{
  title?: string
  type?: 'income' | 'consumption'
  money?: string
}>()
</script>

<template>
  <li class="flex justify-between items-center">
    <div class="flex flex-col gap-1">
      <span class="font-bold">{{ title }}</span>
      <span class="text-[13px] text-[#666666i]">Сегодня</span>
    </div>
    <span
      :class="cn('text-[18px] font-bold', type === 'income' ? 'text-[#25A969]' : 'text-[#F95B51]')"
      >{{ type === 'consumption' ? '-' : '+' }} {{ formatPriceToRub(money) }}</span
    >
  </li>
</template>

<style scoped></style>
