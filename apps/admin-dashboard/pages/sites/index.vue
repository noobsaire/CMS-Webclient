<template>
  <div>
    <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
      <h2 class="text-2xl font-semibold text-gray-900">Sites</h2>
      <div class="flex items-center gap-3">
        <label class="text-sm text-gray-600" for="tenant-select">Tenant</label>
        <select
          id="tenant-select"
          class="border border-gray-200 rounded-lg px-3 py-2 text-sm"
          v-model="selectedTenantId"
        >
          <option disabled value="">Select a tenant</option>
          <option v-for="tenant in tenants" :key="tenant.id" :value="tenant.id">
            {{ tenant.name }}
          </option>
        </select>
      </div>
    </div>

    <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm mb-6">
      <h3 class="text-lg font-medium text-gray-900 mb-4">Create Site</h3>
      <form class="grid grid-cols-1 md:grid-cols-2 gap-4" @submit.prevent="handleCreate">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Name</label>
          <input v-model="newSite.name" class="w-full border border-gray-200 rounded-lg px-3 py-2" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Domain</label>
          <input v-model="newSite.domain" class="w-full border border-gray-200 rounded-lg px-3 py-2" required />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Deployment Status</label>
          <select v-model="newSite.deployment_status" class="w-full border border-gray-200 rounded-lg px-3 py-2">
            <option value="draft">Draft</option>
            <option value="building">Building</option>
            <option value="deployed">Deployed</option>
            <option value="failed">Failed</option>
          </select>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Nuxt Config (JSON)</label>
          <textarea
            v-model="newSite.nuxt_config_text"
            class="w-full border border-gray-200 rounded-lg px-3 py-2 min-h-[88px]"
            placeholder='{"routeRules": {"/": {"prerender": true}}}'
          ></textarea>
        </div>
        <div class="md:col-span-2 flex justify-end">
          <button
            type="submit"
            :disabled="loading || !selectedTenantId"
            class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {{ loading ? 'Saving...' : 'Create Site' }}
          </button>
        </div>
      </form>
      <p v-if="error" class="mt-2 text-sm text-red-600">{{ error }}</p>
    </div>

    <div class="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Domain</th>
            <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
            <th scope="col" class="relative px-6 py-3">
              <span class="sr-only">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="site in sites" :key="site.id">
            <td class="px-6 py-4 whitespace-nowrap">
              <div v-if="isEditing(site.id)" class="flex items-center gap-2">
                <input v-model="editSite.name" class="border border-gray-200 rounded-lg px-3 py-2" />
              </div>
              <div v-else class="text-sm font-medium text-gray-900">{{ site.name }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div v-if="isEditing(site.id)" class="flex items-center gap-2">
                <input v-model="editSite.domain" class="border border-gray-200 rounded-lg px-3 py-2" />
              </div>
              <div v-else class="text-sm text-gray-500">{{ site.domain }}</div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <div v-if="isEditing(site.id)">
                <select v-model="editSite.deployment_status" class="border border-gray-200 rounded-lg px-3 py-2 text-sm">
                  <option value="draft">Draft</option>
                  <option value="building">Building</option>
                  <option value="deployed">Deployed</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <span v-else class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                {{ site.deployment_status }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
              <button
                v-if="isEditing(site.id)"
                class="text-green-600 hover:text-green-800"
                @click="saveEdit(site.id)"
              >
                Save
              </button>
              <button
                v-else
                class="text-indigo-600 hover:text-indigo-900"
                @click="startEdit(site)"
              >
                Edit
              </button>
              <button
                v-if="isEditing(site.id)"
                class="text-gray-500 hover:text-gray-700"
                @click="cancelEdit"
              >
                Cancel
              </button>
              <button
                class="text-red-600 hover:text-red-800"
                @click="removeSite(site.id)"
              >
                Delete
              </button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <div v-if="!loading && sites.length === 0" class="p-8 text-center text-gray-500">
        No sites found. Create one to get started.
      </div>
      <div v-if="loading" class="p-8 text-center text-gray-400">Loading sites...</div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Site } from '@ai-generator/directus-client';

const { tenants, fetchTenants } = useTenants();
const { sites, fetchSites, createSite, updateSite, deleteSite, loading, error } = useSites();
const { currentTenant, setCurrentTenant } = useAuth();

const selectedTenantId = ref<string>('');
const newSite = reactive<Partial<Site> & { nuxt_config_text?: string }>(
  {
    name: '',
    domain: '',
    deployment_status: 'draft',
    nuxt_config_text: '',
  },
);

const editSite = reactive<Partial<Site>>({});
const editingId = ref<string | null>(null);

const isEditing = (id: string) => editingId.value === id;

const resetForm = () => {
  newSite.name = '';
  newSite.domain = '';
  newSite.deployment_status = 'draft';
  newSite.nuxt_config_text = '';
};

const parseNuxtConfig = (raw?: string) => {
  if (!raw) return undefined;
  try {
    return JSON.parse(raw);
  } catch (err) {
    console.warn('Invalid Nuxt config JSON, ignoring', err);
    return undefined;
  }
};

const handleCreate = async () => {
  if (!selectedTenantId.value) return;

  const payload: Partial<Site> = {
    name: newSite.name,
    domain: newSite.domain,
    deployment_status: newSite.deployment_status,
    tenant_id: selectedTenantId.value,
    nuxt_config: parseNuxtConfig(newSite.nuxt_config_text),
  };

  await createSite(payload);
  resetForm();
};

const startEdit = (site: Site) => {
  editingId.value = site.id;
  Object.assign(editSite, site);
};

const cancelEdit = () => {
  editingId.value = null;
  Object.keys(editSite).forEach((key) => delete (editSite as any)[key]);
};

const saveEdit = async (id: string) => {
  const payload: Partial<Site> = {
    name: editSite.name,
    domain: editSite.domain,
    deployment_status: editSite.deployment_status,
  };
  await updateSite(id, payload);
  cancelEdit();
};

const removeSite = async (id: string) => {
  if (!confirm('Delete this site?')) return;
  await deleteSite(id);
};

watch(selectedTenantId, async (tenantId) => {
  await setCurrentTenant(tenantId || null);
  if (tenantId) {
    await fetchSites(tenantId);
  } else {
    sites.value = [];
  }
});

onMounted(async () => {
  await fetchTenants();
  if (!currentTenant.value && tenants.value.length) {
    await setCurrentTenant(tenants.value[0].id);
  }
  selectedTenantId.value = currentTenant.value || '';
  if (selectedTenantId.value) {
    await fetchSites(selectedTenantId.value);
  }
});
</script>
