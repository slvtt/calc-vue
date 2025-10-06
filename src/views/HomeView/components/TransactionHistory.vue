<script setup lang="ts">
import TransactionItem from '@/views/HomeView/components/TransactionItem.vue'
import type { TransactionItem as TransactionItemType } from '@/views/HomeView/components/types.ts'

const props = defineProps<{ items?: TransactionItemType[] }>()
</script>

<template>
  <div class="flex flex-col gap-4 mt-[30px] max-w-[500px]">
    <div class="flex justify-between items-center">
      <h3 class="font-bold text-[18px]">История операций</h3>
      <button class="text-[#666666]">Смотреть все</button>
    </div>
    <ul class="flex flex-col gap-4 text-black max-w-[500px]">
      <TransactionItem
        v-for="item in props.items"
        :key="item.money"
        :type="item?.type?.value"
        :title="item.title"
        :money="item.money"
      />
    </ul>
  </div>
</template>
