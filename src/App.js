import React from 'react';
import { useForm } from 'react-hook-form';

// ==================== LOGIN ====================
function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Login:", data);
    window.location.href = '/homepage';
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>🔐</div>
        <h2 style={styles.title}>Welcome Back</h2>
        <p style={styles.subtitle}>Login to your account</p>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email"
              {...register("email", { required: "Email is required" })}
              style={styles.input}
            />
            {errors.email && <p style={styles.error}>{errors.email.message}</p>}
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password"
              {...register("password", { required: "Password is required" })}
              style={styles.input}
            />
            {errors.password && <p style={styles.error}>{errors.password.message}</p>}
          </div>

          <button type="submit" style={styles.button}>Login</button>
          <p style={styles.linkText}>Don't have an account? <a href="/register" style={styles.link}>Sign up</a></p>
        </form>
      </div>
    </div>
  );
}

// ==================== REGISTER ====================
function RegisterPage() {
  const { register, handleSubmit, watch, formState: { errors } } = useForm();
  const password = watch("password");

  const onSubmit = (data) => {
    console.log("Register:", data);
    window.location.href = '/setup';
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>📝</div>
        <h2 style={styles.title}>Create Account</h2>
        <p style={styles.subtitle}>Sign up to get started</p>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email</label>
            <input 
              type="email" 
              placeholder="Enter your email"
              {...register("email", { required: "Email is required" })}
              style={styles.input}
            />
            {errors.email && <p style={styles.error}>{errors.email.message}</p>}
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              placeholder="Create a password"
              {...register("password", { required: "Password is required", minLength: { value: 6, message: "Min 6 characters" } })}
              style={styles.input}
            />
            {errors.password && <p style={styles.error}>{errors.password.message}</p>}
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Confirm Password</label>
            <input 
              type="password" 
              placeholder="Confirm your password"
              {...register("confirmPassword", { 
                required: "Confirm password required",
                validate: (value) => value === password || "Passwords don't match"
              })}
              style={styles.input}
            />
            {errors.confirmPassword && <p style={styles.error}>{errors.confirmPassword.message}</p>}
          </div>

          <button type="submit" style={styles.button}>Create Account</button>
          <p style={styles.linkText}>Already have an account? <a href="/login" style={styles.link}>Login</a></p>
        </form>
      </div>
    </div>
  );
}

// ==================== SETUP ====================
function SetupPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    console.log("Setup:", data);
    window.location.href = '/homepage';
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <div style={styles.logo}>👤</div>
        <h2 style={styles.title}>Complete Profile</h2>
        <p style={styles.subtitle}>Tell us a bit about yourself</p>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Profile Photo</label>
            <div style={styles.fileInput}>
              <input 
                type="file"
                {...register("photo", { required: "Photo is required" })}
                style={styles.fileInputInner}
              />
            </div>
            {errors.photo && <p style={styles.error}>{errors.photo.message}</p>}
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>First Name</label>
            <input 
              type="text" 
              placeholder="Enter your first name"
              {...register("firstName", { required: "First name is required" })}
              style={styles.input}
            />
            {errors.firstName && <p style={styles.error}>{errors.firstName.message}</p>}
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Last Name</label>
            <input 
              type="text" 
              placeholder="Enter your last name"
              {...register("lastName", { required: "Last name is required" })}
              style={styles.input}
            />
            {errors.lastName && <p style={styles.error}>{errors.lastName.message}</p>}
          </div>

          <button type="submit" style={styles.button}>Complete Setup</button>
        </form>
      </div>
    </div>
  );
}

// ==================== HOMEPAGE ====================
function Homepage() {
  return (
    <div style={styles.homepageContainer}>
      {/* Navigation Bar */}
      <nav style={styles.navbar}>
        <div style={styles.navBrand}>MyApp</div>
        <div style={styles.navLinks}>
          <a href="/homepage" style={styles.navLink}>Home</a>
          <a href="/profile" style={styles.navLink}>Profile</a>
          <a href="/settings" style={styles.navLink}>Settings</a>
          <a href="/login" style={styles.logoutBtn}>Logout</a>
        </div>
      </nav>

      {/* Main Content */}
      <div style={styles.homepageMain}>
        <div style={styles.welcomeCard}>
          <div style={styles.welcomeIcon}>🎉</div>
          <h1 style={styles.welcomeTitle}>Welcome to Homepage!</h1>
          <p style={styles.welcomeText}>You have successfully logged in to your account.</p>
          
          <div style={styles.statsContainer}>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>10</div>
              <div style={styles.statLabel}>Projects</div>
            </div>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>5</div>
              <div style={styles.statLabel}>Tasks</div>
            </div>
            <div style={styles.statBox}>
              <div style={styles.statNumber}>3</div>
              <div style={styles.statLabel}>Messages</div>
            </div>
          </div>

          <a href="/login" style={styles.homepageLogout}>Logout</a>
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

const styles = {
  // Page Layout
  page: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#667eea',
    backgroundImage: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px'
  },
  
  // Card Styles
  card: {
    backgroundColor: 'white',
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
    color: '#333',
    fontSize: '28px',
    fontWeight: 'bold'
  },
  
  subtitle: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#888',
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
    color: '#555',
    fontSize: '14px'
  },
  
  input: {
    width: '100%',
    padding: '14px 16px',
    border: '2px solid #e8e8e8',
    borderRadius: '10px',
    fontSize: '14px',
    outline: 'none',
    boxSizing: 'border-box',
    transition: 'border-color 0.3s'
  },
  
  fileInput: {
    border: '2px dashed #ccc',
    borderRadius: '10px',
    padding: '20px',
    textAlign: 'center',
    cursor: 'pointer'
  },
  
  fileInputInner: {
    width: '100%'
  },
  
  button: {
    width: '100%',
    padding: '16px',
    backgroundColor: '#667eea',
    color: 'white',
    border: 'none',
    borderRadius: '10px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
    transition: 'background-color 0.3s'
  },
  
  error: {
    color: '#ff4444',
    fontSize: '12px',
    marginTop: '5px'
  },
  
  linkText: {
    textAlign: 'center',
    marginTop: '25px',
    color: '#888',
    fontSize: '14px'
  },
  
  link: {
    color: '#667eea',
    fontWeight: 'bold',
    textDecoration: 'none'
  },
  
  // Homepage Styles
  homepageContainer: {
    minHeight: '100vh',
    backgroundColor: '#f5f5f5'
  },
  
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '20px 40px',
    backgroundColor: 'white',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
  },
  
  navBrand: {
    fontSize: '24px',
    fontWeight: 'bold',
    color: '#667eea'
  },
  
  navLinks: {
    display: 'flex',
    gap: '25px',
    alignItems: 'center'
  },
  
  navLink: {
    color: '#555',
    textDecoration: 'none',
    fontSize: '15px'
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
    backgroundColor: 'white',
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
    color: '#333',
    fontSize: '32px',
    marginBottom: '15px',
    fontWeight: 'bold'
  },
  
  welcomeText: {
    color: '#888',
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
    backgroundColor: '#f8f9fa',
    padding: '25px 35px',
    borderRadius: '15px',
    minWidth: '120px'
  },
  
  statNumber: {
    fontSize: '36px',
    fontWeight: 'bold',
    color: '#667eea',
    marginBottom: '5px'
  },
  
  statLabel: {
    color: '#888',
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