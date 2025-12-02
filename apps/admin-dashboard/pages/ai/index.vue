<template>
  <div>
    <h2 class="text-2xl font-semibold text-gray-900 mb-6">AI Studio</h2>
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <!-- Content Generator Card -->
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-blue-500 transition-colors cursor-pointer">
        <Icon name="material-symbols:edit-document-outline" class="w-8 h-8 text-blue-600 mb-4" />
        <h3 class="text-lg font-medium text-gray-900">Content Generator</h3>
        <p class="mt-2 text-gray-500 text-sm">Generate SEO-optimized content for your pages.</p>
      </div>

      <!-- Image Generator Card -->
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-purple-500 transition-colors cursor-pointer">
        <Icon name="material-symbols:image-outline" class="w-8 h-8 text-purple-600 mb-4" />
        <h3 class="text-lg font-medium text-gray-900">Image Generator</h3>
        <p class="mt-2 text-gray-500 text-sm">Create unique images using DALL-E 3.</p>
      </div>

      <!-- Layout Generator Card -->
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-green-500 transition-colors cursor-pointer">
        <Icon name="material-symbols:grid-view" class="w-8 h-8 text-green-600 mb-4" />
        <h3 class="text-lg font-medium text-gray-900">Layout Generator</h3>
        <p class="mt-2 text-gray-500 text-sm">Design page structures automatically.</p>
      </div>
    </div>
  </div>
</template>
