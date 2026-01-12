# IELTS Test Editor - Vue 3 Package

## 📁 Package Structure

```
ielts-test-editor/
├── src/
│   ├── components/
│   │   ├── Editor/
│   │   │   ├── IeltsEditor.vue           # Main editor component
│   │   │   ├── EditorToolbar.vue         # Toolbar with block types
│   │   │   ├── BlockContainer.vue        # Wrapper for each block
│   │   │   └── BlockMenu.vue             # Add block menu
│   │   ├── Blocks/
│   │   │   ├── ParagraphBlock.vue        # Paragraph editor
│   │   │   ├── HeadingBlock.vue          # Heading editor
│   │   │   ├── RadioBlock.vue            # Single choice
│   │   │   ├── CheckboxBlock.vue         # Multiple choice
│   │   │   ├── InputBlock.vue            # Text input
│   │   │   ├── SelectBlock.vue           # Dropdown
│   │   │   ├── DragDropBlock.vue         # List ordering
│   │   │   └── ImageDragDropBlock.vue    # Image labeling
│   │   └── Renderer/
│   │       ├── TestRenderer.vue          # Student view renderer
│   │       └── ResultsView.vue           # Results display
│   ├── composables/
│   │   ├── useEditor.js                  # Editor state management
│   │   ├── useBlockOperations.js         # Add/delete/move blocks
│   │   └── useValidation.js              # Validation logic
│   ├── utils/
│   │   ├── blockFactory.js               # Create new blocks
│   │   ├── idGenerator.js                # Generate unique IDs
│   │   └── exportHelpers.js              # Export JSON/PDF
│   ├── types/
│   │   └── index.ts                      # TypeScript definitions
│   ├── styles/
│   │   └── editor.css                    # Component styles
│   └── index.js                          # Package entry point
├── package.json
├── vite.config.js
├── tsconfig.json
└── README.md
```

## 📦 Installation

```bash
npm install ielts-test-editor
# or
yarn add ielts-test-editor
# or
pnpm add ielts-test-editor
```

## 🚀 Usage

### Basic Editor

```vue
<template>
  <IeltsEditor 
    v-model="testContent"
    :config="editorConfig"
    @save="handleSave"
    @export="handleExport"
  />
</template>

<script setup>
import { ref } from 'vue';
import { IeltsEditor } from 'ielts-test-editor';
import 'ielts-test-editor/dist/style.css';

const testContent = ref([]);
const editorConfig = {
  enabledBlocks: ['paragraph', 'heading', 'radio', 'checkbox', 'input'],
  allowImageUpload: true,
  imageUploadUrl: '/api/upload',
  maxFileSize: 5242880, // 5MB
};

const handleSave = (content) => {
  console.log('Saving:', content);
};

const handleExport = (json) => {
  console.log('Exporting:', json);
};
</script>
```

### Test Renderer (Student View)

```vue
<template>
  <TestRenderer 
    :test-data="testData"
    @submit="handleSubmit"
  />
</template>

<script setup>
import { TestRenderer } from 'ielts-test-editor';

const testData = ref({...});

const handleSubmit = (answers) => {
  // Send to backend
  api.submitTest(answers);
};
</script>
```

## 🔧 Configuration Options

```javascript
{
  // Enabled block types
  enabledBlocks: [
    'paragraph',
    'heading', 
    'radio',
    'checkbox',
    'input',
    'select',
    'dragdrop',
    'image-dragdrop'
  ],
  
  // UI customization
  theme: 'light', // 'light' | 'dark'
  locale: 'en',   // 'en' | 'uz' | 'ru'
  
  // Features
  allowImageUpload: true,
  imageUploadUrl: '/api/upload',
  maxFileSize: 5242880, // bytes
  
  // Validation
  validateOnChange: true,
  minPoints: 1,
  maxPoints: 10,
  
  // Export
  exportFormats: ['json', 'pdf'],
  
  // Callbacks
  onBlockAdd: (block) => {},
  onBlockDelete: (blockId) => {},
  onBlockUpdate: (block) => {},
}
```

## 📝 Block Types

Each block type has specific properties. See TypeScript definitions for full details.

### Available Blocks:
- **ParagraphBlock**: Rich text content
- **HeadingBlock**: Section headers
- **RadioBlock**: Single choice questions
- **CheckboxBlock**: Multiple choice questions
- **InputBlock**: Text input questions
- **SelectBlock**: Dropdown questions
- **DragDropBlock**: List ordering
- **ImageDragDropBlock**: Image labeling

## 🎨 Theming

```vue
<IeltsEditor 
  :theme="{
    primaryColor: '#3b82f6',
    backgroundColor: '#ffffff',
    borderColor: '#e5e7eb',
    fontFamily: 'Inter, sans-serif'
  }"
/>
```

## 🌍 i18n Support

```javascript
import { IeltsEditor, setLocale } from 'ielts-test-editor';

setLocale('uz', {
  editor: {
    addBlock: 'Blok qo\'shish',
    save: 'Saqlash',
    export: 'Eksport qilish',
    // ...
  }
});
```

## 📊 Events

```vue
<IeltsEditor
  @block:add="handleBlockAdd"
  @block:delete="handleBlockDelete"
  @block:move="handleBlockMove"
  @content:change="handleContentChange"
  @validation:error="handleValidationError"
  @save="handleSave"
  @export="handleExport"
/>
```

## 🔌 API

### Editor Instance Methods

```vue
<script setup>
import { ref } from 'vue';

const editorRef = ref(null);

// Get JSON
const getJSON = () => {
  return editorRef.value.exportJSON();
};

// Import JSON
const loadJSON = (json) => {
  editorRef.value.importJSON(json);
};

// Validate
const isValid = () => {
  return editorRef.value.validate();
};

// Clear
const clearEditor = () => {
  editorRef.value.clear();
};
</script>

<template>
  <IeltsEditor ref="editorRef" />
</template>
```

## 📄 License

MIT

## 🤝 Contributing

Contributions welcome! Please read CONTRIBUTING.md first.