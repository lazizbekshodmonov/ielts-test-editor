<script setup lang="ts">
import { Plus } from 'lucide-vue-next'
</script>

<template>
  <div class="bg-white border-2 border-dashed rounded-xl">
    <button class="w-full py-3 flex justify-center items-center gap-2 text-gray-600 hover:text-blue-600">
      <Plus :size="20" />
      Add Option
    </button>
  </div>
</template>
