<template>
  <div>
    <NuxtPage />
  </div>
</template>

<script setup lang="ts">
// Dynamic page rendering from Directus will be handled here
const route = useRoute();

// SEO meta tags
useHead({
  title: "My Generated Site",
  meta: [{ name: "description", content: "AI-generated website" }],
});
</script>
