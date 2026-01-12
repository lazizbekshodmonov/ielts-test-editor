<template>
  <div class="space-y-3">
    <input
      type="text"
      :value="block.question || ''"
      @input="$emit('update', { field: 'question', value: $event.target.value })"
      placeholder="Enter question..."
      class="w-full p-3 border border-gray-300 rounded-lg font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
    <div class="space-y-2">
      <div v-for="(option, index) in block.options" :key="index" class="flex items-center gap-2">
        <input
          :type="block.type === 'radio' ? 'radio' : 'checkbox'"
          :name="`correct-${block.id}`"
          :checked="
            block.type === 'radio' ? block.correctAnswer === index : (block.correctAnswer as number[])?.includes(index)
          "
          @change="handleCorrectAnswer(index)"
          class="w-4 h-4"
        />
        <input
          type="text"
          :value="option"
          @input="$emit('updateOption', { index, value: $event?.target?.value })"
          :placeholder="`Option ${index + 1}`"
          class="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button @click="$emit('deleteOption', index)" class="p-2 text-red-600 hover:bg-red-50 rounded">🗑️</button>
      </div>
      <button
        @click="$emit('addOption')"
        class="w-full p-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-500 transition-colors"
      >
        + Add Option
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Block } from '@/types'

const props = defineProps<{ block: Block }>()
const emit = defineEmits<{
  update: [{ field: keyof Block; value: any }]
  addOption: []
  updateOption: [{ index: number; value: string }]
  deleteOption: [number]
}>()

const handleCorrectAnswer = (index: number) => {
  if (props.block.type === 'radio') {
    emit('update', { field: 'correctAnswer', value: index })
  } else {
    const current = (props.block.correctAnswer as number[]) || []
    const updated = current.includes(index) ? current.filter((i) => i !== index) : [...current, index]
    emit('update', { field: 'correctAnswer', value: updated })
  }
}
</script>
