import { readMe } from '@directus/sdk';
import type { DirectusUser } from '@ai-generator/directus-client';

interface AuthState {
  user: DirectusUser | null;
  token: string | null;
  currentTenant: string | null;
}

/**
 * useAuth Composable
 * Manages authentication state and user session
 */
export const useAuth = () => {
  const directus = useDirectus();
  const config = useRuntimeConfig();

  // Auth state
  const authState = useState<AuthState>('auth', () => ({
    user: null,
    token: config.public.directusAdminToken || null,
    currentTenant: null,
  }));

  // Computed
  const isAuthenticated = computed(() => !!authState.value.user);
  const currentUser = computed(() => authState.value.user);
  const currentTenant = computed(() => authState.value.currentTenant);

  /**
   * Fetch current user data
   */
  const fetchUser = async () => {
    try {
      if (!authState.value.token) {
        throw new Error('No authentication token');
      }

      const user = await directus.request(
        readMe({
          fields: ['*', 'role.*'],
        }),
      );

      authState.value.user = user as DirectusUser;
      authState.value.currentTenant = user.current_tenant || null;

      return user;
    } catch (error) {
      console.error('Failed to fetch user:', error);
      authState.value.user = null;
      return null;
    }
  };

  /**
   * Set current tenant
   */
  const setCurrentTenant = async (tenantId: string | null) => {
    authState.value.currentTenant = tenantId || null;
    // TODO: Update user's current_tenant in Directus
  };

  /**
   * Logout
   */
  const logout = async () => {
    authState.value.user = null;
    authState.value.token = null;
    authState.value.currentTenant = null;
    // Redirect to login or home
    await navigateTo('/');
  };

  return {
    // State
    user: currentUser,
    currentTenant,
    isAuthenticated,

    // Methods
    fetchUser,
    setCurrentTenant,
    logout,
  };
};
