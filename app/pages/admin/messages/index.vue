<template>
  <NuxtLayout name="admin">
    <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div class="flex items-center gap-4">
        <div class="search-wrapper" style="max-width: 300px;">
          <i class="fas fa-search search-icon"></i>
          <input type="text" class="search-input" placeholder="Search messages...">
        </div>
        <select class="sort-select">
          <option>All Messages</option>
          <option>Unread</option>
          <option>Read</option>
          <option>Starred</option>
        </select>
      </div>
      <button class="btn btn-secondary"><i class="fas fa-trash"></i> Delete Selected</button>
    </div>

    <div class="admin-stats mb-6">
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon purple"><i class="fas fa-envelope"></i></div></div>
        <div class="stat-value">245</div>
        <div class="stat-label">Total Messages</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon green"><i class="fas fa-envelope-open"></i></div></div>
        <div class="stat-value">12</div>
        <div class="stat-label">Unread</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon orange"><i class="fas fa-star"></i></div></div>
        <div class="stat-value">8</div>
        <div class="stat-label">Starred</div>
      </div>
      <div class="stat-card">
        <div class="stat-header"><div class="stat-icon pink"><i class="fas fa-reply"></i></div></div>
        <div class="stat-value">95%</div>
        <div class="stat-label">Response Rate</div>
      </div>
    </div>

    <div class="admin-table-wrapper">
      <table class="admin-table">
        <thead>
          <tr>
            <th><input type="checkbox"></th>
            <th>From</th>
            <th>Subject</th>
            <th>Preview</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="message in messages" :key="message.id" :class="{ 'unread': !message.read }">
            <td><input type="checkbox"></td>
            <td>
              <div class="flex items-center gap-2">
                <img :src="message.avatar" :alt="message.from" class="message-avatar">
                <div>
                  <div class="font-semibold text-sm">{{ message.from }}</div>
                  <div class="text-xs text-secondary">{{ message.email }}</div>
                </div>
              </div>
            </td>
            <td class="font-semibold">{{ message.subject }}</td>
            <td class="message-preview">{{ message.preview }}</td>
            <td class="text-secondary">{{ message.date }}</td>
            <td>
              <span :class="['badge', message.read ? 'badge-secondary' : 'badge-info']">{{ message.read ? 'Read' : 'Unread' }}</span>
            </td>
            <td>
              <div class="table-actions">
                <NuxtLink :to="`/admin/messages/${message.id}`" class="btn btn-ghost btn-sm btn-icon"><i class="fas fa-eye"></i></NuxtLink>
                <button class="btn btn-ghost btn-sm btn-icon"><i :class="message.starred ? 'fas fa-star text-warning' : 'far fa-star'"></i></button>
                <button class="btn btn-ghost btn-sm btn-icon text-error"><i class="fas fa-trash"></i></button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </NuxtLayout>
</template>

<script setup>
definePageMeta({ layout: false })

const messages = ref([
  { id: 1, from: 'John Smith', email: 'john@email.com', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=60&h=60&fit=crop', subject: 'Order Issue #12345', preview: 'Hi, I have an issue with my recent order...', date: '2 hours ago', read: false, starred: true },
  { id: 2, from: 'Sarah Johnson', email: 'sarah@email.com', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=60&h=60&fit=crop', subject: 'Product Inquiry', preview: 'I would like to know more about the...', date: '5 hours ago', read: false, starred: false },
  { id: 3, from: 'Mike Chen', email: 'mike@email.com', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop', subject: 'Return Request', preview: 'I need to return the item I purchased...', date: '1 day ago', read: true, starred: false },
  { id: 4, from: 'Emily Davis', email: 'emily@email.com', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop', subject: 'Thank you!', preview: 'I received my order and I love it...', date: '2 days ago', read: true, starred: true }
])
</script>

<style scoped>
.message-avatar { width: 36px; height: 36px; border-radius: 50%; object-fit: cover; }
.message-preview { max-width: 200px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: var(--text-secondary); font-size: 0.875rem; }
.unread { background: rgba(99, 102, 241, 0.05); }
.table-actions { display: flex; gap: 0.5rem; }
</style>
