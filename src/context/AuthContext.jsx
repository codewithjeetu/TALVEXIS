import React, { createContext, useContext, useState } from 'react';
import { INITIAL_USERS } from '../data/mockData';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState(null);

  const login = ({ email, password, role }) => {
    const matched = users.find(
      (u) =>
        u.email.toLowerCase() === email.trim().toLowerCase() &&
        u.password === password &&
        (!role || u.role === role)
    );

    if (!matched) {
      return { ok: false, error: 'Invalid email, password, or selected role.' };
    }
    if (matched.status === 'suspended') {
      return { ok: false, error: 'This account is currently suspended. Contact an administrator.' };
    }
    setCurrentUser(matched);
    return { ok: true, user: matched };
  };

  const quickLoginByRole = (role) => {
    const demoUser = users.find((u) => u.role === role && u.status !== 'suspended');
    if (demoUser) {
      setCurrentUser(demoUser);
      return { ok: true, user: demoUser };
    }
    return { ok: false, error: 'No active demo user found for this role.' };
  };

  const register = ({ name, email, password, role, organization, department }) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      return { ok: false, error: 'An account with this email already exists.' };
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
      organization: organization.trim(),
      department: department?.trim() || 'General',
      semester: role === 'student' ? '6th Semester' : undefined,
      status: 'active',
      verified: role !== 'industry', // Industries start pending verification
      bio: `Registered ${role} member at ${organization.trim()}.`,
      skills:
        role === 'student'
          ? [
              { name: 'React.js', level: 60, category: 'technical', verified: false },
              { name: 'Python', level: 65, category: 'technical', verified: false },
              { name: 'SQL & Data Modeling', level: 50, category: 'technical', verified: false },
              { name: 'Communication & Collaboration', level: 70, category: 'soft', verified: false },
            ]
          : [],
      portfolio: [],
      certifications: [],
      achievements: [],
    };

    setUsers((prev) => [newUser, ...prev]);
    setCurrentUser(newUser);
    return { ok: true, user: newUser };
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateCurrentUserProfile = (updates) => {
    if (!currentUser) return;
    const updated = { ...currentUser, ...updates };
    setCurrentUser(updated);
    setUsers((prev) => prev.map((u) => (u.id === updated.id ? updated : u)));
  };

  const adminUpdateUser = (userId, updates) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, ...updates } : u)));
    if (currentUser?.id === userId) {
      setCurrentUser((prev) => ({ ...prev, ...updates }));
    }
  };

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        login,
        quickLoginByRole,
        register,
        logout,
        updateCurrentUserProfile,
        adminUpdateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
