export interface Block {
  id: number
  type: 'paragraph' | 'heading' | 'radio' | 'checkbox' | 'input' | 'select' | 'dragdrop'
  content?: string | null
  question?: string | null
  options?: string[] | null
  correctAnswer?: number | number[] | string | null
  points?: number | null
}

export interface BlockType {
  type: Block['type']
  label: string
  icon: string
}
