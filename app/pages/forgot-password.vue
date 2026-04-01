<template>
  <NuxtLayout name="auth">
    <div class="auth-page">
      <div class="auth-container compact">
        <!-- Left Side - Branding -->
        <div class="auth-branding">
          <div class="brand-content">
            <div class="brand-logo">
              <div class="logo-icon"><i class="fas fa-bolt"></i></div>
              <span>ShopVibe</span>
            </div>
            <h1>Reset Password</h1>
            <p>Don't worry! It happens. Enter your email and we'll send you a link to reset your password.</p>
            <div class="brand-illustration">
              <i class="fas fa-key"></i>
            </div>
          </div>
        </div>

        <!-- Right Side - Form -->
      <div class="auth-form-wrapper">
        <div class="auth-form-container">
          <div class="auth-header">
            <div class="header-icon">
              <i class="fas fa-lock"></i>
            </div>
            <h2>Forgot Password?</h2>
            <p>Enter your email address and we'll send you a link to reset your password</p>
          </div>

          <!-- Success Message -->
          <div v-if="success" class="auth-success">
            <i class="fas fa-check-circle"></i>
            {{ success }}
          </div>

          <!-- Error Message -->
          <div v-if="error" class="auth-error">
            <i class="fas fa-exclamation-circle"></i>
            {{ error }}
          </div>

          <form @submit.prevent="handleSubmit" class="auth-form">
            <div class="form-group">
              <label for="email">
                <i class="fas fa-envelope"></i>
                Email Address
              </label>
              <input
                id="email"
                v-model="form.email"
                type="email"
                placeholder="Enter your registered email"
                required
              />
            </div>

            <button type="submit" class="auth-submit" :disabled="loading">
              <span v-if="!loading">
                <i class="fas fa-paper-plane"></i>
                Send Reset Link
              </span>
              <span v-else class="loading">
                <i class="fas fa-spinner fa-spin"></i>
                Sending...
              </span>
            </button>
          </form>

          <p class="auth-footer">
            Remember your password? 
            <NuxtLink to="/login">Back to Sign In</NuxtLink>
          </p>
        </div>
      </div>
    </div>
  </div>
  </NuxtLayout>
</template>

<script setup lang="ts">
definePageMeta({
  layout: false,
})

const { forgotPassword } = useAuth()

const form = ref({
  email: '',
})
const loading = ref(false)
const error = ref('')
const success = ref('')

const handleSubmit = async () => {
  loading.value = true
  error.value = ''
  success.value = ''

  try {
    const response = await forgotPassword(form.value.email)
    success.value = response.message || 'Password reset link sent to your email'
    form.value.email = ''
  } catch (err: any) {
    error.value = err.message || 'Failed to send reset link. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.auth-page {
  min-height: 100vh;
  background: var(--bg-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.auth-container {
  display: flex;
  width: 100%;
  max-width: 900px;
  background: var(--bg-card);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  border: 1px solid var(--border-color);
}

.auth-container.compact {
  max-width: 800px;
}

/* Branding Side */
.auth-branding {
  flex: 1;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  padding: 3rem;
  display: none;
  flex-direction: column;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.auth-branding::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 60%);
  animation: pulse 15s infinite;
}

@keyframes pulse {
  0%, 100% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.1); opacity: 0.3; }
}

@media (min-width: 768px) {
  .auth-branding {
    display: flex;
  }
}

.brand-content {
  position: relative;
  z-index: 1;
  color: white;
}

.brand-logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.brand-logo .logo-icon {
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
}

.brand-logo span {
  font-size: 1.5rem;
  font-weight: 700;
}

.brand-content h1 {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.brand-content p {
  font-size: 1rem;
  opacity: 0.9;
  line-height: 1.6;
  margin-bottom: 2rem;
}

.brand-illustration {
  font-size: 5rem;
  opacity: 0.3;
  text-align: center;
  margin-top: 2rem;
}

/* Form Side */
.auth-form-wrapper {
  flex: 1;
  padding: 3rem;
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-form-container {
  width: 100%;
  max-width: 380px;
}

.auth-header {
  text-align: center;
  margin-bottom: 2rem;
}

.header-icon {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 1.5rem;
  font-size: 1.75rem;
  color: white;
}

.auth-header h2 {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: 0.5rem;
}

.auth-header p {
  color: var(--text-tertiary);
  font-size: 0.9rem;
  line-height: 1.5;
}

.auth-success {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.3);
  border-radius: 12px;
  color: #22c55e;
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
}

.auth-error {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  border-radius: 12px;
  color: #ef4444;
  font-size: 0.875rem;
  margin-bottom: 1.5rem;
}

.auth-form {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-group label {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  font-weight: 500;
  color: var(--text-secondary);
}

.form-group label i {
  color: var(--text-tertiary);
  font-size: 0.8rem;
}

.form-group input {
  width: 100%;
  padding: 0.875rem 1rem;
  background: var(--bg-secondary);
  border: 1px solid var(--border-color);
  border-radius: 12px;
  font-size: 0.9rem;
  color: var(--text-primary);
  transition: all 0.2s;
}

.form-group input:focus {
  outline: none;
  border-color: var(--primary);
  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
}

.form-group input::placeholder {
  color: var(--text-tertiary);
}

.auth-submit {
  width: 100%;
  padding: 1rem;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  border: none;
  border-radius: 12px;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.auth-submit:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 10px 20px rgba(99, 102, 241, 0.3);
}

.auth-submit:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.auth-footer {
  text-align: center;
  margin-top: 2rem;
  font-size: 0.9rem;
  color: var(--text-tertiary);
}

.auth-footer a {
  color: var(--primary);
  font-weight: 600;
  transition: color 0.2s;
}

.auth-footer a:hover {
  color: var(--primary-dark);
}
</style>
