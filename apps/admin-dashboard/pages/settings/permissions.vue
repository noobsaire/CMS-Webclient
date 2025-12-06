<template>
  <div class="p-8 max-w-6xl mx-auto">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-gray-900">Permissions</h1>
      <p class="text-gray-600 mt-2">Manage roles and access control</p>
    </div>

    <!-- Settings Navigation -->
    <div class="mb-8">
      <SettingsNavigation />
    </div>

    <div class="space-y-6">
      <div>
        <h2 class="text-2xl font-semibold text-gray-900">
          Permissions & Access Control
        </h2>
        <p class="text-gray-500 mt-1">
          Manage user roles and permissions for your tenants
        </p>
      </div>

      <!-- Tenant Selector -->
      <div class="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
        <label class="block text-sm font-medium text-gray-700 mb-2"
          >Select Tenant</label
        >
        <select
          v-model="selectedTenantId"
          class="w-full border border-gray-200 rounded-lg px-3 py-2"
          @change="loadPermissions"
        >
          <option value="">All Tenants (Global)</option>
          <option v-for="tenant in tenants" :key="tenant.id" :value="tenant.id">
            {{ tenant.name }}
          </option>
        </select>
      </div>

      <!-- Roles Management -->
      <div
        class="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
      >
        <div
          class="px-6 py-4 border-b border-gray-200 flex items-center justify-between"
        >
          <h3 class="text-lg font-medium text-gray-900">User Roles</h3>
          <button
            @click="showCreateRole = true"
            class="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
          >
            Create Role
          </button>
        </div>
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Role Name
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Users
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Permissions
              </th>
              <th
                class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase"
              >
                Created
              </th>
              <th
                class="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="role in roles" :key="role.id">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <Icon :name="role.icon" class="w-5 h-5 mr-2 text-gray-400" />
                  <div>
                    <div class="text-sm font-medium text-gray-900">
                      {{ role.name }}
                    </div>
                    <div class="text-xs text-gray-500">
                      {{ role.description }}
                    </div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ role.user_count }} users
              </td>
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex flex-wrap gap-1">
                  <span
                    v-for="perm in role.permissions.slice(0, 3)"
                    :key="perm"
                    class="px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded"
                  >
                    {{ perm }}
                  </span>
                  <span
                    v-if="role.permissions.length > 3"
                    class="text-xs text-gray-500"
                  >
                    +{{ role.permissions.length - 3 }} more
                  </span>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(role.created_at) }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap text-right text-sm space-x-3"
              >
                <button
                  @click="editRole(role)"
                  class="text-indigo-600 hover:text-indigo-900"
                >
                  Edit
                </button>
                <button
                  v-if="!role.system"
                  @click="deleteRole(role.id)"
                  class="text-red-600 hover:text-red-800"
                >
                  Delete
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Permissions Matrix -->
      <div
        class="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden"
      >
        <div class="px-6 py-4 border-b border-gray-200">
          <h3 class="text-lg font-medium text-gray-900">Permissions Matrix</h3>
          <p class="text-sm text-gray-500 mt-1">
            Configure what each role can access
          </p>
        </div>
        <div class="overflow-x-auto">
          <table class="min-w-full">
            <thead class="bg-gray-50">
              <tr>
                <th
                  class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase sticky left-0 bg-gray-50"
                >
                  Resource
                </th>
                <th
                  v-for="role in roles"
                  :key="role.id"
                  class="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase"
                >
                  {{ role.name }}
                </th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="resource in resources" :key="resource.name">
                <td
                  class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 sticky left-0 bg-white"
                >
                  <div class="flex items-center">
                    <Icon
                      :name="resource.icon"
                      class="w-4 h-4 mr-2 text-gray-400"
                    />
                    {{ resource.name }}
                  </div>
                </td>
                <td
                  v-for="role in roles"
                  :key="role.id"
                  class="px-4 py-4 text-center"
                >
                  <select
                    v-model="permissionMatrix[`${resource.name}-${role.id}`]"
                    class="border border-gray-200 rounded px-2 py-1 text-xs"
                    @change="updatePermission(resource.name, role.id, $event)"
                  >
                    <option value="none">None</option>
                    <option value="read">Read</option>
                    <option value="write">Write</option>
                    <option value="full">Full</option>
                  </select>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="px-6 py-4 bg-gray-50 flex justify-end">
          <button
            @click="savePermissions"
            class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Save Permissions
          </button>
        </div>
      </div>

      <!-- Create Role Modal -->
      <div
        v-if="showCreateRole"
        class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
        @click.self="showCreateRole = false"
      >
        <div class="bg-white rounded-xl p-6 max-w-md w-full mx-4">
          <h3 class="text-lg font-medium text-gray-900 mb-4">
            Create New Role
          </h3>
          <form @submit.prevent="createRole" class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Role Name</label
              >
              <input
                v-model="newRole.name"
                type="text"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
                required
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Description</label
              >
              <textarea
                v-model="newRole.description"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
                rows="3"
              ></textarea>
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1"
                >Icon</label
              >
              <input
                v-model="newRole.icon"
                type="text"
                class="w-full border border-gray-200 rounded-lg px-3 py-2"
                placeholder="material-symbols:person"
              />
            </div>
            <div class="flex justify-end gap-3 pt-4">
              <button
                type="button"
                @click="showCreateRole = false"
                class="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Create Role
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const { tenants, fetchTenants } = useTenants();

const selectedTenantId = ref("");
const showCreateRole = ref(false);

const roles = ref([
  {
    id: "1",
    name: "Admin",
    description: "Full access to all resources",
    icon: "material-symbols:admin-panel-settings",
    permissions: ["sites.full", "content.full", "users.full", "settings.full"],
    user_count: 2,
    created_at: new Date().toISOString(),
    system: true,
  },
  {
    id: "2",
    name: "Editor",
    description: "Can edit content and pages",
    icon: "material-symbols:edit-document",
    permissions: ["sites.read", "content.write", "pages.write"],
    user_count: 5,
    created_at: new Date().toISOString(),
    system: false,
  },
  {
    id: "3",
    name: "Viewer",
    description: "Read-only access",
    icon: "material-symbols:visibility",
    permissions: ["sites.read", "content.read", "pages.read"],
    user_count: 12,
    created_at: new Date().toISOString(),
    system: false,
  },
]);

const resources = ref([
  { name: "Sites", icon: "material-symbols:web" },
  { name: "Pages", icon: "material-symbols:description" },
  { name: "Content", icon: "material-symbols:article" },
  { name: "Media", icon: "material-symbols:image" },
  { name: "Users", icon: "material-symbols:group" },
  { name: "Settings", icon: "material-symbols:settings" },
  { name: "AI Generation", icon: "material-symbols:auto-awesome" },
]);

const permissionMatrix = reactive<Record<string, string>>({});

const newRole = reactive({
  name: "",
  description: "",
  icon: "material-symbols:person",
});

const loadPermissions = () => {
  console.log("Loading permissions for tenant:", selectedTenantId.value);
  // Initialize matrix
  resources.value.forEach((resource) => {
    roles.value.forEach((role) => {
      const key = `${resource.name}-${role.id}`;
      if (!permissionMatrix[key]) {
        permissionMatrix[key] = role.name === "Admin" ? "full" : "none";
      }
    });
  });
};

const createRole = () => {
  roles.value.push({
    id: Date.now().toString(),
    name: newRole.name,
    description: newRole.description,
    icon: newRole.icon,
    permissions: [],
    user_count: 0,
    created_at: new Date().toISOString(),
    system: false,
  });
  showCreateRole.value = false;
  newRole.name = "";
  newRole.description = "";
  newRole.icon = "material-symbols:person";
};

const editRole = (role: any) => {
  console.log("Edit role:", role);
};

const deleteRole = (id: string) => {
  if (
    confirm(
      "Delete this role? Users with this role will lose their permissions.",
    )
  ) {
    roles.value = roles.value.filter((r) => r.id !== id);
  }
};

const updatePermission = (resource: string, roleId: string, event: any) => {
  console.log("Updated permission:", resource, roleId, event.target.value);
};

const savePermissions = () => {
  alert("Permissions saved successfully!");
  console.log("Saving permissions:", permissionMatrix);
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
  loadPermissions();
});
</script>
