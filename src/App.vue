<template>
  <div class="app">
    <main class="app-main">
      <IELTSEditor
        v-model="testContent"
        @save="handleSave"
        @export="handleExport"
        @content:change="handleContentChange"
      />
    </main>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { ContentBlock } from './types'
import IELTSEditor from '@/components/editor/IELTSEditor.vue'

const testContent = ref<ContentBlock[]>([])

const handleSave = (content: ContentBlock[]) => {
  console.log('Saving test:', content)
  localStorage.setItem('ielts-test-draft', JSON.stringify(content))
  alert('Test saved to localStorage!')
}

const handleExport = (json: string) => {
  console.log('Exporting test:', json)
}

const handleContentChange = (content: ContentBlock[]) => {
  console.log('Content changed:', content.length, 'blocks')
}

// Load draft from localStorage on mount
const loadDraft = () => {
  try {
    const draft = localStorage.getItem('ielts-test-draft')
    if (draft) {
      testContent.value = JSON.parse(draft)
      console.log('Draft loaded from localStorage')
    }
  } catch (error) {
    console.error('Failed to load draft:', error)
  }
}

loadDraft()
</script>

<style></style>
