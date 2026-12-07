import { useState } from 'react';
import { AuthContext } from './AuthContext.js';
import { MOCK_USERS } from '../constants/mockUsers.js';

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const isAuthenticated = user !== null;

  function login({ username, password }) {
    const matchedUser = MOCK_USERS.find(
      (candidate) => candidate.username === username && candidate.password === password
    );

    if (!matchedUser) {
      return false;
    }

    setUser({ id: matchedUser.id, name: matchedUser.name });
    return true;
  }

  function logout() {
    setUser(null);
  }

  const value = {
    user,
    isAuthenticated,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
