// LoginPage.js
import React from 'react';
import { useForm } from 'react-hook-form';
import { useTheme } from './ThemeContext';
import { auth, googleProvider, facebookProvider } from './firebase';
import { signInWithPopup } from 'firebase/auth';

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { theme, toggleTheme } = useTheme();
  const currentStyles = getStyles(theme);

  const onSubmit = (data) => {
    console.log("Login form data:", data);
    window.location.href = '/homepage';
  };

  const handleGoogleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
      window.location.href = '/homepage';
    } catch (err) {
      alert("Google login failed: " + err.message);
    }
  };

  const handleFacebookLogin = async () => {
    try {
      await signInWithPopup(auth, facebookProvider);
      window.location.href = '/homepage';
    } catch (err) {
      alert("Facebook login failed: " + err.message);
    }
  };

  return (
    <div style={currentStyles.page}>
      <div style={currentStyles.card}>
        <button onClick={toggleTheme} style={currentStyles.themeButton}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>

        <div style={currentStyles.logo}>🔐</div>
        <h2 style={currentStyles.title}>Welcome Back</h2>
        <p style={currentStyles.subtitle}>Login to your account</p>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={currentStyles.inputGroup}>
            <label style={currentStyles.label}>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email"
              {...register("email", { required: "Email is required" })}
              style={currentStyles.input}
            />
            {errors.email && <p style={currentStyles.error}>{errors.email.message}</p>}
          </div>

          <div style={currentStyles.inputGroup}>
            <label style={currentStyles.label}>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password"
              {...register("password", { required: "Password is required" })}
              style={currentStyles.input}
            />
            {errors.password && <p style={currentStyles.error}>{errors.password.message}</p>}
          </div>

          <button type="submit" style={currentStyles.button}>Login</button>
        </form>

        {/* Google & Facebook login buttons */}
        <button onClick={handleGoogleLogin} style={currentStyles.button}>
          Sign in with Google
        </button>
        <button onClick={handleFacebookLogin} style={currentStyles.button}>
          Sign in with Facebook
        </button>

        <p style={currentStyles.linkText}>
          Don't have an account? <a href="/register" style={currentStyles.link}>Sign up</a>
        </p>
      </div>
    </div>
  );
}

function getStyles(theme) {
  const isDark = theme === 'dark';

  return {
    page: {
      minHeight: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: isDark ? '#111827' : '#667eea',
      backgroundImage: isDark
        ? 'linear-gradient(135deg, #111827 0%, #1f2937 100%)'
        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    },
    card: {
      backgroundColor: isDark ? '#1f2937' : 'white',
      padding: '45px',
      borderRadius: '20px',
      boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
      width: '100%',
      maxWidth: '420px'
    },
    logo: {
      fontSize: '50px',
      textAlign: 'center',
      marginBottom: '15px'
    },
    title: {
      textAlign: 'center',
      marginBottom: '5px',
      color: isDark ? '#f9fafb' : '#333',
      fontSize: '28px',
      fontWeight: 'bold'
    },
    subtitle: {
      textAlign: 'center',
      marginBottom: '30px',
      color: isDark ? '#d1d5db' : '#888',
      fontSize: '14px'
    },
    inputGroup: {
      marginBottom: '20px'
    },
    label: {
      display: 'block',
      marginBottom: '8px',
      fontWeight: '600',
      color: isDark ? '#f3f4f6' : '#555',
      fontSize: '14px'
    },
    input: {
      width: '100%',
      padding: '14px 16px',
      border: isDark ? '2px solid #4b5563' : '2px solid #e8e8e8',
      borderRadius: '10px',
      fontSize: '14px',
      outline: 'none',
      boxSizing: 'border-box',
      transition: 'border-color 0.3s',
      backgroundColor: isDark ? '#374151' : 'white',
      color: isDark ? '#f9fafb' : '#111827'
    },
    button: {
      width: '100%',
      padding: '16px',
      backgroundColor: isDark ? '#2563eb' : '#667eea',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      fontSize: '16px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginTop: '10px',
      transition: 'background-color 0.3s'
    },
    themeButton: {
      width: '100%',
      padding: '12px',
      backgroundColor: isDark ? '#10b981' : '#111827',
      color: 'white',
      border: 'none',
      borderRadius: '10px',
      fontSize: '14px',
      fontWeight: 'bold',
      cursor: 'pointer',
      marginBottom: '20px'
    },
    error: {
      color: '#ff4444',
      fontSize: '12px',
      marginTop: '5px'
    },
    linkText: {
      textAlign: 'center',
      marginTop: '25px',
      color: isDark ? '#d1d5db' : '#888',
      fontSize: '14px'
    },
    link: {
      color: isDark ? '#60a5fa' : '#667eea',
      fontWeight: 'bold',
      textDecoration: 'none'
    }
  };
}