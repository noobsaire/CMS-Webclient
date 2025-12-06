<template>
  <div class="p-8 max-w-6xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Settings</h1>
      <p class="text-gray-600 mt-2">
        Manage your tenants and system configuration
      </p>
    </div>

    <!-- Settings Navigation -->
    <div class="mb-8">
      <SettingsNavigation />
    </div>

    <div class="space-y-6">
      <div class="flex items-center justify-between">
        <div>
          <h2 class="text-2xl font-semibold text-gray-900">Settings</h2>
          <p class="text-gray-500">
            Manage tenants and set the active context for the dashboard.
          </p>
        </div>
        <div class="text-sm text-gray-600">
          Current tenant:
          <span class="font-semibold">{{
            currentTenant || "none selected"
          }}</span>
        </div>
      </div>

      <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Create Tenant</h3>
        <form
          class="grid grid-cols-1 md:grid-cols-2 gap-4"
          @submit.prevent="handleCreate"
        >
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Name</label
            >
            <input
              v-model="newTenant.name"
              class="w-full border border-gray-200 rounded-lg px-3 py-2"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Slug</label
            >
            <input
              v-model="newTenant.slug"
              class="w-full border border-gray-200 rounded-lg px-3 py-2"
              required
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Domain</label
            >
            <input
              v-model="newTenant.domain"
              class="w-full border border-gray-200 rounded-lg px-3 py-2"
            />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1"
              >Status</label
            >
            <select
              v-model="newTenant.status"
              class="w-full border border-gray-200 rounded-lg px-3 py-2"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
          <div class="md:col-span-2 flex justify-end">
            <button
              type="submit"
              :disabled="loading"
              class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
            >
              {{ loading ? "Saving..." : "Create Tenant" }}
            </button>
          </div>
        </form>
        <p v-if="error" class="mt-2 text-sm text-red-600">{{ error }}</p>
      </div>

      <div
        class="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
      >
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Name
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Slug
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Domain
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Status
              </th>
              <th
                class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="tenant in tenants" :key="tenant.id">
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {{ tenant.name }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ tenant.slug }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ tenant.domain || "—" }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span
                  class="px-2 inline-flex text-xs leading-5 font-semibold rounded-full"
                  :class="statusClass(tenant.status)"
                >
                  {{ tenant.status }}
                </span>
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-3"
              >
                <button
                  class="text-indigo-600 hover:text-indigo-900"
                  @click="selectTenant(tenant.id)"
                >
                  Set Active
                </button>
                <button
                  class="text-red-600 hover:text-red-800"
                  @click="removeTenant(tenant.id)"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
        <div
          v-if="!loading && tenants.length === 0"
          class="p-6 text-center text-gray-500"
        >
          No tenants yet.
        </div>
        <div v-if="loading" class="p-6 text-center text-gray-400">
          Loading tenants...
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Tenant } from "@ai-generator/directus-client";

const { tenants, fetchTenants, createTenant, deleteTenant, loading, error } =
  useTenants();
const { currentTenant, setCurrentTenant } = useAuth();

const newTenant = reactive<Partial<Tenant>>({
  name: "",
  slug: "",
  domain: "",
  status: "active",
});

const resetForm = () => {
  newTenant.name = "";
  newTenant.slug = "";
  newTenant.domain = "";
  newTenant.status = "active";
};

const handleCreate = async () => {
  try {
    await createTenant(newTenant);
    resetForm();
    await fetchTenants();
  } catch (err) {
    console.error("Failed to create tenant:", err);
  }
};

const selectTenant = async (id: string) => {
  await setCurrentTenant(id);
};

const removeTenant = async (id: string) => {
  if (!confirm("Delete this tenant? This will remove it from the list."))
    return;
  await deleteTenant(id);
  if (currentTenant.value === id) {
    await setCurrentTenant("");
  }
};

const statusClass = (status: Tenant["status"]) => {
  if (status === "active") return "bg-green-100 text-green-800";
  if (status === "inactive") return "bg-gray-100 text-gray-700";
  return "bg-yellow-100 text-yellow-800";
};

onMounted(async () => {
  await fetchTenants();
});
</script>
