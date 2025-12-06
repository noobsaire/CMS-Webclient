<template>
  <div class="p-8 max-w-6xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">CSS & Theming</h1>
      <p class="text-gray-600 mt-2">
        Customize your site's appearance and styles
      </p>
    </div>

    <!-- Settings Navigation -->
    <div class="mb-8">
      <SettingsNavigation />
    </div>

    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-semibold text-gray-900">CSS Customization</h2>
        <p class="text-gray-500 mt-1">
          Customize the appearance of your client sites with CSS variables and
          themes
        </p>
      </div>

      <!-- Theme Selector -->
      <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Select Tenant</h3>
        <select
          v-model="selectedTenantId"
          class="w-full border border-gray-200 rounded-lg px-3 py-2"
          @change="loadTenantStyles"
        >
          <option value="">Select a tenant to customize</option>
          <option v-for="tenant in tenants" :key="tenant.id" :value="tenant.id">
            {{ tenant.name }}
          </option>
        </select>
      </div>

      <div v-if="selectedTenantId" class="space-y-6">
        <!-- Color Scheme -->
        <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Color Scheme</h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Primary Color</label
              >
              <div class="flex items-center gap-2">
                <input
                  v-model="cssVars.primaryColor"
                  type="color"
                  class="h-10 w-20 border border-gray-200 rounded cursor-pointer"
                />
                <input
                  v-model="cssVars.primaryColor"
                  type="text"
                  class="flex-1 border border-gray-200 rounded-lg px-3 py-2 font-mono text-sm"
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Secondary Color</label
              >
              <div class="flex items-center gap-2">
                <input
                  v-model="cssVars.secondaryColor"
                  type="color"
                  class="h-10 w-20 border border-gray-200 rounded cursor-pointer"
                />
                <input
                  v-model="cssVars.secondaryColor"
                  type="text"
                  class="flex-1 border border-gray-200 rounded-lg px-3 py-2 font-mono text-sm"
                />
              </div>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Accent Color</label
              >
              <div class="flex items-center gap-2">
                <input
                  v-model="cssVars.accentColor"
                  type="color"
                  class="h-10 w-20 border border-gray-200 rounded cursor-pointer"
                />
                <input
                  v-model="cssVars.accentColor"
                  type="text"
                  class="flex-1 border border-gray-200 rounded-lg px-3 py-2 font-mono text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Typography -->
        <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Typography</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Font Family (Headings)</label
              >
              <select
                v-model="cssVars.fontHeading"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
              >
                <option value="'Inter', sans-serif">Inter</option>
                <option value="'Poppins', sans-serif">Poppins</option>
                <option value="'Roboto', sans-serif">Roboto</option>
                <option value="'Playfair Display', serif">
                  Playfair Display
                </option>
                <option value="'Merriweather', serif">Merriweather</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Font Family (Body)</label
              >
              <select
                v-model="cssVars.fontBody"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
              >
                <option value="'Inter', sans-serif">Inter</option>
                <option value="'Open Sans', sans-serif">Open Sans</option>
                <option value="'Roboto', sans-serif">Roboto</option>
                <option value="'Lato', sans-serif">Lato</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Base Font Size</label
              >
              <input
                v-model="cssVars.fontSize"
                type="text"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
                placeholder="16px"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Line Height</label
              >
              <input
                v-model="cssVars.lineHeight"
                type="text"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
                placeholder="1.6"
              />
            </div>
          </div>
        </div>

        <!-- Spacing & Layout -->
        <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            Spacing & Layout
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Border Radius</label
              >
              <select
                v-model="cssVars.borderRadius"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
              >
                <option value="0">None</option>
                <option value="0.25rem">Small</option>
                <option value="0.5rem">Medium</option>
                <option value="0.75rem">Large</option>
                <option value="1rem">Extra Large</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Container Max Width</label
              >
              <input
                v-model="cssVars.containerWidth"
                type="text"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
                placeholder="1280px"
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2"
                >Section Spacing</label
              >
              <input
                v-model="cssVars.sectionSpacing"
                type="text"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
                placeholder="4rem"
              />
            </div>
          </div>
        </div>

        <!-- Custom CSS -->
        <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Custom CSS</h3>
          <p class="text-sm text-gray-500 mb-3">
            Add custom CSS rules that will be injected into the client site
          </p>
          <textarea
            v-model="customCss"
            class="w-full h-64 border border-gray-200 rounded-lg px-3 py-2 font-mono text-sm"
            placeholder="/* Add your custom CSS here */"
          ></textarea>
        </div>

        <!-- Preview -->
        <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Preview</h3>
          <div
            class="border-2 border-dashed border-gray-300 rounded-lg p-8"
            :style="previewStyles"
          >
            <h1 class="text-4xl font-bold mb-4">Sample Heading</h1>
            <p class="mb-4">
              This is a sample paragraph to preview your typography and color
              choices. Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
            <button
              class="px-6 py-3 rounded font-semibold"
              :style="buttonStyles"
            >
              Sample Button
            </button>
          </div>
        </div>

        <!-- CSS Variables Output -->
        <div class="bg-gray-50 border border-gray-200 rounded-xl p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            Generated CSS Variables
          </h3>
          <pre
            class="bg-white border border-gray-200 rounded-lg p-4 overflow-x-auto text-sm font-mono"
            >{{ generatedCSS }}</pre
          >
          <div class="flex justify-end gap-3 mt-4">
            <button
              @click="copyCSS"
              class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Copy CSS
            </button>
            <button
              @click="saveStyles"
              class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save Changes
            </button>
          </div>
        </div>
      </div>

      <div
        v-else
        class="bg-white border border-gray-200 rounded-xl p-12 text-center"
      >
        <p class="text-gray-500">
          Select a tenant above to customize their CSS styles
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { tenants, fetchTenants } = useTenants();

const selectedTenantId = ref("");
const cssVars = reactive({
  primaryColor: "#3b82f6",
  secondaryColor: "#8b5cf6",
  accentColor: "#10b981",
  fontHeading: "'Inter', sans-serif",
  fontBody: "'Inter', sans-serif",
  fontSize: "16px",
  lineHeight: "1.6",
  borderRadius: "0.5rem",
  containerWidth: "1280px",
  sectionSpacing: "4rem",
});

const customCss = ref("");

const previewStyles = computed(() => ({
  fontFamily: cssVars.fontBody,
  fontSize: cssVars.fontSize,
  lineHeight: cssVars.lineHeight,
  color: "#1f2937",
}));

const buttonStyles = computed(() => ({
  backgroundColor: cssVars.primaryColor,
  color: "white",
  borderRadius: cssVars.borderRadius,
}));

const generatedCSS = computed(() => {
  return `:root {
  --color-primary: ${cssVars.primaryColor};
  --color-secondary: ${cssVars.secondaryColor};
  --color-accent: ${cssVars.accentColor};
  --font-heading: ${cssVars.fontHeading};
  --font-body: ${cssVars.fontBody};
  --font-size-base: ${cssVars.fontSize};
  --line-height: ${cssVars.lineHeight};
  --border-radius: ${cssVars.borderRadius};
  --container-width: ${cssVars.containerWidth};
  --section-spacing: ${cssVars.sectionSpacing};
}

${customCss.value}`;
});

const loadTenantStyles = () => {
  // Load saved styles for tenant (mock for now)
  console.log("Loading styles for tenant:", selectedTenantId.value);
};

const saveStyles = () => {
  alert("CSS styles saved successfully for tenant!");
  console.log(
    "Saving CSS for tenant:",
    selectedTenantId.value,
    generatedCSS.value,
  );
};

const copyCSS = async () => {
  await navigator.clipboard.writeText(generatedCSS.value);
  alert("CSS copied to clipboard!");
};

onMounted(() => {
  fetchTenants();
});
</script>
