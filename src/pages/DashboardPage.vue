<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import BaseButton from '../components/BaseButton.vue'
import BrandLogo from '../components/BrandLogo.vue'
import { authApi, clearAuthToken, getAuthToken } from '../services/auth'
import { mrApi } from '../services/mr'

const router = useRouter()
const user = ref(null)
const requests = ref([])
const mrError = ref('')
const isLoading = ref(true)
const showCreate = ref(false)
const isSubmitting = ref(false)
const formError = ref('')
const form = reactive({
  number: '',
  requester: '',
  quantity: 1,
  unit: '',
  description: '',
  status: 'processing',
  image: '',
})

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

function unpackCollection(payload) {
  return payload?.data?.data || payload?.data || payload?.results || payload || []
}

async function loadRequests() {
  isLoading.value = true
  mrError.value = ''

  try {
    const payload = await mrApi.list(getAuthToken())
    const collection = unpackCollection(payload)
    requests.value = Array.isArray(collection) ? collection : []
  } catch (error) {
    mrError.value = error.message || 'Unable to load material requests.'
  } finally {
    isLoading.value = false
  }
}

const openRequests = computed(() =>
  requests.value.filter((item) => item.status !== 'completed').length
)
const inProgressRequests = computed(() =>
  requests.value.filter((item) => item.status === 'processing' || item.status === 'in_progress').length
)
const completedRequests = computed(() =>
  requests.value.filter((item) => item.status === 'completed').length
)

function closeCreate() {
  if (isSubmitting.value) return
  showCreate.value = false
  formError.value = ''
}

async function createRequest() {
  formError.value = ''
  isSubmitting.value = true

  try {
    await mrApi.create(getAuthToken(), {
      number: form.number.trim(),
      requester: Number(form.requester),
      quantity: Number(form.quantity),
      unit: form.unit.trim(),
      description: form.description.trim(),
      status: form.status,
      image: form.image.trim(),
    })
    Object.assign(form, {
      number: '',
      requester: '',
      quantity: 1,
      unit: '',
      description: '',
      status: 'processing',
      image: '',
    })
    showCreate.value = false
    await loadRequests()
  } catch (error) {
    formError.value = error.message || 'Unable to create the material request.'
  } finally {
    isSubmitting.value = false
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

onMounted(() => {
  loadCurrentUser()
  loadRequests()
})
</script>

<template>
  <main class="dashboard-page simple-dashboard">
    <aside class="simple-sidebar">
      <BrandLogo />

      <nav class="simple-nav" aria-label="Workspace navigation">
        <a class="simple-nav-item active" href="#" aria-current="page">
          <span aria-hidden="true">⌂</span> Overview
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
          <BaseButton type="button" variant="dark" size="compact" @click="showCreate = true">
            New request <span aria-hidden="true">＋</span>
          </BaseButton>
        </div>

        <section id="summary" class="simple-summary" aria-label="Workspace summary">
          <article>
            <div class="summary-top"><span>Open requests</span><span class="summary-index">01</span></div>
            <strong>{{ openRequests }}</strong>
            <p>{{ requests.length ? 'Across the workspace' : 'No open requests' }}</p>
          </article>
          <article>
            <div class="summary-top"><span>In progress</span><span class="summary-index">02</span></div>
            <strong>{{ inProgressRequests }}</strong>
            <p>Moving along</p>
          </article>
          <article>
            <div class="summary-top"><span>Completed</span><span class="summary-index">03</span></div>
            <strong>{{ completedRequests }}</strong>
            <p>Finished requests</p>
          </article>
        </section>

        <section id="recent" class="recent-section">
          <div class="recent-heading">
            <div>
              <p>Recent</p>
              <h2>Material requests</h2>
            </div>
            <button type="button" :disabled="isLoading" @click="loadRequests">
              {{ isLoading ? 'Loading…' : 'Refresh' }} <span aria-hidden="true">↻</span>
            </button>
          </div>

          <p v-if="mrError" class="mr-load-error" role="alert">{{ mrError }}</p>
          <p v-else-if="isLoading" class="mr-load-state">Loading material requests…</p>
          <p v-else-if="!requests.length" class="mr-load-state">No material requests yet.</p>
          <div v-else class="simple-activity-list">
            <RouterLink
              v-for="item in requests"
              :key="item.id || item.number"
              :to="{ name: 'mr-detail', params: { mr: item.id || item.number } }"
              class="mr-request-row"
            >
              <span
                class="activity-status"
                :class="item.status === 'completed' ? 'green' : item.status === 'processing' ? 'blue' : 'red'"
                aria-hidden="true"
              >{{ item.status === 'completed' ? '✓' : '↗' }}</span>
              <div>
                <strong>Request #{{ item.number || item.id }}</strong>
                <p>{{ item.quantity }} {{ item.unit }} · {{ item.description || 'No description' }}</p>
              </div>
              <time>{{ item.status || 'processing' }}</time>
            </RouterLink>
          </div>
        </section>
      </div>
    </section>

    <div v-if="showCreate" class="mr-modal-backdrop" role="presentation" @mousedown.self="closeCreate">
      <section class="mr-modal" role="dialog" aria-modal="true" aria-labelledby="create-mr-title">
        <div class="mr-modal-heading">
          <div>
            <p>Material request</p>
            <h2 id="create-mr-title">Create new request</h2>
          </div>
          <button type="button" @click="closeCreate" aria-label="Close">×</button>
        </div>

        <form class="mr-form" @submit.prevent="createRequest">
          <label>
            Request number
            <input v-model="form.number" required placeholder="MR-1049" />
          </label>
          <label>
            Requester ID
            <input v-model="form.requester" type="number" min="1" required placeholder="1" />
          </label>
          <label>
            Quantity
            <input v-model="form.quantity" type="number" min="1" required />
          </label>
          <label>
            Unit
            <input v-model="form.unit" required placeholder="bags" />
          </label>
          <label class="mr-form-wide">
            Description
            <textarea v-model="form.description" required rows="3" placeholder="Describe the materials needed"></textarea>
          </label>
          <label>
            Status
            <select v-model="form.status">
              <option value="processing">Processing</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </label>
          <label class="mr-form-wide">
            Image URL
            <input v-model="form.image" type="url" placeholder="https://..." />
          </label>
          <p v-if="formError" class="mr-form-error mr-form-wide" role="alert">{{ formError }}</p>
          <div class="mr-form-actions mr-form-wide">
            <button type="button" class="mr-secondary-button" @click="closeCreate">Cancel</button>
            <button type="submit" class="mr-primary-button" :disabled="isSubmitting">
              {{ isSubmitting ? 'Creating…' : 'Create request' }}
            </button>
          </div>
        </form>
      </section>
    </div>
  </main>
</template>
