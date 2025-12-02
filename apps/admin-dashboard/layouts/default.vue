<template>
  <div class="min-h-screen bg-gray-50 flex">
    <!-- Sidebar -->
    <aside class="w-64 bg-white border-r border-gray-200 min-h-screen flex flex-col">
      <div class="p-6 border-b border-gray-200">
        <h1 class="text-xl font-bold text-gray-900">Agency Platform</h1>
      </div>
      
      <nav class="flex-1 p-4 space-y-1">
        <NuxtLink to="/" class="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100" active-class="bg-gray-100 text-blue-600">
          <Icon name="material-symbols:dashboard-outline" class="w-5 h-5 mr-3" />
          Dashboard
        </NuxtLink>
        <NuxtLink to="/sites" class="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100" active-class="bg-gray-100 text-blue-600">
          <Icon name="material-symbols:web" class="w-5 h-5 mr-3" />
          Sites
        </NuxtLink>
        <NuxtLink to="/content" class="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100" active-class="bg-gray-100 text-blue-600">
          <Icon name="material-symbols:article-outline" class="w-5 h-5 mr-3" />
          Content
        </NuxtLink>
        <NuxtLink to="/ai" class="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100" active-class="bg-gray-100 text-blue-600">
          <Icon name="material-symbols:auto-awesome-outline" class="w-5 h-5 mr-3" />
          AI Studio
        </NuxtLink>
        <NuxtLink to="/settings" class="flex items-center px-4 py-2 text-gray-700 rounded-lg hover:bg-gray-100" active-class="bg-gray-100 text-blue-600">
          <Icon name="material-symbols:settings-outline" class="w-5 h-5 mr-3" />
          Settings
        </NuxtLink>
      </nav>

      <div class="p-4 border-t border-gray-200">
        <button class="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg">
          <Icon name="material-symbols:logout" class="w-5 h-5 mr-3" />
          Sign Out
        </button>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="flex-1 p-8">
      <slot />
    </main>
  </div>
</template>

<script setup lang="ts">
</script>
