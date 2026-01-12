<script setup lang="ts">
import { ChevronUp, ChevronDown, Trash2 } from 'lucide-vue-next'
import type { BlockDefinition, ContentBlock } from '../../types'

defineProps<{
  block: ContentBlock
  index: number
  total: number
  blockDef: BlockDefinition
}>()

defineEmits<{
  (e: 'move', dir: 'up' | 'down'): void
  (e: 'delete'): void
  (e: 'update', payload: Partial<ContentBlock>): void
}>()
</script>

<template>
  <div class="bg-white rounded-xl border p-6">
    <!-- Header -->
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center gap-3">
        <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
          {{ blockDef.label }}
        </span>

        <input
          v-if="block.points !== undefined"
          type="number"
          min="1"
          class="w-20 px-2 py-1 border rounded text-sm"
          :value="block.points"
          @input="(e) => $emit('update', { points: Number((e.target as HTMLInputElement).value) || 1 })"
        />
      </div>

      <div class="flex gap-1">
        <button
          class="p-2 rounded hover:bg-gray-100 disabled:opacity-30"
          :disabled="index === 0"
          @click="$emit('move', 'up')"
        >
          <ChevronUp :size="18" />
        </button>

        <button
          class="p-2 rounded hover:bg-gray-100 disabled:opacity-30"
          :disabled="index === total - 1"
          @click="$emit('move', 'down')"
        >
          <ChevronDown :size="18" />
        </button>

        <button class="p-2 rounded hover:bg-red-50 text-red-600" @click="$emit('delete')">
          <Trash2 :size="18" />
        </button>
      </div>
    </div>

    <!-- Block content -->
    <slot />
  </div>
</template>
