<template>
  <div class="auth-layout" :data-theme="theme">
    <!-- Header -->
    <header class="auth-header">
      <div class="auth-header-content">
        <!-- Logo -->
        <NuxtLink to="/" class="logo">
          <div class="logo-icon"><i class="fas fa-bolt"></i></div>
          <span>ShopVibe</span>
        </NuxtLink>

        <!-- Right Side -->
        <div class="auth-header-right">
          <!-- Theme Toggle -->
          <button class="header-icon-btn theme-btn" @click="toggleTheme" :title="theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'">
            <i :class="theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon'"></i>
          </button>

          <!-- Auth Buttons -->
          <NuxtLink v-if="route.path !== '/login'" to="/login" class="auth-btn login-btn">
            <i class="fas fa-sign-in-alt"></i>
            Sign In
          </NuxtLink>
          <NuxtLink v-if="route.path !== '/register'" to="/register" class="auth-btn register-btn">
            <i class="fas fa-user-plus"></i>
            Register
          </NuxtLink>
        </div>
      </div>
    </header>

    <!-- Main Content -->
    <main class="auth-main">
      <slot />
    </main>

    <!-- Draggable Chat Widget -->
    <div 
      class="chat-widget" 
      :class="{ open: chatOpen }"
      :style="{ left: chatPosition.x + 'px', top: chatPosition.y + 'px', right: 'auto', bottom: 'auto' }"
      ref="chatWidgetRef"
    >
      <div class="chat-box">
        <div class="chat-header">
          <div class="chat-header-info">
            <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" alt="Support" class="chat-avatar">
            <div>
              <div class="font-semibold">Support Team</div>
              <div class="chat-status">
                <span class="chat-status-dot"></span>
                Online
              </div>
            </div>
          </div>
          <button class="chat-close-btn" @click="chatOpen = false">
            <i class="fas fa-times"></i>
          </button>
        </div>
        <div class="chat-messages">
          <div class="chat-message incoming">
            Welcome to ShopVibe! Need help with login or registration?
          </div>
        </div>
        <div class="chat-quick-actions">
          <button class="quick-action-btn">Login Help</button>
          <button class="quick-action-btn">Register Help</button>
          <button class="quick-action-btn">Contact Us</button>
        </div>
        <div class="chat-input-area">
          <input type="text" class="chat-input" placeholder="Type a message...">
          <button class="chat-send-btn">
            <i class="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
      <button 
        class="chat-toggle" 
        @click="chatOpen = !chatOpen"
        @mousedown="startDrag"
        @touchstart="startDrag"
      >
        <i class="fas fa-comment-dots"></i>
        <span class="badge" v-if="!chatOpen">1</span>
        <span class="drag-hint" v-if="!chatOpen && !hasDragged">Drag me!</span>
      </button>
    </div>
  </div>
</template>

<script setup>
const route = useRoute()
const chatOpen = ref(false)
const chatWidgetRef = ref(null)
const hasDragged = ref(false)

// Chat position state
const chatPosition = ref({ x: 0, y: 0 })
const isDragging = ref(false)
const dragOffset = ref({ x: 0, y: 0 })

// Theme management
const theme = ref('light')

const applyTheme = (newTheme) => {
  document.documentElement.setAttribute('data-theme', newTheme)
  document.body.setAttribute('data-theme', newTheme)
}

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light'
  localStorage.setItem('theme', theme.value)
  applyTheme(theme.value)
}

// Dragging functions
const startDrag = (e) => {
  if (chatOpen.value) return
  
  isDragging.value = true
  hasDragged.value = true
  
  const clientX = e.touches ? e.touches[0].clientX : e.clientX
  const clientY = e.touches ? e.touches[0].clientY : e.clientY
  
  dragOffset.value = {
    x: clientX - chatPosition.value.x,
    y: clientY - chatPosition.value.y
  }
  
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', stopDrag)
  document.addEventListener('touchmove', onDrag)
  document.addEventListener('touchend', stopDrag)
}

const onDrag = (e) => {
  if (!isDragging.value) return
  
  e.preventDefault()
  
  const clientX = e.touches ? e.touches[0].clientX : e.clientX
  const clientY = e.touches ? e.touches[0].clientY : e.clientY
  
  const newX = clientX - dragOffset.value.x
  const newY = clientY - dragOffset.value.y
  
  // Keep within viewport bounds
  const maxX = window.innerWidth - 70
  const maxY = window.innerHeight - 70
  
  chatPosition.value = {
    x: Math.max(0, Math.min(newX, maxX)),
    y: Math.max(0, Math.min(newY, maxY))
  }
}

const stopDrag = () => {
  isDragging.value = false
  document.removeEventListener('mousemove', onDrag)
  document.removeEventListener('mouseup', stopDrag)
  document.removeEventListener('touchmove', onDrag)
  document.removeEventListener('touchend', stopDrag)
  
  // Save position
  localStorage.setItem('chatPosition', JSON.stringify(chatPosition.value))
}

// Initialize position
onMounted(() => {
  // Load theme
  const savedTheme = localStorage.getItem('theme')
  if (savedTheme) {
    theme.value = savedTheme
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    theme.value = 'dark'
  }
  applyTheme(theme.value)
  
  // Load saved chat position or set default
  const savedPosition = localStorage.getItem('chatPosition')
  if (savedPosition) {
    chatPosition.value = JSON.parse(savedPosition)
    hasDragged.value = true
  } else {
    // Default position: bottom right
    chatPosition.value = {
      x: window.innerWidth - 90,
      y: window.innerHeight - 90
    }
  }
})
</script>

<style scoped>
.auth-layout {
  min-height: 100vh;
  background: var(--bg-primary);
  display: flex;
  flex-direction: column;
}

/* Header */
.auth-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background: var(--bg-card);
  border-bottom: 1px solid var(--border-color);
  z-index: 100;
  backdrop-filter: blur(10px);
}

.auth-header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0.75rem 1.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  text-decoration: none;
  color: var(--text-primary);
}

.logo-icon {
  width: 40px;
  height: 40px;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.25rem;
}

.logo span {
  font-size: 1.25rem;
  font-weight: 700;
}

.auth-header-right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.header-icon-btn {
  width: 40px;
  height: 40px;
  border: none;
  background: var(--bg-secondary);
  border-radius: 10px;
  color: var(--text-secondary);
  cursor: pointer;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
}

.header-icon-btn:hover {
  background: var(--primary);
  color: white;
}

.header-icon-btn.theme-btn:hover {
  background: linear-gradient(135deg, #f59e0b, #f97316);
}

.auth-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.625rem 1.25rem;
  border-radius: 10px;
  font-size: 0.875rem;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.2s;
}

.login-btn {
  background: var(--bg-secondary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
}

.login-btn:hover {
  background: var(--bg-tertiary);
  border-color: var(--primary);
}

.register-btn {
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  color: white;
}

.register-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(99, 102, 241, 0.3);
}

/* Main Content */
.auth-main {
  flex: 1;
  padding-top: 70px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Draggable Chat Widget */
.chat-widget {
  position: fixed;
  z-index: 9999;
  cursor: grab;
}

.chat-widget:active {
  cursor: grabbing;
}

.chat-toggle {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: grab;
  box-shadow: 0 4px 20px rgba(99, 102, 241, 0.4);
  transition: transform 0.3s, box-shadow 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.chat-toggle:hover {
  transform: scale(1.1);
  box-shadow: 0 6px 25px rgba(99, 102, 241, 0.5);
}

.chat-toggle:active {
  cursor: grabbing;
  transform: scale(1.05);
}

.chat-toggle .badge {
  position: absolute;
  top: -5px;
  right: -5px;
  background: linear-gradient(135deg, #ef4444, #dc2626);
  color: white;
  font-size: 0.75rem;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.drag-hint {
  position: absolute;
  bottom: -30px;
  left: 50%;
  transform: translateX(-50%);
  background: var(--bg-card);
  color: var(--text-secondary);
  font-size: 0.7rem;
  padding: 0.25rem 0.5rem;
  border-radius: 4px;
  white-space: nowrap;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 100% { transform: translateX(-50%) translateY(0); }
  50% { transform: translateX(-50%) translateY(-5px); }
}

.chat-box {
  position: absolute;
  bottom: 75px;
  right: 0;
  width: 360px;
  max-width: calc(100vw - 48px);
  background: var(--bg-card);
  border-radius: 16px;
  box-shadow: 0 10px 40px rgba(0,0,0,0.2);
  overflow: hidden;
  transform: scale(0) translateY(20px);
  transform-origin: bottom right;
  opacity: 0;
  visibility: hidden;
  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.chat-widget.open .chat-box {
  transform: scale(1) translateY(0);
  opacity: 1;
  visibility: visible;
}

.chat-header {
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  color: white;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.chat-header-info {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.chat-avatar {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  object-fit: cover;
  border: 2px solid rgba(255,255,255,0.3);
}

.chat-status {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8rem;
  opacity: 0.9;
}

.chat-status-dot {
  width: 8px;
  height: 8px;
  background: #22c55e;
  border-radius: 50%;
}

.chat-close-btn {
  width: 32px;
  height: 32px;
  border: none;
  background: rgba(255,255,255,0.2);
  border-radius: 50%;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.chat-close-btn:hover {
  background: rgba(255,255,255,0.3);
}

.chat-messages {
  height: 250px;
  overflow-y: auto;
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  background: var(--bg-secondary);
}

.chat-message {
  max-width: 80%;
  padding: 0.75rem 1rem;
  border-radius: 16px;
  font-size: 0.9rem;
  line-height: 1.4;
}

.chat-message.incoming {
  background: var(--bg-card);
  align-self: flex-start;
  border-bottom-left-radius: 4px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

.chat-quick-actions {
  display: flex;
  gap: 0.5rem;
  padding: 0 1rem 1rem;
  flex-wrap: wrap;
  background: var(--bg-secondary);
}

.quick-action-btn {
  background: var(--bg-card);
  border: 1px solid var(--border-color);
  border-radius: 20px;
  padding: 0.5rem 1rem;
  font-size: 0.8rem;
  cursor: pointer;
  color: var(--text-secondary);
  transition: all 0.2s;
}

.quick-action-btn:hover {
  border-color: var(--primary);
  color: var(--primary);
}

.chat-input-area {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem;
  border-top: 1px solid var(--border-color);
  background: var(--bg-card);
}

.chat-input {
  flex: 1;
  border: 1px solid var(--border-color);
  border-radius: 25px;
  padding: 0.75rem 1rem;
  font-size: 0.9rem;
  outline: none;
  background: var(--bg-secondary);
  color: var(--text-primary);
}

.chat-input:focus {
  border-color: var(--primary);
}

.chat-send-btn {
  width: 45px;
  height: 45px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%);
  border: none;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.chat-send-btn:hover {
  transform: scale(1.1);
}

/* Responsive */
@media (max-width: 640px) {
  .auth-btn span {
    display: none;
  }
  
  .auth-btn {
    padding: 0.625rem;
  }
  
  .auth-btn i {
    margin: 0;
  }
}
</style>
