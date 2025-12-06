<template>
  <div
    class="relative group"
    :class="{ 'ring-2 ring-blue-500': selected }"
    @click="$emit('select', block.id)"
  >
    <!-- Edit Mode Controls -->
    <div
      v-if="!previewMode"
      class="absolute -top-2 -right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1"
    >
      <button
        v-if="index > 0"
        @click.stop="$emit('move-up', index)"
        class="p-1.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 shadow-sm"
        title="Move up"
      >
        <Icon
          name="material-symbols:arrow-upward"
          class="w-4 h-4 text-gray-600"
        />
      </button>
      <button
        @click.stop="$emit('move-down', index)"
        class="p-1.5 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 shadow-sm"
        title="Move down"
      >
        <Icon
          name="material-symbols:arrow-downward"
          class="w-4 h-4 text-gray-600"
        />
      </button>
      <button
        @click.stop="$emit('delete', block.id)"
        class="p-1.5 bg-white border border-gray-300 rounded-lg hover:bg-red-50 shadow-sm"
        title="Delete"
      >
        <Icon
          name="material-symbols:delete-outline"
          class="w-4 h-4 text-red-600"
        />
      </button>
    </div>

    <!-- Block Content -->
    <div
      class="border-2 border-dashed rounded-lg p-6"
      :class="
        previewMode
          ? 'border-transparent'
          : 'border-gray-300 hover:border-blue-400'
      "
    >
      <!-- Hero Block -->
      <div
        v-if="block.type === 'hero'"
        class="text-center py-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white"
      >
        <h1 class="text-4xl font-bold mb-4">
          {{ block.data.title || "Hero Title" }}
        </h1>
        <p class="text-xl mb-6">{{ block.data.subtitle || "Hero subtitle" }}</p>
        <button class="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium">
          {{ block.data.buttonText || "Button" }}
        </button>
      </div>

      <!-- Features Block -->
      <div v-else-if="block.type === 'features'">
        <h2 class="text-2xl font-bold text-center mb-8">
          {{ block.data.title || "Features" }}
        </h2>
        <div class="grid grid-cols-3 gap-6">
          <div
            v-for="(item, idx) in block.data.items || []"
            :key="idx"
            class="text-center"
          >
            <div
              class="w-12 h-12 bg-blue-100 rounded-lg mx-auto mb-3 flex items-center justify-center"
            >
              <Icon
                name="material-symbols:star"
                class="w-6 h-6 text-blue-600"
              />
            </div>
            <h3 class="font-medium mb-2">{{ item.title }}</h3>
            <p class="text-sm text-gray-600">{{ item.description }}</p>
          </div>
        </div>
      </div>

      <!-- Text Block -->
      <div
        v-else-if="block.type === 'text'"
        class="prose max-w-none"
        v-html="block.data.content"
      ></div>

      <!-- Gallery Block -->
      <div v-else-if="block.type === 'gallery'">
        <div class="grid gap-4" :class="`grid-cols-${block.data.columns || 3}`">
          <div
            v-for="(image, idx) in (block.data.images || []).slice(0, 6)"
            :key="idx"
            class="aspect-square bg-gray-200 rounded-lg"
          ></div>
          <div
            v-if="!block.data.images || block.data.images.length === 0"
            class="col-span-3 aspect-video bg-gray-100 rounded-lg flex items-center justify-center text-gray-400"
          >
            <Icon
              name="material-symbols:photo-library-outline"
              class="w-12 h-12"
            />
          </div>
        </div>
      </div>

      <!-- Testimonials Block -->
      <div v-else-if="block.type === 'testimonials'">
        <h2 class="text-2xl font-bold text-center mb-8">
          {{ block.data.title || "Testimonials" }}
        </h2>
        <div class="grid grid-cols-2 gap-6">
          <div
            v-for="(item, idx) in block.data.items || []"
            :key="idx"
            class="bg-gray-50 p-6 rounded-lg"
          >
            <p class="text-gray-600 mb-4">"{{ item.quote }}"</p>
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gray-300 rounded-full"></div>
              <div>
                <div class="font-medium">{{ item.name }}</div>
                <div class="text-sm text-gray-500">{{ item.role }}</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Block -->
      <div v-else-if="block.type === 'contact'" class="max-w-md mx-auto">
        <h2 class="text-2xl font-bold text-center mb-6">
          {{ block.data.title || "Contact Us" }}
        </h2>
        <div class="space-y-4">
          <input
            type="text"
            placeholder="Name"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
          <input
            type="email"
            placeholder="Email"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg"
          />
          <textarea
            placeholder="Message"
            rows="4"
            class="w-full px-4 py-2 border border-gray-300 rounded-lg"
          ></textarea>
          <button
            class="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium"
          >
            {{ block.data.submitText || "Submit" }}
          </button>
        </div>
      </div>

      <!-- CTA Block -->
      <div
        v-else-if="block.type === 'cta'"
        class="bg-blue-600 text-white rounded-lg p-12 text-center"
      >
        <h2 class="text-3xl font-bold mb-4">
          {{ block.data.title || "Call to Action" }}
        </h2>
        <p class="text-lg mb-6">
          {{ block.data.description || "Description" }}
        </p>
        <button class="px-8 py-3 bg-white text-blue-600 rounded-lg font-medium">
          {{ block.data.buttonText || "Button" }}
        </button>
      </div>

      <!-- Unknown Block Type -->
      <div v-else class="text-center text-gray-400 py-8">
        <Icon
          name="material-symbols:help-outline"
          class="w-12 h-12 mx-auto mb-2"
        />
        <p>Unknown block type: {{ block.type }}</p>
      </div>
    </div>

    <!-- Block Type Badge -->
    <div
      v-if="!previewMode"
      class="absolute top-2 left-2 px-2 py-1 bg-gray-900 bg-opacity-75 text-white text-xs rounded"
    >
      {{ block.type }}
    </div>
  </div>
</template>

<script setup lang="ts">
interface ContentBlockData {
  id: string;
  type: string;
  data: Record<string, any>;
}

defineProps<{
  block: ContentBlockData;
  index: number;
  previewMode?: boolean;
  selected?: boolean;
}>();

defineEmits<{
  select: [id: string];
  update: [id: string, data: Record<string, any>];
  delete: [id: string];
  "move-up": [index: number];
  "move-down": [index: number];
}>();
</script>
