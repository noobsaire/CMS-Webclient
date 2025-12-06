<template>
  <div class="bg-white rounded-lg border border-gray-200 overflow-hidden">
    <nav class="flex flex-col">
      <NuxtLink
        v-for="item in navigationItems"
        :key="item.path"
        :to="`/settings${item.path}`"
        class="flex items-center px-6 py-4 border-b border-gray-200 text-gray-700 hover:bg-gray-50 transition-colors"
        :class="{
          'bg-blue-50 text-blue-600 border-l-4 border-l-blue-600': isActive(
            item.path,
          ),
        }"
      >
        <Icon :name="item.icon" class="w-5 h-5 mr-4" />
        <div class="flex-1">
          <div class="font-medium">{{ item.title }}</div>
          <div class="text-sm text-gray-500 mt-0.5">{{ item.description }}</div>
        </div>
        <Icon
          name="material-symbols:chevron-right"
          class="w-5 h-5 text-gray-400"
          :class="{ 'text-blue-600': isActive(item.path) }"
        />
      </NuxtLink>
    </nav>
  </div>
</template>

<script setup lang="ts">
const route = useRoute();

const navigationItems = [
  {
    path: "",
    title: "General",
    description: "Manage tenants and basic settings",
    icon: "material-symbols:settings-outline",
  },
  {
    path: "/api",
    title: "API Keys",
    description: "Manage API keys and integrations",
    icon: "material-symbols:key-outline",
  },
  {
    path: "/css",
    title: "CSS & Theming",
    description: "Customize styles and appearance",
    icon: "material-symbols:palette-outline",
  },
  {
    path: "/permissions",
    title: "Permissions",
    description: "Control roles and access levels",
    icon: "material-symbols:shield-outline",
  },
];

const isActive = (path: string) => {
  if (path === "") {
    return route.path === "/settings" || route.path === "/settings/";
  }
  return (
    route.path === `/settings${path}` || route.path === `/settings${path}/`
  );
};
</script>
