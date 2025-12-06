<template>
  <div class="space-y-6">
    <!-- Header -->
    <div>
      <h2 class="text-2xl font-semibold text-gray-900">AI Studio</h2>
      <p class="text-gray-500 mt-1">
        Generate content, layouts, images, and optimize SEO with AI
      </p>
    </div>

    <!-- AI Tools Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <!-- Content Generator Card -->
      <div
        class="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-blue-500 transition-colors"
      >
        <div class="flex items-start gap-4">
          <div class="p-3 bg-blue-100 rounded-lg">
            <Icon
              name="material-symbols:edit-document-outline"
              class="w-8 h-8 text-blue-600"
            />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              Content Generation
            </h3>
            <p class="text-sm text-gray-600 mb-4">
              Generate high-quality content for your pages using AI
            </p>
            <button
              @click="activeModal = 'content'"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
            >
              Generate Content
            </button>
          </div>
        </div>
      </div>

      <!-- Image Generator Card -->
      <div
        class="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-purple-500 transition-colors"
      >
        <div class="flex items-start gap-4">
          <div class="p-3 bg-green-100 rounded-lg">
            <Icon
              name="material-symbols:image-outline"
              class="w-8 h-8 text-green-600"
            />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              Image Generation
            </h3>
            <p class="text-sm text-gray-600 mb-4">
              Create unique images with DALL-E 3
            </p>
            <button
              @click="activeModal = 'image'"
              class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
            >
              Generate Image
            </button>
          </div>
        </div>
      </div>

      <!-- Layout Generator Card -->
      <div
        class="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-purple-500 transition-colors"
      >
        <div class="flex items-start gap-4">
          <div class="p-3 bg-purple-100 rounded-lg">
            <Icon
              name="material-symbols:grid-view"
              class="w-8 h-8 text-purple-600"
            />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              Layout Generation
            </h3>
            <p class="text-sm text-gray-600 mb-4">
              Create responsive page layouts with AI assistance
            </p>
            <button
              @click="activeModal = 'layout'"
              class="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 text-sm"
            >
              Generate Layout
            </button>
          </div>
        </div>
      </div>

      <!-- SEO Optimization Card -->
      <div
        class="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-orange-500 transition-colors"
      >
        <div class="flex items-start gap-4">
          <div class="p-3 bg-orange-100 rounded-lg">
            <Icon
              name="material-symbols:search"
              class="w-8 h-8 text-orange-600"
            />
          </div>
          <div class="flex-1">
            <h3 class="text-lg font-semibold text-gray-900 mb-2">
              SEO Optimization
            </h3>
            <p class="text-sm text-gray-600 mb-4">
              Optimize meta tags and descriptions for better SEO
            </p>
            <button
              @click="activeModal = 'seo'"
              class="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 text-sm"
            >
              Optimize SEO
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Generations -->
    <div class="bg-white rounded-lg border border-gray-200 p-6">
      <h3 class="text-lg font-semibold text-gray-900 mb-4">
        Recent Generations
      </h3>
      <div class="space-y-3">
        <div
          v-for="item in recentGenerations"
          :key="item.id"
          class="flex items-center gap-4 p-3 bg-gray-50 rounded-lg"
        >
          <Icon
            :name="getIconForType(item.type)"
            class="w-6 h-6 text-gray-600"
          />
          <div class="flex-1">
            <div class="font-medium text-sm">{{ item.title }}</div>
            <div class="text-xs text-gray-500">{{ item.timestamp }}</div>
          </div>
          <button class="text-sm text-blue-600 hover:text-blue-700">
            View
          </button>
        </div>
        <div
          v-if="recentGenerations.length === 0"
          class="text-center text-gray-400 py-8"
        >
          No recent generations. Start creating with AI!
        </div>
      </div>
    </div>

    <!-- Modals (simplified for now) -->
    <div
      v-if="activeModal"
      class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
      @click.self="activeModal = null"
    >
      <div class="bg-white rounded-lg max-w-2xl w-full p-6">
        <h3 class="text-xl font-semibold mb-4">
          {{ getModalTitle(activeModal) }}
        </h3>
        <p class="text-gray-600 mb-6">
          AI generation coming soon! API integration in progress.
        </p>
        <button
          @click="activeModal = null"
          class="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
        >
          Close
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
type ModalType = "content" | "layout" | "image" | "seo" | null;

const activeModal = ref<ModalType>(null);

interface Generation {
  id: string;
  type: "content" | "layout" | "image" | "seo";
  title: string;
  timestamp: string;
}

const recentGenerations = ref<Generation[]>([]);

const getIconForType = (type: string) => {
  switch (type) {
    case "content":
      return "material-symbols:article-outline";
    case "layout":
      return "material-symbols:dashboard-customize-outline";
    case "image":
      return "material-symbols:image-outline";
    case "seo":
      return "material-symbols:search";
    default:
      return "material-symbols:auto-awesome-outline";
  }
};

const getModalTitle = (type: ModalType) => {
  switch (type) {
    case "content":
      return "Generate Content";
    case "layout":
      return "Generate Layout";
    case "image":
      return "Generate Image";
    case "seo":
      return "Optimize SEO";
    default:
      return "AI Generation";
  }
};
</script>
