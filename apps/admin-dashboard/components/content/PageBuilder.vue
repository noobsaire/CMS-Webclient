<template>
  <div class="flex h-[calc(100vh-12rem)] gap-4">
    <!-- Content Blocks Sidebar -->
    <aside
      class="w-64 bg-white rounded-lg border border-gray-200 p-4 overflow-y-auto"
    >
      <h3 class="font-medium text-gray-900 mb-4">Content Blocks</h3>
      <div class="space-y-2">
        <div
          v-for="blockType in availableBlocks"
          :key="blockType.type"
          draggable="true"
          @dragstart="handleDragStart($event, blockType)"
          class="p-3 bg-gray-50 rounded-lg border border-gray-200 cursor-move hover:bg-gray-100 transition-colors"
        >
          <div class="flex items-center gap-2">
            <Icon :name="blockType.icon" class="w-5 h-5 text-gray-600" />
            <div>
              <div class="font-medium text-sm text-gray-900">
                {{ blockType.label }}
              </div>
              <div class="text-xs text-gray-500">
                {{ blockType.description }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>

    <!-- Canvas Area -->
    <main
      class="flex-1 bg-white rounded-lg border border-gray-200 overflow-hidden flex flex-col"
    >
      <div
        class="p-4 border-b border-gray-200 flex items-center justify-between"
      >
        <h3 class="font-medium text-gray-900">Page Canvas</h3>
        <div class="flex items-center gap-2">
          <button
            @click="previewMode = !previewMode"
            class="px-3 py-1.5 text-sm border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <Icon
              :name="
                previewMode
                  ? 'material-symbols:edit-outline'
                  : 'material-symbols:visibility-outline'
              "
              class="w-4 h-4 inline mr-1"
            />
            {{ previewMode ? "Edit" : "Preview" }}
          </button>
          <button
            @click="savePage"
            :disabled="saving"
            class="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {{ saving ? "Saving..." : "Save Page" }}
          </button>
        </div>
      </div>

      <div
        class="flex-1 overflow-y-auto p-6"
        @drop="handleDrop"
        @dragover.prevent
      >
        <div
          v-if="blocks.length === 0"
          class="h-full flex items-center justify-center text-gray-400"
        >
          <div class="text-center">
            <Icon
              name="material-symbols:add-box-outline"
              class="w-16 h-16 mx-auto mb-2"
            />
            <p>Drag and drop blocks to build your page</p>
          </div>
        </div>

        <div v-else class="space-y-4 max-w-4xl mx-auto">
          <ContentBlock
            v-for="(block, index) in blocks"
            :key="block.id"
            :block="block"
            :index="index"
            :preview-mode="previewMode"
            @update="updateBlock"
            @delete="deleteBlock"
            @move-up="moveBlockUp"
            @move-down="moveBlockDown"
          />
        </div>
      </div>
    </main>

    <!-- Properties Panel -->
    <aside
      v-if="selectedBlock"
      class="w-80 bg-white rounded-lg border border-gray-200 p-4 overflow-y-auto"
    >
      <h3 class="font-medium text-gray-900 mb-4">Block Properties</h3>
      <BlockProperties :block="selectedBlock" @update="updateBlock" />
    </aside>
  </div>
</template>

<script setup lang="ts">
interface ContentBlockData {
  id: string;
  type: string;
  data: Record<string, any>;
}

interface BlockType {
  type: string;
  label: string;
  description: string;
  icon: string;
  defaultData: Record<string, any>;
}

const props = defineProps<{
  pageId?: string;
  initialBlocks?: ContentBlockData[];
}>();

const emit = defineEmits<{
  save: [blocks: ContentBlockData[]];
}>();

const blocks = ref<ContentBlockData[]>(props.initialBlocks || []);
const selectedBlock = ref<ContentBlockData | null>(null);
const previewMode = ref(false);
const saving = ref(false);

const availableBlocks: BlockType[] = [
  {
    type: "hero",
    label: "Hero Section",
    description: "Full-width banner with CTA",
    icon: "material-symbols:image-outline",
    defaultData: {
      title: "Welcome to Our Site",
      subtitle: "Build something amazing",
      buttonText: "Get Started",
      buttonLink: "#",
      backgroundImage: "",
    },
  },
  {
    type: "features",
    label: "Features Grid",
    description: "Grid of feature cards",
    icon: "material-symbols:grid-view-outline",
    defaultData: {
      title: "Features",
      items: [
        { title: "Feature 1", description: "Description", icon: "star" },
        { title: "Feature 2", description: "Description", icon: "check" },
        { title: "Feature 3", description: "Description", icon: "lightning" },
      ],
    },
  },
  {
    type: "text",
    label: "Text Content",
    description: "Rich text content",
    icon: "material-symbols:text-fields",
    defaultData: {
      content: "<p>Add your content here...</p>",
    },
  },
  {
    type: "gallery",
    label: "Image Gallery",
    description: "Grid of images",
    icon: "material-symbols:photo-library-outline",
    defaultData: {
      images: [],
      columns: 3,
    },
  },
  {
    type: "testimonials",
    label: "Testimonials",
    description: "Customer testimonials",
    icon: "material-symbols:format-quote",
    defaultData: {
      title: "What Our Clients Say",
      items: [
        {
          name: "John Doe",
          role: "CEO",
          quote: "Amazing service!",
          avatar: "",
        },
      ],
    },
  },
  {
    type: "contact",
    label: "Contact Form",
    description: "Contact form with fields",
    icon: "material-symbols:contact-mail-outline",
    defaultData: {
      title: "Get in Touch",
      fields: ["name", "email", "message"],
      submitText: "Send Message",
    },
  },
  {
    type: "cta",
    label: "Call to Action",
    description: "CTA section with button",
    icon: "material-symbols:rocket-launch-outline",
    defaultData: {
      title: "Ready to get started?",
      description: "Join thousands of satisfied customers",
      buttonText: "Sign Up Now",
      buttonLink: "#",
    },
  },
];

const handleDragStart = (event: DragEvent, blockType: BlockType) => {
  if (event.dataTransfer) {
    event.dataTransfer.effectAllowed = "copy";
    event.dataTransfer.setData("blockType", JSON.stringify(blockType));
  }
};

const handleDrop = (event: DragEvent) => {
  event.preventDefault();
  if (event.dataTransfer) {
    try {
      const blockType: BlockType = JSON.parse(
        event.dataTransfer.getData("blockType"),
      );
      const newBlock: ContentBlockData = {
        id: `block-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        type: blockType.type,
        data: { ...blockType.defaultData },
      };
      blocks.value.push(newBlock);
    } catch (error) {
      console.error("Failed to parse block data:", error);
    }
  }
};

const updateBlock = (blockId: string, updatedData: Record<string, any>) => {
  const index = blocks.value.findIndex((b) => b.id === blockId);
  if (index !== -1) {
    blocks.value[index].data = { ...blocks.value[index].data, ...updatedData };
  }
};

const deleteBlock = (blockId: string) => {
  blocks.value = blocks.value.filter((b) => b.id !== blockId);
  if (selectedBlock.value?.id === blockId) {
    selectedBlock.value = null;
  }
};

const moveBlockUp = (index: number) => {
  if (index > 0) {
    const temp = blocks.value[index];
    blocks.value[index] = blocks.value[index - 1];
    blocks.value[index - 1] = temp;
  }
};

const moveBlockDown = (index: number) => {
  if (index < blocks.value.length - 1) {
    const temp = blocks.value[index];
    blocks.value[index] = blocks.value[index + 1];
    blocks.value[index + 1] = temp;
  }
};

const savePage = async () => {
  saving.value = true;
  try {
    emit("save", blocks.value);
    // Show success message
    alert("Page saved successfully!");
  } catch (error) {
    console.error("Failed to save page:", error);
    alert("Failed to save page");
  } finally {
    saving.value = false;
  }
};

watch(
  () => props.initialBlocks,
  (newBlocks) => {
    if (newBlocks) {
      blocks.value = [...newBlocks];
    }
  },
  { deep: true },
);
</script>
