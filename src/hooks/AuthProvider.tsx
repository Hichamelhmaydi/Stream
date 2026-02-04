import type { ReactNode } from 'react';
import type { User } from '../types';
import { AuthContext } from './AuthContext';
import { useLocalStorage } from './useLocalStorage';

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [users, setUsers] = useLocalStorage<User[]>('streaming_users', []);
  const [currentUser, setCurrentUser] = useLocalStorage<User | null>('current_user', null);

  const isAuthenticated = !!currentUser;

  const login = async (email: string, password: string): Promise<boolean> => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      return true;
    }
    return false;
  };

  const register = async (username: string, email: string, password: string): Promise<boolean> => {
    if (users.some(u => u.email === email)) return false;

    const newUser: User = {
      id: Date.now().toString(),
      username,
      email,
      password,
      createdAt: new Date()
    };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    return true;
  };

  const logout = () => setCurrentUser(null);

  return (
    <AuthContext.Provider
      value={{
        user: currentUser,
        login,
        register,
        logout,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
