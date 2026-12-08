<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseButton from '../components/BaseButton.vue'
import BaseCard from '../components/BaseCard.vue'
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
  <main class="dashboard-page grid min-h-screen grid-cols-[226px_minmax(0,1fr)] bg-paper text-ink max-[900px]:grid-cols-[190px_minmax(0,1fr)] max-[680px]:block">
    <aside class="dashboard-sidebar">
      <BrandLogo />
      <div class="sidebar-label">WORKSPACE</div>
      <div class="sidebar-item sidebar-item-active"><span class="nav-icon" aria-hidden="true">◫</span> Overview</div>
      <div class="sidebar-bottom">
        <div class="sidebar-profile">
          <div class="avatar">{{ (user?.name || 'S').charAt(0).toUpperCase() }}</div>
          <div class="profile-copy"><strong>{{ user?.name || 'Your workspace' }}</strong><span>{{ user?.email || 'Workspace member' }}</span></div>
        </div>
        <BaseButton variant="ghost" size="nav" class="signout-button" @click="signOut"><span aria-hidden="true">↗</span> Sign out</BaseButton>
      </div>
    </aside>

    <section class="dashboard-main">
      <header class="dashboard-header">
        <div class="breadcrumb">Workspace <span>/</span> <strong>Overview</strong></div>
        <div class="header-date"><span class="date-dot"></span> Your workspace is up to date</div>
      </header>

      <div class="dashboard-content mx-auto w-full max-w-[1050px] px-[clamp(25px,5vw,68px)] pt-12 max-[900px]:pt-[38px] max-[680px]:px-[18px] max-[680px]:pt-[30px]">
        <div class="dashboard-title-row">
          <div>
            <span class="eyebrow">{{ todayLabel }}</span>
            <h1>Good morning<span class="title-period">.</span></h1>
            <p class="dashboard-subtitle">Here’s a little snapshot of what’s moving.</p>
          </div>
          <BaseButton to="/login" variant="dark" size="compact">Your account <span aria-hidden="true">↗</span></BaseButton>
        </div>

        <section class="stats-grid" aria-label="Workspace summary">
          <BaseCard variant="featured" class="stat-card max-[680px]:col-span-full max-[680px]:min-h-[117px] max-[680px]:p-[13px]">
            <div class="stat-top"><span>Open requests</span><span class="stat-symbol">↗</span></div>
            <div class="stat-value">12</div>
            <div class="stat-caption"><span class="mini-bar"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span> A steady pace this week</div>
          </BaseCard>
          <BaseCard variant="metric" class="stat-card max-[680px]:min-h-[117px] max-[680px]:p-[13px]">
            <div class="stat-top"><span>In progress</span><span class="stat-symbol stat-symbol-muted">◷</span></div>
            <div class="stat-value">08</div>
            <div class="stat-caption"><span class="caption-mark">●</span> Moving along nicely</div>
          </BaseCard>
          <BaseCard variant="metric" class="stat-card max-[680px]:min-h-[117px] max-[680px]:p-[13px]">
            <div class="stat-top"><span>Completed</span><span class="stat-symbol stat-symbol-muted">✓</span></div>
            <div class="stat-value">24</div>
            <div class="stat-caption"><span class="caption-mark">↗</span> This month so far</div>
          </BaseCard>
        </section>

        <section class="overview-grid">
          <BaseCard variant="panel" class="panel activity-panel p-[18px_19px_8px] max-[680px]:min-h-0 max-[680px]:p-[15px_13px_7px]">
            <div class="panel-heading">
              <div><span class="eyebrow">THE LATEST</span><h2>Recent activity</h2></div>
              <span class="panel-count">03 updates</span>
            </div>
            <div class="activity-list">
              <div class="activity-row">
                <div class="activity-icon activity-icon-orange">↗</div>
                <div class="activity-copy"><strong>Request #1048 moved forward</strong><span>Updated by Jordan Lee</span></div>
                <time>12 min ago</time>
              </div>
              <div class="activity-row">
                <div class="activity-icon activity-icon-lilac">＋</div>
                <div class="activity-copy"><strong>A new request is ready to review</strong><span>Added by Sam Rivera</span></div>
                <time>1 hour ago</time>
              </div>
              <div class="activity-row">
                <div class="activity-icon activity-icon-peach">✓</div>
                <div class="activity-copy"><strong>Request #1039 was completed</strong><span>Updated by Taylor Kim</span></div>
                <time>Yesterday</time>
              </div>
            </div>
          </BaseCard>

          <BaseCard variant="focus">
            <img class="focus-photo" src="/img/core-img/cards-bg.png" alt="Construction team on an active building site" />
            <div class="focus-decoration" aria-hidden="true"><span></span><span></span><span></span></div>
            <span class="eyebrow">A MOMENT TO FOCUS</span>
            <h2>Small steps make<br />good momentum.</h2>
            <p>You have a few things in motion. Take them one at a time and keep the day feeling manageable.</p>
            <div class="focus-footer"><span class="focus-sparkle">✳</span><span>Keep your rhythm</span></div>
          </BaseCard>
        </section>
        <footer class="dashboard-footer"><span>Supermix workspace</span><span>Made for a clearer workday <b>✳</b></span></footer>
      </div>
    </section>
  </main>
</template>
