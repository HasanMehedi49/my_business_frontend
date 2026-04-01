<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-2 text-sm">
        <NuxtLink to="/admin/subscribers" class="text-secondary hover:text-primary">Subscribers</NuxtLink>
        <i class="fas fa-chevron-right text-secondary" style="font-size: 0.75rem;"></i>
        <span>{{ subscriber.email }}</span>
      </div>
      <div class="flex gap-2">
        <button class="btn btn-secondary"><i class="fas fa-paper-plane"></i> Send Email</button>
        <button class="btn btn-error"><i class="fas fa-user-slash"></i> Unsubscribe</button>
      </div>
    </div>

    <div class="subscriber-header">
      <div class="subscriber-avatar">
        <i class="fas fa-user"></i>
      </div>
      <div class="flex-1">
        <h2 style="font-size: 1.5rem; font-weight: 700; margin-bottom: 0.25rem;">{{ subscriber.email }}</h2>
        <p class="text-secondary">Subscribed on {{ subscriber.subscribedDate }}</p>
        <span :class="['badge', subscriber.status === 'Active' ? 'badge-success' : 'badge-warning', 'mt-2']">{{ subscriber.status }}</span>
      </div>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-envelope"></i></div></div>
        <div class="stat-value">{{ subscriber.emailsReceived }}</div>
        <div class="stat-label">Emails Received</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-envelope-open"></i></div></div>
        <div class="stat-value">{{ subscriber.emailsOpened }}</div>
        <div class="stat-label">Emails Opened</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-mouse-pointer"></i></div></div>
        <div class="stat-value">{{ subscriber.linksClicked }}</div>
        <div class="stat-label">Links Clicked</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-percentage"></i></div></div>
        <div class="stat-value">{{ subscriber.openRate }}</div>
        <div class="stat-label">Open Rate</div>
      </div>
    </div>

    <div class="grid lg:grid-cols-2 gap-6">
      <div class="card">
        <div class="card-header"><h3 class="card-title">Subscriber Details</h3></div>
        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Email Address</div>
              <div class="info-value">{{ subscriber.email }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Status</div>
              <div class="info-value"><span :class="['badge', subscriber.status === 'Active' ? 'badge-success' : 'badge-warning']">{{ subscriber.status }}</span></div>
            </div>
            <div class="info-item">
              <div class="info-label">Subscription Source</div>
              <div class="info-value">{{ subscriber.source }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Subscribed Date</div>
              <div class="info-value">{{ subscriber.subscribedDate }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">IP Address</div>
              <div class="info-value">{{ subscriber.ip }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Subscriber ID</div>
              <div class="info-value">#SUB-{{ id }}</div>
            </div>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header"><h3 class="card-title">Engagement Metrics</h3></div>
        <div class="card-body">
          <div class="info-grid">
            <div class="info-item">
              <div class="info-label">Total Emails Sent</div>
              <div class="info-value">{{ subscriber.emailsReceived }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Emails Opened</div>
              <div class="info-value">{{ subscriber.emailsOpened }} ({{ subscriber.openRate }})</div>
            </div>
            <div class="info-item">
              <div class="info-label">Links Clicked</div>
              <div class="info-value">{{ subscriber.linksClicked }} ({{ subscriber.clickRate }})</div>
            </div>
            <div class="info-item">
              <div class="info-label">Last Email Opened</div>
              <div class="info-value">{{ subscriber.lastOpened }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Last Click</div>
              <div class="info-value">{{ subscriber.lastClick }}</div>
            </div>
            <div class="info-item">
              <div class="info-label">Engagement Score</div>
              <div class="info-value"><span class="badge badge-success">{{ subscriber.engagementScore }}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="card mt-6">
      <div class="card-header"><h3 class="card-title">Recent Activity</h3></div>
      <div class="card-body">
        <div v-for="(activity, index) in activities" :key="index" class="activity-item">
          <div class="activity-icon" :style="{ background: activity.bgColor, color: activity.color }">
            <i :class="activity.icon"></i>
          </div>
          <div class="flex-1">
            <div class="font-semibold">{{ activity.title }}</div>
            <div class="text-sm text-secondary">{{ activity.date }}</div>
          </div>
        </div>
      </div>
    </div>

    <div class="flex gap-4 mt-6">
      <NuxtLink to="/admin/subscribers" class="btn btn-secondary"><i class="fas fa-arrow-left"></i> Back to Subscribers</NuxtLink>
      <button class="btn btn-primary"><i class="fas fa-paper-plane"></i> Send Email</button>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const route = useRoute()
const id = route.params.id

const subscriber = ref({
  email: 'john.doe@example.com',
  status: 'Active',
  subscribedDate: 'Jul 15, 2024 02:30 PM',
  source: 'Homepage Form',
  ip: '192.168.1.xxx',
  emailsReceived: '24',
  emailsOpened: '12',
  linksClicked: '5',
  openRate: '50%',
  clickRate: '20.8%',
  lastOpened: 'Jul 14, 2024',
  lastClick: 'Jul 12, 2024',
  engagementScore: 'High'
})

const activities = ref([
  { title: 'Opened Email: "Summer Sale - Up to 50% Off!"', date: 'Jul 14, 2024 at 10:30 AM', icon: 'fas fa-envelope-open', bgColor: '#dcfce7', color: '#16a34a' },
  { title: 'Clicked Link: "Shop Now" in Summer Sale email', date: 'Jul 12, 2024 at 03:45 PM', icon: 'fas fa-mouse-pointer', bgColor: '#dbeafe', color: '#2563eb' },
  { title: 'Opened Email: "New Arrivals This Week"', date: 'Jul 10, 2024 at 09:15 AM', icon: 'fas fa-envelope-open', bgColor: '#dcfce7', color: '#16a34a' },
  { title: 'Received Email: "Flash Sale Alert!"', date: 'Jul 08, 2024 at 12:00 PM', icon: 'fas fa-envelope', bgColor: '#f3e8ff', color: '#9333ea' },
  { title: 'Subscribed to newsletter', date: 'Jul 15, 2024 at 02:30 PM', icon: 'fas fa-user-plus', bgColor: '#fef9c3', color: '#ca8a04' }
])
</script>

<style scoped>
.subscriber-header { display: flex; align-items: center; gap: 1.5rem; padding: 2rem; background: var(--bg-secondary); border-radius: var(--radius-lg); margin-bottom: 2rem; }
.subscriber-avatar { width: 80px; height: 80px; border-radius: 50%; background: var(--gradient-primary); display: flex; align-items: center; justify-content: center; color: white; font-size: 2rem; }
.info-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1.5rem; }
.info-item { padding: 1rem; background: var(--bg-secondary); border-radius: var(--radius); }
.info-label { font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.25rem; }
.info-value { font-size: 1rem; font-weight: 600; color: var(--text-primary); }
.activity-item { display: flex; align-items: flex-start; gap: 1rem; padding: 1rem 0; border-bottom: 1px solid var(--border-color); }
.activity-item:last-child { border-bottom: none; }
.activity-icon { width: 36px; height: 36px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 0.875rem; }
</style>
