<template>
  <div class="p-8 max-w-6xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">API Keys</h1>
      <p class="text-gray-600 mt-2">
        Manage API keys and external integrations
      </p>
    </div>

    <!-- Settings Navigation -->
    <div class="mb-8">
      <SettingsNavigation />
    </div>

    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-semibold text-gray-900">API Keys & Tokens</h2>
        <p class="text-gray-500 mt-1">
          Manage API access tokens for external integrations
        </p>
      </div>

      <!-- Create API Key -->
      <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h3 class="text-lg font-medium text-gray-900 mb-4">
          Generate New API Key
        </h3>
        <form @submit.prevent="generateKey" class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Key Name</label
              >
              <input
                v-model="newKey.name"
                type="text"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
                placeholder="Production API Key"
                required
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Scope</label
              >
              <select
                v-model="newKey.scope"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
              >
                <option value="read">Read Only</option>
                <option value="write">Read & Write</option>
                <option value="admin">Admin Access</option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Tenant</label
              >
              <select
                v-model="newKey.tenant_id"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
              >
                <option value="">All Tenants</option>
                <option
                  v-for="tenant in tenants"
                  :key="tenant.id"
                  :value="tenant.id"
                >
                  {{ tenant.name }}
                </option>
              </select>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Expiration</label
              >
              <select
                v-model="newKey.expiration"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
              >
                <option value="30">30 days</option>
                <option value="90">90 days</option>
                <option value="365">1 year</option>
                <option value="never">Never</option>
              </select>
            </div>
          </div>
          <div class="flex justify-end">
            <button
              type="submit"
              class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Generate API Key
            </button>
          </div>
        </form>
      </div>

      <!-- Generated Key Display -->
      <div
        v-if="generatedKey"
        class="bg-green-50 border border-green-200 rounded-xl p-6"
      >
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <h3 class="text-lg font-medium text-green-900 mb-2">
              API Key Generated Successfully!
            </h3>
            <p class="text-sm text-green-700 mb-4">
              Copy this key now. You won't be able to see it again.
            </p>
            <div
              class="bg-white border border-green-300 rounded-lg p-3 font-mono text-sm break-all"
            >
              {{ generatedKey }}
            </div>
          </div>
          <button
            @click="copyToClipboard(generatedKey)"
            class="ml-4 text-green-700 hover:text-green-900"
          >
            <Icon name="material-symbols:content-copy" class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- API Keys List -->
      <div
        class="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
      >
        <div class="px-6 py-4 border-b border-gray-200">
          <h3 class="text-lg font-medium text-gray-900">Active API Keys</h3>
        </div>
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Name
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Scope
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Tenant
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Created
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Expires
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Last Used
              </th>
              <th
                class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="key in apiKeys" :key="key.id">
              <td
                class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900"
              >
                {{ key.name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="px-2 py-1 text-xs font-semibold rounded-full"
                  :class="scopeClass(key.scope)"
                >
                  {{ key.scope }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ key.tenant_name || "All" }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(key.created_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ key.expires_at ? formatDate(key.expires_at) : "Never" }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ key.last_used ? formatDate(key.last_used) : "Never" }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-right text-sm">
                <button
                  @click="revokeKey(key.id)"
                  class="text-red-600 hover:text-red-800"
                >
                  Revoke
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div v-if="apiKeys.length === 0" class="p-6 text-center text-gray-500">
          No API keys generated yet
        </div>
      </div>

      <!-- Directus Connection Settings -->
      <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h3 class="text-lg font-medium text-gray-900 mb-4">
          Directus Connection
        </h3>
        <div class="space-y-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Directus URL</label
            >
            <input
              v-model="directusUrl"
              type="url"
              class="w-full border border-gray-200 rounded-lg px-3 py-2"
              readonly
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Admin Token</label
            >
            <div class="flex gap-2">
              <input
                :type="showToken ? 'text' : 'password'"
                :value="directusToken"
                class="flex-1 border border-gray-200 rounded-lg px-3 py-2 font-mono text-sm"
                readonly
              />
              <button
                @click="showToken = !showToken"
                class="px-3 py-2 border border-gray-200 rounded-lg hover:bg-gray-50"
              >
                <Icon
                  :name="
                    showToken
                      ? 'material-symbols:visibility-off'
                      : 'material-symbols:visibility'
                  "
                />
              </button>
            </div>
          </div>
          <div class="flex items-center justify-between pt-4 border-t">
            <span class="text-sm text-gray-600">Connection Status:</span>
            <span
              class="px-3 py-1 text-xs font-semibold rounded-full"
              :class="
                connectionStatus
                  ? 'bg-green-100 text-green-800'
                  : 'bg-red-100 text-red-800'
              "
            >
              {{ connectionStatus ? "Connected" : "Disconnected" }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { tenants, fetchTenants } = useTenants();
const config = useRuntimeConfig();

const newKey = reactive({
  name: "",
  scope: "read",
  tenant_id: "",
  expiration: "90",
});

const generatedKey = ref("");
const apiKeys = ref([
  {
    id: "1",
    name: "Production API",
    scope: "read",
    tenant_name: "Acme Corporation",
    created_at: new Date().toISOString(),
    expires_at: null,
    last_used: new Date().toISOString(),
  },
]);

const directusUrl = ref(config.public.directusUrl);
const directusToken = ref("••••••••••••••••••••••••••••••••");
const showToken = ref(false);
const connectionStatus = ref(true);

const generateKey = () => {
  // Generate a random API key
  const key =
    "ak_" +
    Math.random().toString(36).substring(2, 15) +
    Math.random().toString(36).substring(2, 15);
  generatedKey.value = key;

  // Add to list
  apiKeys.value.unshift({
    id: Date.now().toString(),
    name: newKey.name,
    scope: newKey.scope,
    tenant_name:
      tenants.value.find((t) => t.id === newKey.tenant_id)?.name || "All",
    created_at: new Date().toISOString(),
    expires_at:
      newKey.expiration === "never"
        ? null
        : new Date(
            Date.now() + parseInt(newKey.expiration) * 24 * 60 * 60 * 1000,
          ).toISOString(),
    last_used: null,
  });

  // Reset form
  newKey.name = "";
  newKey.scope = "read";
  newKey.tenant_id = "";
  newKey.expiration = "90";
};

const revokeKey = (id: string) => {
  if (confirm("Revoke this API key? This action cannot be undone.")) {
    apiKeys.value = apiKeys.value.filter((k) => k.id !== id);
  }
};

const copyToClipboard = async (text: string) => {
  await navigator.clipboard.writeText(text);
  alert("Copied to clipboard!");
};

const scopeClass = (scope: string) => {
  if (scope === "admin") return "bg-red-100 text-red-800";
  if (scope === "write") return "bg-yellow-100 text-yellow-800";
  return "bg-blue-100 text-blue-800";
};

const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

onMounted(() => {
  fetchTenants();
});
</script>
