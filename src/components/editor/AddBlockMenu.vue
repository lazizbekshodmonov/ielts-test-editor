<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
import { ref } from 'vue'
import type { BlockDefinition, BlockType } from '../../types'

const props = defineProps<{
  blocks: BlockDefinition[]
}>()

const emit = defineEmits<{
  (e: 'add', type: BlockType): void
}>()

const open = ref(false)
</script>

<template>
  <div class="bg-white border-2 border-dashed rounded-xl p-6">
    <button
      class="w-full py-3 flex justify-center items-center gap-2 text-gray-600 hover:text-blue-600"
      @click="open = !open"
    >
      <Plus :size="20" />
      Add Block
    </button>

    <div v-if="open" class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
      <button
        v-for="b in blocks"
        :key="b.type"
        class="p-4 border rounded-lg hover:border-blue-500 hover:bg-blue-50"
        @click="
          () => {
            emit('add', b.type)
            open = false
          }
        "
      >
        <div class="text-2xl mb-1">{{ b.icon }}</div>
        <div class="text-sm font-medium">{{ b.label }}</div>
      </button>
    </div>
  </div>
</template>
