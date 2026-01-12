<template>
  <input
    type="text"
    :value="block.content || ''"
    @input="$emit('update', { field: 'content', value: $event.target.value })"
    placeholder="Enter heading..."
    class="w-full p-3 border border-gray-300 rounded-lg text-xl font-semibold focus:ring-2 focus:ring-blue-500 focus:border-transparent"
  />
</template>

<script setup lang="ts">
import type { Block } from '@/types'

defineProps<{ block: Block }>()
defineEmits<{ update: [{ field: keyof Block; value: any }] }>()
</script>
