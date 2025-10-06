<script setup lang="ts">
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'

const options = [
  { value: 'other', label: 'Другое' },
  { value: 'restaurants', label: 'Рестораны' },
  { value: 'buy', label: 'Покупки' },
  { value: 'travels', label: 'Путешествия' },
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
    <div>
      <span>Выберите категорию</span>
    </div>
    <SelectTrigger>
      <SelectValue
        v-if="props.value"
        placeholder="Выберите категорию"
        class="text-[#666666] text-[14px]"
        >{{ props?.value?.label }}</SelectValue
      >
      <SelectValue v-else placeholder="Выберите категорию" class="text-[#666666] text-[14px]"
        >Ничего нет</SelectValue
      >
    </SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectItem v-for="item in options" :value="item.value" :key="item.value">{{
          item.label
        }}</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
</template>
