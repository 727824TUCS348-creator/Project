// src/App.js
import React from 'react';
import { AuthProvider } from './AuthContext';
import Navbar from './Navbar';
import Dashboard from './Dashboard';

function App() {
  return (
    <AuthProvider>
      <Navbar />
      <Dashboard />
    </AuthProvider>
  );
}
//THIS CODE IS DERIVED
export default App;
