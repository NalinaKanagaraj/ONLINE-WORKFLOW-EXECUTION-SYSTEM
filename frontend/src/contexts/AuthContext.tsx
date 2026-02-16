import { createContext, useContext, useState, ReactNode } from 'react';

export type UserRole = 'admin' | 'teacher' | 'student';

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  avatar?: string;
}

interface RegisteredUser {
  id: string;
  email: string;
  name: string;
  password: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  register: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

function getRegisteredUsers(): RegisteredUser[] {
  const saved = localStorage.getItem('workflow_registered_users');
  return saved ? JSON.parse(saved) : [];
}

function saveRegisteredUsers(users: RegisteredUser[]) {
  localStorage.setItem('workflow_registered_users', JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('workflow_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    const registeredUsers = getRegisteredUsers();
    const found = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password && u.role === role
    );

    if (!found) {
      throw new Error('Invalid email or password');
    }

    const loggedInUser: User = {
      id: found.id,
      email: found.email,
      name: found.name,
      role: found.role,
    };
    setUser(loggedInUser);
    localStorage.setItem('workflow_user', JSON.stringify(loggedInUser));
    return true;
  };

  const register = async (name: string, email: string, password: string, role: UserRole): Promise<boolean> => {
    const registeredUsers = getRegisteredUsers();
    const exists = registeredUsers.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.role === role
    );

    if (exists) {
      throw new Error('An account with this email already exists');
    }

    const newUser: RegisteredUser = {
      id: crypto.randomUUID(),
      email,
      name,
      password,
      role,
    };
    registeredUsers.push(newUser);
    saveRegisteredUsers(registeredUsers);

    // Don't auto-login — user must sign in after registering
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('workflow_user');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
