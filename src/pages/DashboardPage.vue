<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '../components/BaseButton.vue'
import BrandLogo from '../components/BrandLogo.vue'
import { authApi, clearAuthToken, getAuthToken } from '../services/auth'

const router = useRouter()
const user = ref(null)

const todayLabel = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
}).format(new Date()).toUpperCase()

async function loadCurrentUser() {
  try {
    const result = await authApi.currentUser(getAuthToken())
    user.value = result?.data?.user || null
    if (!user.value) throw new Error('The API did not return the current user.')
  } catch {
    clearAuthToken()
    await router.replace({ name: 'login' })
  }
}

async function signOut() {
  try {
    await authApi.logout(getAuthToken())
  } catch {
    // Clear the local session even if the API is unreachable.
  } finally {
    clearAuthToken()
    await router.replace({ name: 'home' })
  }
}

onMounted(loadCurrentUser)
</script>

<template>
  <main class="dashboard-page simple-dashboard">
    <aside class="simple-sidebar">
      <BrandLogo />

      <nav class="simple-nav" aria-label="Workspace navigation">
        <a class="simple-nav-item active" href="#" aria-current="page">
          <span aria-hidden="true">⌂</span> Overview
        </a>
        <a class="simple-nav-item" href="#recent">
          <span aria-hidden="true">▦</span> Requests
        </a>
        <a class="simple-nav-item" href="#summary">
          <span aria-hidden="true">◷</span> Activity
        </a>
      </nav>

      <div class="simple-profile">
        <div class="simple-avatar">{{ (user?.name || 'S').charAt(0).toUpperCase() }}</div>
        <div>
          <strong>{{ user?.name || 'Your workspace' }}</strong>
          <span>{{ user?.email || 'Workspace member' }}</span>
        </div>
        <button class="simple-signout" type="button" @click="signOut" aria-label="Sign out">↗</button>
      </div>
    </aside>

    <section class="simple-main">
      <header class="simple-header">
        <span>Overview</span>
        <div><i aria-hidden="true"></i> Workspace is up to date</div>
      </header>

      <div class="simple-content">
        <div class="simple-title-row">
          <div>
            <p>{{ todayLabel }}</p>
            <h1>Good morning.</h1>
          </div>
          <BaseButton to="/login" variant="dark" size="compact">Your account <span aria-hidden="true">↗</span></BaseButton>
        </div>

        <section id="summary" class="simple-summary" aria-label="Workspace summary">
          <article>
            <div class="summary-top"><span>Open requests</span><span class="summary-index">01</span></div>
            <strong>12</strong>
            <p>3 added this week</p>
          </article>
          <article>
            <div class="summary-top"><span>In progress</span><span class="summary-index">02</span></div>
            <strong>08</strong>
            <p>Moving along</p>
          </article>
          <article>
            <div class="summary-top"><span>Completed</span><span class="summary-index">03</span></div>
            <strong>24</strong>
            <p>This month</p>
          </article>
        </section>

        <section id="recent" class="recent-section">
          <div class="recent-heading">
            <div>
              <p>Recent</p>
              <h2>Latest activity</h2>
            </div>
            <button type="button">View all <span aria-hidden="true">→</span></button>
          </div>

          <div class="simple-activity-list">
            <article>
              <span class="activity-status red" aria-hidden="true">↗</span>
              <div><strong>Request #1048 moved forward</strong><p>Updated by Jordan Lee</p></div>
              <time>12 min ago</time>
            </article>
            <article>
              <span class="activity-status blue" aria-hidden="true">＋</span>
              <div><strong>A new request is ready to review</strong><p>Added by Sam Rivera</p></div>
              <time>1 hour ago</time>
            </article>
            <article>
              <span class="activity-status green" aria-hidden="true">✓</span>
              <div><strong>Request #1039 was completed</strong><p>Updated by Taylor Kim</p></div>
              <time>Yesterday</time>
            </article>
          </div>
        </section>
      </div>
    </section>
  </main>
</template>
