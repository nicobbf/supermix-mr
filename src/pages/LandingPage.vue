<script setup>
import BaseButton from '../components/BaseButton.vue'
import BrandLogo from '../components/BrandLogo.vue'
</script>

<template>
  <main class="landing-shell">
    <div class="landing-shade" aria-hidden="true"></div>

    <header class="landing-header-redesign">
      <BrandLogo light />
      <nav class="landing-nav-redesign" aria-label="Main navigation">
        <a href="#how-it-works">How it works</a>
        <BaseButton to="/login" variant="outline" size="small">Sign in</BaseButton>
      </nav>
    </header>

    <section class="landing-hero-redesign">
      <div class="hero-copy-redesign">
        <p class="hero-kicker-redesign"><span></span> Built for work in motion</p>
        <h1>Make work<br /><em>feel in sync.</em></h1>
        <p class="hero-description-redesign">One clear place for your team, your requests, and the work that keeps every project moving.</p>
        <div class="hero-actions-redesign">
          <BaseButton to="/login">Get started <span aria-hidden="true">→</span></BaseButton>
          <a href="#how-it-works">Explore the workflow <span aria-hidden="true">↓</span></a>
        </div>
      </div>

      <aside class="work-status-card" aria-label="Current workspace status">
        <div class="status-card-top">
          <span>Worksite overview</span>
          <strong>LIVE</strong>
        </div>
        <div class="status-metric"><strong>24</strong><span>active tasks</span></div>
        <div class="status-progress"><i></i><i></i><i></i><i></i><i></i></div>
        <p><span></span> Everything is moving</p>
      </aside>
    </section>

    <section id="how-it-works" class="landing-bottom-redesign">
      <div>
        <span class="bottom-label">01 / THE WORKFLOW</span>
        <h2>Less untangling.<br />More momentum.</h2>
      </div>
      <p>Bring priorities into focus, keep updates visible, and give every team member a calmer way forward.</p>
      <BaseButton to="/login" variant="circle" size="round" aria-label="Sign in to Supermix">↗</BaseButton>
    </section>

    <footer class="landing-footer-redesign"><span>© 2026 Supermix</span><span>Keep your rhythm <b>✳</b></span></footer>
  </main>
</template>
