<template>
  <textarea
    :value="block.content || ''"
    @input="$emit('update', { field: 'content', value: $event?.target?.value })"
    placeholder="Enter paragraph text..."
    class="w-full p-3 border border-gray-300 rounded-lg min-h-[100px] focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  />
</template>

<script setup lang="ts">
import type { Block } from '@/types'

defineProps<{ block: Block }>()
defineEmits<{ update: [{ field: keyof Block; value: any }] }>()
</script>
