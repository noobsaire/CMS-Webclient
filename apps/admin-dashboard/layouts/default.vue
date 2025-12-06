<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Sidebar -->
    <aside
      class="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col"
    >
      <div class="p-6 border-b border-gray-200">
        <h1 class="text-xl font-bold text-gray-900">AI Generator</h1>
        <p class="text-xs text-gray-500 mt-1">Agency Platform</p>
      </div>

      <!-- Tenant Selector -->
      <div v-if="tenants.length > 0" class="p-4 border-b border-gray-200">
        <label class="block text-xs font-medium text-gray-700 mb-2"
          >Current Tenant</label
        >
        <select
          v-model="selectedTenant"
          @change="handleTenantChange"
          class="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="">Select Tenant</option>
          <option v-for="tenant in tenants" :key="tenant.id" :value="tenant.id">
            {{ tenant.name }}
          </option>
        </select>
      </div>

      <nav class="flex-1 p-4 space-y-1">
        <NuxtLink
          to="/"
          class="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
          active-class="bg-blue-50 text-blue-600 font-medium"
        >
          <Icon
            name="material-symbols:dashboard-outline"
            class="w-5 h-5 mr-3"
          />
          Dashboard
        </NuxtLink>
        <NuxtLink
          to="/sites"
          class="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
          active-class="bg-blue-50 text-blue-600 font-medium"
        >
          <Icon name="material-symbols:web" class="w-5 h-5 mr-3" />
          Sites
        </NuxtLink>
        <NuxtLink
          to="/content"
          class="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
          active-class="bg-blue-50 text-blue-600 font-medium"
        >
          <Icon name="material-symbols:article-outline" class="w-5 h-5 mr-3" />
          Content
        </NuxtLink>
        <NuxtLink
          to="/ai"
          class="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
          active-class="bg-blue-50 text-blue-600 font-medium"
        >
          <Icon
            name="material-symbols:auto-awesome-outline"
            class="w-5 h-5 mr-3"
          />
          AI Studio
        </NuxtLink>
        <NuxtLink
          to="/settings"
          class="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100"
          active-class="bg-blue-50 text-blue-600 font-medium"
        >
          <Icon name="material-symbols:settings-outline" class="w-5 h-5 mr-3" />
          Settings
        </NuxtLink>
      </nav>

      <div class="p-4 border-t border-gray-200">
        <div v-if="user" class="flex items-center mb-3 px-2">
          <div
            class="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-medium"
          >
            {{ user.first_name?.[0] || "U" }}
          </div>
          <div class="ml-3 flex-1 min-w-0">
            <p class="text-sm font-medium text-gray-900 truncate">
              {{ user.first_name }} {{ user.last_name }}
            </p>
            <p class="text-xs text-gray-500 truncate">{{ user.email }}</p>
          </div>
        </div>
        <button
          @click="handleLogout"
          class="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg"
        >
          <Icon name="material-symbols:logout" class="w-5 h-5 mr-3" />
          Sign Out
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 overflow-auto">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
const { user, fetchUser, setCurrentTenant, logout } = useAuth();
const { tenants, fetchTenants } = useTenants();

const selectedTenant = ref("");

// Fetch user and tenants on mount
onMounted(async () => {
  await fetchUser();
  await fetchTenants();

  // Set first tenant as default if available
  if (tenants.value.length > 0 && !selectedTenant.value) {
    selectedTenant.value = tenants.value[0].id;
    await setCurrentTenant(selectedTenant.value);
  }
});

const handleTenantChange = async () => {
  if (selectedTenant.value) {
    await setCurrentTenant(selectedTenant.value);
  }
};

const handleLogout = async () => {
  await logout();
};
</script>
