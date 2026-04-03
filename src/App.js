import React from 'react';
import { useForm } from 'react-hook-form';
import { useTheme } from './ThemeContext';

// ==================== LOGIN ====================
function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { theme, toggleTheme } = useTheme();
  const currentStyles = getStyles(theme);

  const onSubmit = (data) => {
    console.log("Login:", data);
    window.location.href = '/homepage';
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
          <p style={currentStyles.linkText}>
            Don't have an account? <a href="/register" style={currentStyles.link}>Sign up</a>
          </p>
        </form>
      </div>
    </div>
  );
}

// ==================== REGISTER ====================
function RegisterPage() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch("password");
  const { theme, toggleTheme } = useTheme();
  const currentStyles = getStyles(theme);

  const onSubmit = (data) => {
    console.log("Register:", data);
    window.location.href = '/setup';
  };

  return (
    <div style={currentStyles.page}>
      <div style={currentStyles.card}>
        <button onClick={toggleTheme} style={currentStyles.themeButton}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>

        <div style={currentStyles.logo}>📝</div>
        <h2 style={currentStyles.title}>Create Account</h2>
        <p style={currentStyles.subtitle}>Sign up to get started</p>
        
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
              placeholder="Create a password"
              {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 characters" } })}
              style={currentStyles.input}
            />
            {errors.password && <p style={currentStyles.error}>{errors.password.message}</p>}
          </div>

          <div style={currentStyles.inputGroup}>
            <label style={currentStyles.label}>Confirm Password</label>
            <input 
              type="password" 
              placeholder="Confirm your password"
              {...register("confirmPassword", { 
                required: "Confirm password required",
                validate: (value) => value === password || "Passwords don't match"
              })}
              style={currentStyles.input}
            />
            {errors.confirmPassword && <p style={currentStyles.error}>{errors.confirmPassword.message}</p>}
          </div>

          <button type="submit" style={currentStyles.button}>Create Account</button>
          <p style={currentStyles.linkText}>
            Already have an account? <a href="/login" style={currentStyles.link}>Login</a>
          </p>
        </form>
      </div>
    </div>
  );
}

// ==================== SETUP ====================
function SetupPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const { theme, toggleTheme } = useTheme();
  const currentStyles = getStyles(theme);

  const onSubmit = (data) => {
    console.log("Setup:", data);
    window.location.href = '/homepage';
  };

  return (
    <div style={currentStyles.page}>
      <div style={currentStyles.card}>
        <button onClick={toggleTheme} style={currentStyles.themeButton}>
          Switch to {theme === 'light' ? 'Dark' : 'Light'} Mode
        </button>

        <div style={currentStyles.logo}>👤</div>
        <h2 style={currentStyles.title}>Complete Profile</h2>
        <p style={currentStyles.subtitle}>Tell us a bit about yourself</p>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={currentStyles.inputGroup}>
            <label style={currentStyles.label}>Profile Photo</label>
            <div style={currentStyles.fileInput}>
              <input 
                type="file"
                {...register("photo", { required: "Photo is required" })}
                style={currentStyles.fileInputInner}
              />
            </div>
            {errors.photo && <p style={currentStyles.error}>{errors.photo.message}</p>}
          </div>

          <div style={currentStyles.inputGroup}>
            <label style={currentStyles.label}>First Name</label>
            <input 
              type="text" 
              placeholder="Enter your first name"
              {...register("firstName", { required: "First name is required" })}
              style={currentStyles.input}
            />
            {errors.firstName && <p style={currentStyles.error}>{errors.firstName.message}</p>}
          </div>

          <div style={currentStyles.inputGroup}>
            <label style={currentStyles.label}>Last Name</label>
            <input 
              type="text" 
              placeholder="Enter your last name"
              {...register("lastName", { required: "Last name is required" })}
              style={currentStyles.input}
            />
            {errors.lastName && <p style={currentStyles.error}>{errors.lastName.message}</p>}
          </div>

          <button type="submit" style={currentStyles.button}>Complete Setup</button>
        </form>
      </div>
    </div>
  );
}

// ==================== HOMEPAGE ====================
function Homepage() {
  const { theme, toggleTheme } = useTheme();
  const currentStyles = getStyles(theme);

  return (
    <div style={currentStyles.homepageContainer}>
      {/* Navigation Bar */}
      <nav style={currentStyles.navbar}>
        <div style={currentStyles.navBrand}>MyApp</div>
        <div style={currentStyles.navLinks}>
          <a href="/homepage" style={currentStyles.navLink}>Home</a>
          <a href="/profile" style={currentStyles.navLink}>Profile</a>
          <a href="/settings" style={currentStyles.navLink}>Settings</a>
          <button onClick={toggleTheme} style={currentStyles.navThemeBtn}>
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
          <a href="/login" style={currentStyles.logoutBtn}>Logout</a>
        </div>
      </nav>

      {/* Main Content */}
      <div style={currentStyles.homepageMain}>
        <div style={currentStyles.welcomeCard}>
          <div style={currentStyles.welcomeIcon}>🎉</div>
          <h1 style={currentStyles.welcomeTitle}>Welcome to Homepage!</h1>
          <p style={currentStyles.welcomeText}>You have successfully logged in to your account.</p>
          
          <div style={currentStyles.statsContainer}>
            <div style={currentStyles.statBox}>
              <div style={currentStyles.statNumber}>10</div>
              <div style={currentStyles.statLabel}>Projects</div>
            </div>
            <div style={currentStyles.statBox}>
              <div style={currentStyles.statNumber}>5</div>
              <div style={currentStyles.statLabel}>Tasks</div>
            </div>
            <div style={currentStyles.statBox}>
              <div style={currentStyles.statNumber}>3</div>
              <div style={currentStyles.statLabel}>Messages</div>
            </div>
          </div>

          <a href="/login" style={currentStyles.homepageLogout}>Logout</a>
        </div>
      </div>
    </div>
  );
}

// ==================== APP ====================
export default function App() {
  const path = window.location.pathname;

  if (path === '/login' || path === '/') return <LoginPage />;
  if (path === '/register') return <RegisterPage />;
  if (path === '/setup') return <SetupPage />;
  if (path === '/homepage') return <Homepage />;
  
  return <LoginPage />;
}

// ==================== THEME STYLES ====================
function getStyles(theme) {
  const isDark = theme === 'dark';

  return {
    // Page Layout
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

    // Card Styles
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

    // Form Elements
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

    fileInput: {
      border: isDark ? '2px dashed #6b7280' : '2px dashed #ccc',
      borderRadius: '10px',
      padding: '20px',
      textAlign: 'center',
      cursor: 'pointer',
      color: isDark ? '#f9fafb' : '#111827'
    },

    fileInputInner: {
      width: '100%',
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
    },

    // Homepage Styles
    homepageContainer: {
      minHeight: '100vh',
      backgroundColor: isDark ? '#111827' : '#f5f5f5'
    },

    navbar: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '20px 40px',
      backgroundColor: isDark ? '#1f2937' : 'white',
      boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
    },

    navBrand: {
      fontSize: '24px',
      fontWeight: 'bold',
      color: isDark ? '#60a5fa' : '#667eea'
    },

    navLinks: {
      display: 'flex',
      gap: '25px',
      alignItems: 'center'
    },

    navLink: {
      color: isDark ? '#f3f4f6' : '#555',
      textDecoration: 'none',
      fontSize: '15px'
    },

    navThemeBtn: {
      backgroundColor: isDark ? '#10b981' : '#111827',
      color: 'white',
      padding: '10px 16px',
      borderRadius: '8px',
      border: 'none',
      cursor: 'pointer',
      fontSize: '14px',
      fontWeight: 'bold'
    },

    logoutBtn: {
      backgroundColor: '#ff4444',
      color: 'white',
      padding: '10px 20px',
      borderRadius: '8px',
      textDecoration: 'none',
      fontSize: '14px',
      fontWeight: 'bold'
    },

    homepageMain: {
      padding: '60px 20px',
      display: 'flex',
      justifyContent: 'center'
    },

    welcomeCard: {
      backgroundColor: isDark ? '#1f2937' : 'white',
      padding: '60px',
      borderRadius: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.15)',
      textAlign: 'center',
      maxWidth: '600px',
      width: '100%'
    },

    welcomeIcon: {
      fontSize: '80px',
      marginBottom: '20px'
    },

    welcomeTitle: {
      color: isDark ? '#f9fafb' : '#333',
      fontSize: '32px',
      marginBottom: '15px',
      fontWeight: 'bold'
    },

    welcomeText: {
      color: isDark ? '#d1d5db' : '#888',
      fontSize: '18px',
      marginBottom: '40px'
    },

    statsContainer: {
      display: 'flex',
      justifyContent: 'center',
      gap: '30px',
      marginBottom: '40px'
    },

    statBox: {
      backgroundColor: isDark ? '#374151' : '#f8f9fa',
      padding: '25px 35px',
      borderRadius: '15px',
      minWidth: '120px'
    },

    statNumber: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: isDark ? '#60a5fa' : '#667eea',
      marginBottom: '5px'
    },

    statLabel: {
      color: isDark ? '#d1d5db' : '#888',
      fontSize: '14px'
    },

    homepageLogout: {
      display: 'inline-block',
      padding: '14px 40px',
      backgroundColor: '#ff4444',
      color: 'white',
      textDecoration: 'none',
      borderRadius: '10px',
      fontWeight: 'bold',
      fontSize: '16px'
    }
  };
}