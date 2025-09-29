// src/Navbar.js
import React from 'react';
import { useAuth } from './AuthContext';

const Navbar = () => {
  const { user, login, logout } = useAuth();

  return (
    <nav style={styles.navbar}>
      <h2>MyApp</h2>
      {user?.isLoggedIn ? (
        <button onClick={logout} style={styles.button}>Logout</button>
      ) : (
        <button onClick={login} style={styles.button}>Login</button>
      )}
    </nav>
  );
};

const styles = {
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 20px',
    backgroundColor: '#eee',
  },
  button: {
    padding: '6px 12px',
    fontSize: '16px',
  }
};

export default Navbar;