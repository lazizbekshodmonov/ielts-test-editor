<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-5xl mx-auto">
      <div class="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div class="flex items-center justify-between mb-4">
          <!--          <h1 class="text-2xl font-bold text-gray-900">IELTS Test Editor</h1>-->
          <button
            @click="exportJSON"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Export JSON
          </button>
        </div>
        <!--        <p class="text-gray-600">Create IELTS reading, listening, or writing tests with various question types</p>-->
      </div>

      <div class="space-y-4">
        <BlockItem
          v-for="(block, index) in content"
          :key="block.id"
          :block="block"
          :is-first="index === 0"
          :is-last="index === content.length - 1"
          @update="handleBlockUpdate(block.id, $event)"
          @move-block="moveBlock(block.id, $event)"
          @delete-block="deleteBlock(block.id)"
          @add-option="addOption(block.id)"
          @update-option="updateOption(block.id, $event)"
          @delete-option="deleteOption(block.id, $event)"
        />

        <div class="bg-white rounded-xl shadow-sm border-2 border-dashed border-gray-300 p-6">
          <button
            @click="activeBlock = activeBlock ? null : 'menu'"
            class="w-full py-3 text-gray-600 hover:text-blue-600 font-medium transition-colors flex items-center justify-center gap-2"
          >
            ➕ Add Block
          </button>

          <div v-if="activeBlock === 'menu'" class="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">
            <button
              v-for="blockType in blockTypes"
              :key="blockType.type"
              @click="addBlock(blockType.type)"
              class="p-4 border-2 border-gray-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all group"
            >
              <div class="text-3xl mb-2">{{ blockType.icon }}</div>
              <div class="text-sm font-medium text-gray-700 group-hover:text-blue-700">
                {{ blockType.label }}
              </div>
            </button>
          </div>
        </div>
      </div>

      <div v-if="content.length > 0" class="mt-6 bg-gray-900 text-gray-100 rounded-xl p-6">
        <h3 class="text-lg font-semibold mb-3">JSON Output:</h3>
        <pre class="text-xs overflow-auto max-h-96 bg-gray-800 p-4 rounded-lg">{{
          JSON.stringify(content, null, 2)
        }}</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useEditor } from '@/composables/useEditor.ts'
import BlockItem from '@/components/editor/BlockItem.vue'

const {
  content,
  activeBlock,
  blockTypes,
  addBlock,
  updateBlock,
  deleteBlock,
  moveBlock,
  addOption,
  updateOption,
  deleteOption,
  exportJSON
} = useEditor()

const handleBlockUpdate = (id: number, event: any) => {
  updateBlock(id, event.field, event.value)
}
</script>
