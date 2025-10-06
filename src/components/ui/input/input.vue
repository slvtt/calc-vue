<script setup lang="ts">
import type { HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils'
import { useAttrs, useId } from 'vue'

const props = defineProps<{
  class?: HTMLAttributes['class']
  label?: string
  modelValue?: string | number
  placeholder?: string
  formatter?: (value?: string) => string | undefined
}>()

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number): void
}>()

const inputId = useId()
const attrs = useAttrs()
</script>

<template>
  <div class="flex flex-col gap-2.5">
    <label v-if="label" :for="inputId" class="text-[#666666] text-[12px]">{{ props.label }}</label>
    <input
      :v-bind="attrs"
      :name="inputId"
      :id="inputId"
      :placeholder="props.placeholder"
      @input="
        (e) => {
          const el = e.target as HTMLInputElement
          let value = el.value
          if (props.formatter) {
            value = props.formatter(value) || ''
            el.value = value
          }
          emit('update:modelValue', value)
        }
      "
      :class="
        cn(
          'flex h-12.5 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-foreground file:text-sm file:font-medium placeholder:text-muted-foreground outline-none  disabled:cursor-not-allowed disabled:opacity-50 focus:border-[#438883]',
          props.class,
        )
      "
    />
  </div>
</template>
