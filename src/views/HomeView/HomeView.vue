<script setup lang="ts">
import Arrow from '@/assets/icons/Arrow.vue'
import TransactionHistory from '@/views/HomeView/components/TransactionHistory.vue'
import AddTransactionModal from '@/views/HomeView/components/AddTransactionModal.vue'
import { computed, ref } from 'vue'
import type { TransactionItem } from '@/views/HomeView/components/types.ts'
import { formatPriceToRub } from '@/shared'

const transactions = ref<TransactionItem[]>([])

const addTransaction = (transaction: TransactionItem) => {
  transactions.value = [...(transactions.value || []), transaction]
}

const sumTransactionArray = (arr?: TransactionItem[]): number | undefined =>
  arr?.reduce((curr, val) => {
    const valToNum = Number(val.money)
    return curr + valToNum
  }, 0)

const totalIncome = computed(() => {
  const income = transactions.value.filter((item) => item.type?.value === 'income')

  return sumTransactionArray(income) || 0
})

const totalCost = computed(() => {
  const costs = transactions.value.filter((item) => item.type?.value === 'consumption')

  return sumTransactionArray(costs) || 0
})

const totalSum = computed(() => {
  return totalIncome.value - totalCost.value
})
</script>

<template>
  <main class="h-full w-full flex flex-col">
    <div
      class="w-full h-[300px] relative"
      :style="{
        background: 'linear-gradient(138.73deg, #429690 -4.35%, #2A7C76 100.15%)',
      }"
    >
      <div
        class="absolute shadow-[0px_4px_0px_rgba(0, 0, 0, 0.25)] -bottom-1/3 left-1/2 -translate-x-1/2 px-5 py-5.5 bg-[#2F7E79] rounded-[20px] w-[550px] h-[200px] flex flex-col justify-between text-white"
      >
        <div class="flex flex-col">
          <span class="font-bold text-[16px]">Баланс</span>
          <span class="text-[30px] font-bold">{{ formatPriceToRub(totalSum) }}</span>
        </div>

        <div class="flex justify-between">
          <div class="flex flex-col">
            <div class="flex gap-1.5 items-center">
              <Arrow />
              <span class="text-[16px] text-[#D0E5E4]">Доходы</span>
            </div>

            <span class="text-[20px] font-bold">{{ formatPriceToRub(totalIncome) }}</span>
          </div>
          <div class="flex flex-col">
            <div class="flex gap-1.5 items-center">
              <Arrow class="rotate-180" />
              <span class="text-[16px] text-[#D0E5E4]"> Расходы</span>
            </div>
            <span class="text-[20px] font-bold">{{ formatPriceToRub(totalCost) }}</span>
          </div>
        </div>
      </div>
    </div>

    <TransactionHistory :items="transactions" />
    <AddTransactionModal @add-transaction="addTransaction" />
  </main>
</template>
