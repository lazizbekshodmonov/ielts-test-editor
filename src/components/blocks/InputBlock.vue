<template>
  <div class="space-y-3">
    <input
      type="text"
      :value="block.question || ''"
      @input="$emit('update', { field: 'question', value: $event.target.value })"
      placeholder="Enter question..."
      class="w-full p-3 border border-gray-300 rounded-lg font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent"
    />
    <input
      type="text"
      :value="(block.correctAnswer as string) || ''"
      @input="$emit('update', { field: 'correctAnswer', value: $event.target.value })"
      placeholder="Correct answer..."
      class="w-full p-3 border border-gray-300 rounded-lg bg-green-50 focus:ring-2 focus:ring-green-500 focus:border-transparent"
    />
  </div>
</template>

<script setup lang="ts">
import type { Block } from '@/types'

defineProps<{ block: Block }>()
defineEmits<{ update: [{ field: keyof Block; value: any }] }>()
</script>
