<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h2 class="text-2xl font-semibold text-gray-900">Dashboard Overview</h2>
      <span v-if="currentTenant" class="text-sm text-gray-500">Tenant: {{ currentTenant }}</span>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div class="text-gray-500 text-sm font-medium">Total Sites</div>
        <div class="mt-2 text-3xl font-bold text-gray-900">
          <span v-if="!loading">{{ metrics.sites }}</span>
          <span v-else class="text-gray-300">•••</span>
        </div>
      </div>
      
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div class="text-gray-500 text-sm font-medium">Active Deployments</div>
        <div class="mt-2 text-3xl font-bold text-gray-900">
          <span v-if="!loading">{{ metrics.activeDeployments }}</span>
          <span v-else class="text-gray-300">•••</span>
        </div>
      </div>
      
      <div class="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div class="text-gray-500 text-sm font-medium">Published Pages</div>
        <div class="mt-2 text-3xl font-bold text-gray-900">
          <span v-if="!loading">{{ metrics.pages }}</span>
          <span v-else class="text-gray-300">•••</span>
        </div>
      </div>
    </div>

    <div v-if="error" class="mt-4 text-sm text-red-600">{{ error }}</div>
  </div>
</template>

<script setup lang="ts">
import { readItems } from '@directus/sdk';

const directus = useDirectus();
const { currentTenant } = useAuth();

const loading = ref(true);
const error = ref<string | null>(null);
const metrics = reactive({
  sites: 0,
  activeDeployments: 0,
  pages: 0,
});

const countFromResponse = (response: any) => {
  if (response?.meta?.total_count !== undefined) return response.meta.total_count as number;
  if (Array.isArray(response?.data)) return response.data.length;
  if (Array.isArray(response)) return response.length;
  return 0;
};

const fetchMetrics = async () => {
  loading.value = true;
  error.value = null;

  const tenantFilter = currentTenant.value
    ? {
        tenant_id: { _eq: currentTenant.value },
      }
    : undefined;

  try {
    const [sitesResp, activeResp, pagesResp] = await Promise.all([
      directus.request(
        readItems('sites', {
          filter: tenantFilter,
          limit: 0,
          meta: ['total_count'],
        }),
      ),
      directus.request(
        readItems('sites', {
          filter: {
            ...(tenantFilter ?? {}),
            deployment_status: { _eq: 'deployed' },
          },
          limit: 0,
          meta: ['total_count'],
        }),
      ),
      directus.request(
        readItems('pages', {
          filter: tenantFilter
            ? {
                _and: [tenantFilter, { status: { _eq: 'published' } }],
              }
            : { status: { _eq: 'published' } },
          limit: 0,
          meta: ['total_count'],
        }),
      ),
    ]);

    metrics.sites = countFromResponse(sitesResp);
    metrics.activeDeployments = countFromResponse(activeResp);
    metrics.pages = countFromResponse(pagesResp);
  } catch (err: any) {
    error.value = err.message || 'Failed to load metrics';
    metrics.sites = 0;
    metrics.activeDeployments = 0;
    metrics.pages = 0;
  } finally {
    loading.value = false;
  }
};

watch(currentTenant, () => {
  fetchMetrics();
});

onMounted(() => {
  fetchMetrics();
});
</script>
