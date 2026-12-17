<script setup>
import { onMounted, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import BrandLogo from '../components/BrandLogo.vue'
import { getAuthToken } from '../services/auth'
import { mrApi } from '../services/mr'

const route = useRoute()
const request = ref(null)
const isLoading = ref(true)
const errorMessage = ref('')

function unpackRequest(payload) {
  return payload?.data?.data || payload?.data || payload?.mr || payload
}

async function loadRequest() {
  isLoading.value = true
  errorMessage.value = ''

  try {
    request.value = unpackRequest(await mrApi.view(getAuthToken(), route.params.mr))
  } catch (error) {
    errorMessage.value = error.message || 'Unable to load this material request.'
  } finally {
    isLoading.value = false
  }
}

onMounted(loadRequest)
</script>

<template>
  <main class="mr-detail-page">
    <header class="mr-detail-header">
      <BrandLogo />
      <RouterLink :to="{ name: 'dashboard' }">← Back to dashboard</RouterLink>
    </header>

    <section class="mr-detail-content" aria-live="polite">
      <p v-if="isLoading" class="mr-load-state">Loading request…</p>
      <p v-else-if="errorMessage" class="mr-load-error" role="alert">{{ errorMessage }}</p>
      <article v-else-if="request" class="mr-detail-card">
        <div class="mr-detail-top">
          <div>
            <p>Material request</p>
            <h1>#{{ request.number || request.id }}</h1>
          </div>
          <span class="mr-status">{{ request.status || 'processing' }}</span>
        </div>

        <div v-if="request.image" class="mr-detail-image">
          <img :src="request.image" :alt="`Image for request ${request.number || request.id}`" />
        </div>

        <dl class="mr-detail-grid">
          <div>
            <dt>Quantity</dt>
            <dd>{{ request.quantity }} {{ request.unit }}</dd>
          </div>
          <div>
            <dt>Requester</dt>
            <dd>{{ request.requester?.name || request.requester || '—' }}</dd>
          </div>
          <div class="mr-detail-description">
            <dt>Description</dt>
            <dd>{{ request.description || 'No description provided.' }}</dd>
          </div>
        </dl>
      </article>
    </section>
  </main>
</template>
