import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);

const USERS_KEY = 'signature_homes_users';
const SESSION_KEY = 'signature_homes_session';
const RESET_TOKENS_KEY = 'signature_homes_reset_tokens';

function readUsers() {
  try {
    const stored = localStorage.getItem(USERS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function readSession() {
  try {
    const stored = localStorage.getItem(SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function readResetTokens() {
  try {
    const stored = localStorage.getItem(RESET_TOKENS_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch {
    return [];
  }
}

function writeResetTokens(tokens) {
  localStorage.setItem(RESET_TOKENS_KEY, JSON.stringify(tokens));
}

function generateToken() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const session = readSession();
    if (session) {
      const users = readUsers();
      const match = users.find((entry) => entry.id === session.userId);
      if (match) {
        setUser({ id: match.id, name: match.name, email: match.email });
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    const users = readUsers();
    const normalizedEmail = email.toLowerCase().trim();
    const user = users.find((entry) => entry.email.toLowerCase() === normalizedEmail);

    if (!user) {
      const error = new Error("Don't have an account? Please sign up.");
      error.code = 'ACCOUNT_NOT_FOUND';
      throw error;
    }

    if (user.password !== password) {
      throw new Error('Incorrect password. Please try again.');
    }

    const sessionUser = { id: user.id, name: user.name, email: user.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: user.id }));
    setUser(sessionUser);
    return sessionUser;
  };

  const signup = async (name, email, password) => {
    const users = readUsers();
    if (users.some((entry) => entry.email.toLowerCase() === email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }

    const newUser = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.toLowerCase().trim(),
      password,
    };

    writeUsers([...users, newUser]);
    localStorage.setItem(SESSION_KEY, JSON.stringify({ userId: newUser.id }));
    const sessionUser = { id: newUser.id, name: newUser.name, email: newUser.email };
    setUser(sessionUser);
    return sessionUser;
  };

  const requestPasswordReset = async (email) => {
    const users = readUsers();
    const match = users.find((entry) => entry.email.toLowerCase() === email.toLowerCase().trim());

    if (!match) {
      throw new Error('No account found with this email address.');
    }

    const token = generateToken();
    const expiresAt = Date.now() + 60 * 60 * 1000;
    const tokens = readResetTokens().filter((entry) => entry.email !== match.email);

    writeResetTokens([
      ...tokens,
      { email: match.email, token, expiresAt },
    ]);

    return token;
  };

  const resetPassword = async (token, password) => {
    const tokens = readResetTokens();
    const resetEntry = tokens.find((entry) => entry.token === token);

    if (!resetEntry) {
      throw new Error('Invalid or expired reset link.');
    }

    if (Date.now() > resetEntry.expiresAt) {
      writeResetTokens(tokens.filter((entry) => entry.token !== token));
      throw new Error('This reset link has expired. Please request a new one.');
    }

    const users = readUsers();
    const userIndex = users.findIndex((entry) => entry.email === resetEntry.email);

    if (userIndex === -1) {
      throw new Error('Account not found.');
    }

    users[userIndex] = { ...users[userIndex], password };
    writeUsers(users);
    writeResetTokens(tokens.filter((entry) => entry.token !== token));
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  const value = useMemo(
    () => ({
      user,
      loading,
      login,
      signup,
      logout,
      requestPasswordReset,
      resetPassword,
      isAuthenticated: Boolean(user),
    }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
