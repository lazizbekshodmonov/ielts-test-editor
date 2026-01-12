<template>
  <div class="space-y-3">
    <input
      type="text"
      :value="block.question || ''"
      @input="$emit('update', { field: 'question', value: $event.target.value })"
      placeholder="Enter question (e.g., 'Put these items in order')..."
      class="w-full p-3 border border-gray-300 rounded-lg font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
    <p class="text-sm text-gray-600">Correct order (top to bottom):</p>
    <div class="space-y-2">
      <div v-for="(option, index) in block.options" :key="index" class="flex items-center gap-2">
        <span class="text-gray-400">⋮⋮</span>
        <span class="w-8 text-center font-medium text-gray-600">{{ index + 1 }}.</span>
        <input
          type="text"
          :value="option"
          @input="$emit('updateOption', { index, value: $event.target.value })"
          :placeholder="`Item ${index + 1}`"
          class="flex-1 p-2 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
        <button @click="$emit('deleteOption', index)" class="p-2 text-red-600 hover:bg-red-50 rounded">🗑️</button>
      </div>
      <button
        @click="$emit('addOption')"
        class="w-full p-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-blue-500 hover:text-blue-500 transition-colors"
      >
        + Add Item
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Block } from '@/types'

defineProps<{ block: Block }>()
defineEmits<{
  update: [{ field: keyof Block; value: any }]
  addOption: []
  updateOption: [{ index: number; value: string }]
  deleteOption: [number]
}>()
</script>
