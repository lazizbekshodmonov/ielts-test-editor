<script setup lang="ts">
import type { ContentBlock } from '../../types'

const props = defineProps<{ block: ContentBlock }>()

const emit = defineEmits<{
  (e: 'update', payload: ContentBlock): void
}>()

const updateOption = (index: number, value: string) => {
  const options = [...(props.block.options || [])]
  options[index] = value
  emit('update', { options })
}

const addOption = () => {
  emit('update', {
    options: [...(props.block.options || []), `Option ${(props.block.options?.length || 0) + 1}`]
  })
}

const removeOption = (index: number) => {
  emit('update', {
    options: props.block.options?.filter((_, i) => i !== index)
  })
}
</script>

<template>
  <div class="space-y-3">
    <input
      class="w-full p-3 border rounded"
      placeholder="Question"
      :value="block.question || ''"
      @input="(e) => emit('update', { question: (e.target as HTMLInputElement).value })"
    />

    <div v-for="(opt, i) in block.options" :key="i" class="flex gap-2 items-center">
      <input type="radio" :checked="block.correctAnswer === i" @change="emit('update', { correctAnswer: i })" />
      <input
        class="flex-1 p-2 border rounded"
        :value="opt"
        @input="(e) => updateOption(i, (e.target as HTMLInputElement).value)"
      />
      <button class="text-red-500" @click="removeOption(i)">✕</button>
    </div>

    <button class="border-dashed border w-full py-2" @click="addOption">+ Add option</button>
  </div>
</template>
