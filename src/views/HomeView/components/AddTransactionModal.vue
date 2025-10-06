<script setup lang="ts">
import { Dialog, DialogContent, DialogFooter, DialogTrigger } from '@/components/ui/dialog'
import Input from '@/components/ui/input/input.vue'
import CategorySelect from '@/views/HomeView/components/CategorySelect.vue'

import { useForm } from 'vee-validate'
import { ref } from 'vue'
import TransactionTypeSelect from '@/views/HomeView/components/TransactionTypeSelect.vue'
import type { TransactionItem } from '@/views/HomeView/components/types.ts'

const { defineField, handleSubmit } = useForm({
  initialValues: {
    category: { value: 'other', label: 'Другое' },
    money: '',
    type: { value: 'income', label: 'Доход' },
    title: '',
  },
})
const isOpenDialog = ref<boolean>(false)

const [sum, sumAttrs] = defineField('money')
const [title, titleAttrs] = defineField('title')
const [category, categoryAttrs] = defineField('category')
const [type, typeAttrs] = defineField('type')

const emit = defineEmits<{
  (e: 'add-transaction', transaction?: TransactionItem): void
}>()

const onSubmit = handleSubmit((formValues) => {
  emit('add-transaction', {
    title: formValues.title,
    money: formValues.money,
    category: formValues.category,
    type: formValues.type,
  })
  isOpenDialog.value = false
})

const formatSum = (val?: string) => {
  return val?.replace(/[^\d.]/g, '')
}
</script>

<template>
  <Dialog :open="isOpenDialog" @update:open="(val) => (isOpenDialog = val)">
    <DialogTrigger>
      <button
        class="w-[358px] fixed bottom-15 left-[50%] -translate-x-[50%] h-[64px] bg-gradient-to-b from-[#69AEA9] to-[#3F8782] text-white rounded-[20px] cursor-pointer text-[18px] font-bold"
      >
        Добавить расход
      </button>
    </DialogTrigger>
    <DialogContent>
      <Input v-model="title" v-bind="titleAttrs" placeholder="Название" label="Название" />
      <CategorySelect v-model:value="category" v-bind="categoryAttrs" />
      <TransactionTypeSelect v-model:value="type" v-bind="typeAttrs" />
      <Input
        v-model="sum"
        v-bind="sumAttrs"
        :formatter="formatSum"
        placeholder="Введите сумму"
        label="Сумма"
      />
      <DialogFooter class="justify-center"
        ><button class="bg-[#2F817B] p-2 rounded-sm text-white min-w-[180px]" @click="onSubmit">
          Сохранить
        </button></DialogFooter
      >
    </DialogContent>
  </Dialog>
</template>
