<template>
  <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-2">
        <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
          {{ getBlockLabel(block.type) }}
        </span>
        <input
          v-if="block.points !== null"
          type="number"
          min="1"
          :value="block.points"
          @input="$emit('update', { field: 'points', value: parseInt($event?.target?.value) || 1 })"
          placeholder="Points"
          class="w-20 px-2 py-1 border border-gray-300 rounded text-sm"
        />
      </div>
      <div class="flex items-center gap-2">
        <button
          @click="$emit('moveBlock', 'up')"
          :disabled="isFirst"
          class="p-2 text-gray-600 hover:bg-gray-100 rounded disabled:opacity-30"
        >
          ▲
        </button>
        <button
          @click="$emit('moveBlock', 'down')"
          :disabled="isLast"
          class="p-2 text-gray-600 hover:bg-gray-100 rounded disabled:opacity-30"
        >
          ▼
        </button>
        <button @click="$emit('deleteBlock')" class="p-2 text-red-600 hover:bg-red-50 rounded">🗑️</button>
      </div>
    </div>

    <component
      :is="getBlockComponent(block.type)"
      :block="block"
      @update="$emit('update', $event)"
      @add-option="$emit('addOption')"
      @update-option="$emit('updateOption', $event)"
      @delete-option="$emit('deleteOption', $event)"
    />
  </div>
</template>

<script setup lang="ts">
import type { Block } from '@/types'
import ParagraphBlock from '@/components/blocks/ParagraphBlock.vue'
import HeadingBlock from '@/components/blocks/HeadingBlock.vue'
import InputBlock from '@/components/blocks/InputBlock.vue'
import CheckboxBlock from '@/components/blocks/CheckboxBlock.vue'
import RadioBlock from '@/components/blocks/RadioBlock.vue'
import SelectBlock from '@/components/blocks/SelectBlock.vue'
import DragDropBlock from '@/components/blocks/DragDropBlock.vue'

interface Props {
  block: Block
  isFirst: boolean
  isLast: boolean
}

defineProps<Props>()
defineEmits<{
  update: [{ field: keyof Block; value: any }]
  moveBlock: ['up' | 'down']
  deleteBlock: []
  addOption: []
  updateOption: [{ index: number; value: string }]
  deleteOption: [number]
}>()

const getBlockComponent = (type: Block['type']) => {
  const components: Record<Block['type'], any> = {
    paragraph: ParagraphBlock,
    heading: HeadingBlock,
    radio: RadioBlock,
    checkbox: CheckboxBlock,
    input: InputBlock,
    select: SelectBlock,
    dragdrop: DragDropBlock
  }
  return components[type]
}

const getBlockLabel = (type: Block['type']) => {
  const labels: Record<Block['type'], string> = {
    paragraph: 'Paragraph',
    heading: 'Heading',
    radio: 'Single Choice',
    checkbox: 'Multiple Choice',
    input: 'Text Input',
    select: 'Dropdown',
    dragdrop: 'Drag & Drop'
  }
  return labels[type]
}
</script>
