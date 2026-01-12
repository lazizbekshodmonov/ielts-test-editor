import { ref } from 'vue'
import type { Block, BlockType } from '@/types'

export function useEditor() {
  const content = ref<Block[]>([])
  const activeBlock = ref<string | null>(null)

  const blockTypes: BlockType[] = [
    { type: 'paragraph', label: 'Paragraph', icon: '¶' },
    { type: 'heading', label: 'Heading', icon: 'H' },
    { type: 'radio', label: 'Single Choice', icon: '◉' },
    { type: 'checkbox', label: 'Multiple Choice', icon: '☑' },
    { type: 'input', label: 'Text Input', icon: '⎯' },
    { type: 'select', label: 'Dropdown', icon: '▼' },
    { type: 'dragdrop', label: 'Drag & Drop', icon: '⇅' }
  ]

  const addBlock = (type: Block['type']) => {
    const newBlock: Block = {
      id: Date.now(),
      type,
      content: type === 'paragraph' || type === 'heading' ? '' : null,
      question: type !== 'paragraph' && type !== 'heading' ? '' : null,
      options: ['radio', 'checkbox', 'select', 'dragdrop'].includes(type) ? ['Option 1'] : null,
      correctAnswer: type === 'radio' ? 0 : type === 'checkbox' ? [] : type === 'input' ? '' : null,
      points: type !== 'paragraph' && type !== 'heading' ? 1 : null
    }
    content.value.push(newBlock)
    activeBlock.value = null
  }

  const updateBlock = (id: number, field: keyof Block, value: any) => {
    const block = content.value.find((b) => b.id === id)
    if (block) {
      ;(block as any)[field] = value
    }
  }

  const deleteBlock = (id: number) => {
    content.value = content.value.filter((b) => b.id !== id)
  }

  const moveBlock = (id: number, direction: 'up' | 'down') => {
    const index = content.value.findIndex((b) => b.id === id)
    if (index === -1) return
    if (direction === 'up' && index === 0) return
    if (direction === 'down' && index === content.value.length - 1) return

    const newIndex = direction === 'up' ? index - 1 : index + 1
    const temp = content.value[index]
    if (temp) {
      content.value[index] = content.value[newIndex]!
      content.value[newIndex] = temp
    }
  }

  const addOption = (blockId: number) => {
    const block = content.value.find((b) => b.id === blockId)
    if (block && block.options) {
      block.options.push(`Option ${block.options.length + 1}`)
    }
  }

  const updateOption = (blockId: number, optionIndex: number, value: string) => {
    const block = content.value.find((b) => b.id === blockId)
    if (block && block.options) {
      block.options[optionIndex] = value
    }
  }

  const deleteOption = (blockId: number, optionIndex: number) => {
    const block = content.value.find((b) => b.id === blockId)
    if (block && block.options) {
      block.options.splice(optionIndex, 1)
    }
  }

  const exportJSON = () => {
    const json = JSON.stringify(content.value, null, 2)
    const blob = new Blob([json], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ielts-test.json'
    a.click()
    URL.revokeObjectURL(url)
  }

  return {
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
  }
}
