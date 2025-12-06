<template>
  <div class="min-h-screen bg-gray-50 p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-6 flex items-center justify-between">
        <div class="flex items-center gap-4">
          <NuxtLink to="/content" class="p-2 hover:bg-gray-100 rounded-lg">
            <Icon
              name="material-symbols:arrow-back"
              class="w-6 h-6 text-gray-600"
            />
          </NuxtLink>
          <div>
            <h1 class="text-2xl font-bold text-gray-900">
              {{ page?.title || "Edit Page" }}
            </h1>
            <p class="text-sm text-gray-500">{{ page?.slug }}</p>
          </div>
        </div>

        <div class="flex items-center gap-3">
          <select
            v-model="page.status"
            class="px-3 py-2 border border-gray-300 rounded-lg text-sm"
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
          <button
            @click="publishPage"
            class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center gap-2"
          >
            <Icon
              name="material-symbols:check-circle-outline"
              class="w-5 h-5"
            />
            Publish
          </button>
        </div>
      </div>

      <!-- Page Builder -->
      <PageBuilder
        :page-id="pageId"
        :initial-blocks="page?.content?.blocks || []"
        @save="handleSave"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();
const pageId = route.params.id as string;

interface Page {
  id: string;
  title: string;
  slug: string;
  site_id: string;
  tenant_id: string;
  status: "draft" | "published";
  seo_title?: string;
  seo_description?: string;
  content?: {
    blocks: any[];
  };
}

const page = ref<Page>({
  id: pageId,
  title: "Untitled Page",
  slug: "/untitled",
  site_id: "",
  tenant_id: "",
  status: "draft",
  content: {
    blocks: [],
  },
});

const handleSave = async (blocks: any[]) => {
  if (page.value) {
    page.value.content = { blocks };
    // Here you would save to Directus
    console.log("Saving page:", page.value);
  }
};

const publishPage = async () => {
  if (page.value) {
    page.value.status = "published";
    await handleSave(page.value.content?.blocks || []);
    alert("Page published successfully!");
  }
};

onMounted(async () => {
  // Load page data from Directus
  // For now using mock data
  console.log("Loading page:", pageId);
});
</script>
