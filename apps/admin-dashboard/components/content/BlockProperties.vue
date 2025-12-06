<template>
  <div class="space-y-4">
    <!-- Hero Properties -->
    <div v-if="block.type === 'hero'" class="space-y-3">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Title</label
        >
        <input
          :value="block.data.title"
          @input="
            updateData('title', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Subtitle</label
        >
        <input
          :value="block.data.subtitle"
          @input="
            updateData('subtitle', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Button Text</label
        >
        <input
          :value="block.data.buttonText"
          @input="
            updateData('buttonText', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Button Link</label
        >
        <input
          :value="block.data.buttonLink"
          @input="
            updateData('buttonLink', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
    </div>

    <!-- Features Properties -->
    <div v-else-if="block.type === 'features'" class="space-y-3">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Section Title</label
        >
        <input
          :value="block.data.title"
          @input="
            updateData('title', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2"
          >Feature Items</label
        >
        <div
          v-for="(item, idx) in block.data.items || []"
          :key="idx"
          class="mb-3 p-3 bg-gray-50 rounded-lg"
        >
          <input
            :value="item.title"
            @input="
              updateItemField(
                idx,
                'title',
                ($event.target as HTMLInputElement).value,
              )
            "
            placeholder="Title"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
          />
          <textarea
            :value="item.description"
            @input="
              updateItemField(
                idx,
                'description',
                ($event.target as HTMLTextAreaElement).value,
              )
            "
            placeholder="Description"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg"
            rows="2"
          ></textarea>
        </div>
        <button
          @click="addFeatureItem"
          class="text-sm text-blue-600 hover:text-blue-700"
        >
          + Add Feature
        </button>
      </div>
    </div>

    <!-- Text Properties -->
    <div v-else-if="block.type === 'text'" class="space-y-3">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Content</label
        >
        <textarea
          :value="block.data.content"
          @input="
            updateData('content', ($event.target as HTMLTextAreaElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-sm"
          rows="8"
        ></textarea>
        <p class="text-xs text-gray-500 mt-1">HTML content supported</p>
      </div>
    </div>

    <!-- Contact Properties -->
    <div v-else-if="block.type === 'contact'" class="space-y-3">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Form Title</label
        >
        <input
          :value="block.data.title"
          @input="
            updateData('title', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Submit Button Text</label
        >
        <input
          :value="block.data.submitText"
          @input="
            updateData('submitText', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
    </div>

    <!-- CTA Properties -->
    <div v-else-if="block.type === 'cta'" class="space-y-3">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Title</label
        >
        <input
          :value="block.data.title"
          @input="
            updateData('title', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Description</label
        >
        <textarea
          :value="block.data.description"
          @input="
            updateData(
              'description',
              ($event.target as HTMLTextAreaElement).value,
            )
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
          rows="3"
        ></textarea>
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Button Text</label
        >
        <input
          :value="block.data.buttonText"
          @input="
            updateData('buttonText', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Button Link</label
        >
        <input
          :value="block.data.buttonLink"
          @input="
            updateData('buttonLink', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
    </div>

    <!-- Testimonials Properties -->
    <div v-else-if="block.type === 'testimonials'" class="space-y-3">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1"
          >Section Title</label
        >
        <input
          :value="block.data.title"
          @input="
            updateData('title', ($event.target as HTMLInputElement).value)
          "
          class="w-full px-3 py-2 border border-gray-300 rounded-lg"
        />
      </div>
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2"
          >Testimonial Items</label
        >
        <div
          v-for="(item, idx) in block.data.items || []"
          :key="idx"
          class="mb-3 p-3 bg-gray-50 rounded-lg"
        >
          <input
            :value="item.name"
            @input="
              updateItemField(
                idx,
                'name',
                ($event.target as HTMLInputElement).value,
              )
            "
            placeholder="Name"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
          />
          <input
            :value="item.role"
            @input="
              updateItemField(
                idx,
                'role',
                ($event.target as HTMLInputElement).value,
              )
            "
            placeholder="Role/Title"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg mb-2"
          />
          <textarea
            :value="item.quote"
            @input="
              updateItemField(
                idx,
                'quote',
                ($event.target as HTMLTextAreaElement).value,
              )
            "
            placeholder="Quote"
            class="w-full px-3 py-2 border border-gray-300 rounded-lg"
            rows="2"
          ></textarea>
        </div>
        <button
          @click="addTestimonialItem"
          class="text-sm text-blue-600 hover:text-blue-700"
        >
          + Add Testimonial
        </button>
      </div>
    </div>

    <!-- Generic message for unsupported types -->
    <div v-else class="text-sm text-gray-500">
      No editable properties for this block type.
    </div>
  </div>
</template>

<script setup lang="ts">
interface ContentBlockData {
  id: string;
  type: string;
  data: Record<string, any>;
}

const props = defineProps<{
  block: ContentBlockData;
}>();

const emit = defineEmits<{
  update: [id: string, data: Record<string, any>];
}>();

const updateData = (key: string, value: any) => {
  const updatedData = { ...props.block.data, [key]: value };
  emit("update", props.block.id, updatedData);
};

const updateItemField = (index: number, field: string, value: any) => {
  const items = [...(props.block.data.items || [])];
  items[index] = { ...items[index], [field]: value };
  updateData("items", items);
};

const addFeatureItem = () => {
  const items = [...(props.block.data.items || [])];
  items.push({
    title: "New Feature",
    description: "Description",
    icon: "star",
  });
  updateData("items", items);
};

const addTestimonialItem = () => {
  const items = [...(props.block.data.items || [])];
  items.push({ name: "Name", role: "Role", quote: "Quote", avatar: "" });
  updateData("items", items);
};
</script>
