<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { cn } from '@/shared'

const options = [
  { value: 'income', label: 'Доход' },
  { value: 'consumption', label: 'Расход' },
]

const props = defineProps<{ value?: { value: string; label: string } }>()

const emit = defineEmits<{
  (e: 'update:value', value: { value: string; label: string } | undefined): void
}>()

function onSelectChange(newValue: string): void {
  const findValue = options.find((option) => option.value === newValue)
  emit('update:value', findValue)
}
</script>

<template>
  <Select :model-value="props.value" @update:modelValue="onSelectChange as any">
    <span>Выберите тип</span>
    <SelectTrigger>
      <SelectValue
        v-if="props.value"
        placeholder="Выберите категорию"
        :class="
          cn(
            'text-[#666666] text-[14px]',
            props.value.value === 'income' ? 'text-green-700' : 'text-destructive',
          )
        "
        >{{ props?.value?.label }}</SelectValue
      >
      <SelectValue v-else placeholder="Выберите категорию" class="text-[#666666] text-[14px]"
        >Ничего нет</SelectValue
      >
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectItem
          v-for="item in options"
          :value="item.value"
          :key="item.value"
          :class="cn(item.value === 'income' ? 'text-green-700' : 'text-destructive')"
          >{{ item.label }}</SelectItem
        >
      </SelectGroup>
    </SelectContent>
  </Select>
</template>
