export const useAuth = () => {
  const user = useState('user', () => null);
  const token = useState('token', () => null);

  const login = async (email: string, password: string) => {
    // TODO: Implement actual Directus login
    console.log('Login attempt', email);
  };

  const logout = async () => {
    user.value = null;
    token.value = null;
    // TODO: Implement Directus logout
  };

  return {
    user,
    token,
    login,
    logout
  };
};
