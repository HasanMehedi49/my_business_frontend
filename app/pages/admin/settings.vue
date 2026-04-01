<template>
  <NuxtLayout name="admin">
    <div class="grid lg:grid-cols-4 gap-6">
      <!-- Settings Navigation -->
      <div class="lg:col-span-1">
        <div class="bg-card rounded-xl p-4" style="border: 1px solid var(--border-color);">
          <nav class="settings-nav">
            <button v-for="tab in tabs" :key="tab.id" class="settings-nav-item" :class="{ active: activeTab === tab.id }" @click="activeTab = tab.id">
              <i :class="tab.icon"></i>
              <span>{{ tab.label }}</span>
            </button>
          </nav>
        </div>
      </div>

      <!-- Settings Content -->
      <div class="lg:col-span-3">
        <!-- General Settings -->
        <div v-show="activeTab === 'general'" class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
          <h3 class="font-semibold mb-6">General Settings</h3>
          <div class="grid gap-6">
            <div class="form-group">
              <label class="form-label">Store Name</label>
              <input type="text" class="form-input" value="ShopVibe">
            </div>
            <div class="form-group">
              <label class="form-label">Store Email</label>
              <input type="email" class="form-input" value="contact@shopvibe.com">
            </div>
            <div class="form-group">
              <label class="form-label">Store Phone</label>
              <input type="text" class="form-input" value="+1 234 567 890">
            </div>
            <div class="form-group">
              <label class="form-label">Store Address</label>
              <textarea class="form-input" rows="3">123 Commerce Street, New York, NY 10001</textarea>
            </div>
            <div class="form-group">
              <label class="form-label">Currency</label>
              <select class="form-input">
                <option>USD ($)</option>
                <option>EUR (€)</option>
                <option>GBP (£)</option>
              </select>
            </div>
            <button class="btn btn-primary">Save Changes</button>
          </div>
        </div>

        <!-- Payment Settings -->
        <div v-show="activeTab === 'payment'" class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
          <h3 class="font-semibold mb-6">Payment Settings</h3>
          <div class="grid gap-4">
            <div class="payment-method">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <i class="fab fa-cc-stripe text-2xl"></i>
                  <div>
                    <div class="font-semibold">Stripe</div>
                    <div class="text-sm text-secondary">Credit/Debit Cards</div>
                  </div>
                </div>
                <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
              </div>
            </div>
            <div class="payment-method">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <i class="fab fa-paypal text-2xl text-blue-500"></i>
                  <div>
                    <div class="font-semibold">PayPal</div>
                    <div class="text-sm text-secondary">PayPal Account</div>
                  </div>
                </div>
                <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
              </div>
            </div>
            <div class="payment-method">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-3">
                  <i class="fas fa-money-bill-wave text-2xl text-green-500"></i>
                  <div>
                    <div class="font-semibold">Cash on Delivery</div>
                    <div class="text-sm text-secondary">Pay when you receive</div>
                  </div>
                </div>
                <label class="switch"><input type="checkbox"><span class="slider"></span></label>
              </div>
            </div>
          </div>
        </div>

        <!-- Shipping Settings -->
        <div v-show="activeTab === 'shipping'" class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
          <h3 class="font-semibold mb-6">Shipping Settings</h3>
          <div class="grid gap-6">
            <div class="form-group">
              <label class="form-label">Free Shipping Threshold</label>
              <input type="number" class="form-input" value="50" placeholder="Order amount for free shipping">
            </div>
            <div class="form-group">
              <label class="form-label">Default Shipping Rate</label>
              <input type="number" class="form-input" value="5.99" placeholder="Default shipping cost">
            </div>
            <div class="form-group">
              <label class="form-label">Estimated Delivery Days</label>
              <input type="text" class="form-input" value="3-5" placeholder="e.g., 3-5 days">
            </div>
            <button class="btn btn-primary">Save Changes</button>
          </div>
        </div>

        <!-- Notification Settings -->
        <div v-show="activeTab === 'notifications'" class="bg-card rounded-xl p-6" style="border: 1px solid var(--border-color);">
          <h3 class="font-semibold mb-6">Notification Settings</h3>
          <div class="grid gap-4">
            <div class="notification-item">
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-semibold">New Order Notifications</div>
                  <div class="text-sm text-secondary">Receive email when new order is placed</div>
                </div>
                <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
              </div>
            </div>
            <div class="notification-item">
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-semibold">Low Stock Alerts</div>
                  <div class="text-sm text-secondary">Get notified when product stock is low</div>
                </div>
                <label class="switch"><input type="checkbox" checked><span class="slider"></span></label>
              </div>
            </div>
            <div class="notification-item">
              <div class="flex items-center justify-between">
                <div>
                  <div class="font-semibold">New Review Notifications</div>
                  <div class="text-sm text-secondary">Receive email when customer leaves a review</div>
                </div>
                <label class="switch"><input type="checkbox"><span class="slider"></span></label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const activeTab = ref('general')

const tabs = ref([
  { id: 'general', label: 'General', icon: 'fas fa-cog' },
  { id: 'payment', label: 'Payment', icon: 'fas fa-credit-card' },
  { id: 'shipping', label: 'Shipping', icon: 'fas fa-truck' },
  { id: 'notifications', label: 'Notifications', icon: 'fas fa-bell' }
])
</script>

<style scoped>
.settings-nav { display: flex; flex-direction: column; gap: 0.25rem; }
.settings-nav-item { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem 1rem; border-radius: var(--radius); background: transparent; border: none; cursor: pointer; color: var(--text-secondary); transition: all 0.2s; width: 100%; text-align: left; }
.settings-nav-item:hover { background: var(--bg-secondary); color: var(--text-primary); }
.settings-nav-item.active { background: var(--primary); color: white; }
.payment-method, .notification-item { padding: 1rem; border: 1px solid var(--border-color); border-radius: var(--radius-lg); }
.switch { position: relative; width: 48px; height: 24px; }
.switch input { opacity: 0; width: 0; height: 0; }
.slider { position: absolute; cursor: pointer; inset: 0; background: var(--bg-secondary); border-radius: 24px; transition: 0.3s; }
.slider:before { content: ""; position: absolute; height: 18px; width: 18px; left: 3px; bottom: 3px; background: white; border-radius: 50%; transition: 0.3s; }
input:checked + .slider { background: var(--primary); }
input:checked + .slider:before { transform: translateX(24px); }
</style>
