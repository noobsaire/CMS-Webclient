<template>
  <div class="min-h-screen">
    <!-- Hero Section -->
    <section
      class="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20"
    >
      <div class="container mx-auto px-4 text-center">
        <h1 class="text-5xl font-bold mb-6">
          Welcome to Your AI-Generated Site
        </h1>
        <p class="text-xl mb-8">
          Built with Nuxt 4 and powered by Directus CMS
        </p>
        <button
          class="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Get Started
        </button>
      </div>
    </section>

    <!-- Features Section -->
    <section class="py-16 bg-gray-50">
      <div class="container mx-auto px-4">
        <h2 class="text-3xl font-bold text-center mb-12">Features</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="bg-white p-6 rounded-lg shadow-sm text-center">
            <div
              class="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Icon
                name="material-symbols:speed"
                class="w-8 h-8 text-blue-600"
              />
            </div>
            <h3 class="text-xl font-semibold mb-2">Lightning Fast</h3>
            <p class="text-gray-600">Optimized for performance with Nuxt 4</p>
          </div>

          <div class="bg-white p-6 rounded-lg shadow-sm text-center">
            <div
              class="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Icon
                name="material-symbols:auto-awesome"
                class="w-8 h-8 text-purple-600"
              />
            </div>
            <h3 class="text-xl font-semibold mb-2">AI-Powered</h3>
            <p class="text-gray-600">Content generated with AI assistance</p>
          </div>

          <div class="bg-white p-6 rounded-lg shadow-sm text-center">
            <div
              class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
            >
              <Icon
                name="material-symbols:devices"
                class="w-8 h-8 text-green-600"
              />
            </div>
            <h3 class="text-xl font-semibold mb-2">Fully Responsive</h3>
            <p class="text-gray-600">Works perfectly on all devices</p>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="py-16 bg-blue-600 text-white">
      <div class="container mx-auto px-4 text-center">
        <h2 class="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p class="text-xl mb-8">Create your own AI-powered website today</p>
        <button
          class="px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
        >
          Contact Us
        </button>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bg-gray-900 text-white py-8">
      <div class="container mx-auto px-4 text-center">
        <p>&copy; 2025 AI Website Generator. All rights reserved.</p>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
// SEO meta tags
useHead({
  title: "Home - AI Website Generator",
  meta: [
    {
      name: "description",
      content: "Create stunning websites with AI-powered content generation",
    },
  ],
});
</script>
