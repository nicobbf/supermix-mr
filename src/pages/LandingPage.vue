<script setup>
import BaseButton from '../components/BaseButton.vue'
import BrandLogo from '../components/BrandLogo.vue'

const todayLabel = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
}).format(new Date()).toUpperCase()
</script>

<template>
  <main class="landing-page mx-auto w-[calc(100%-96px)] max-w-[1240px] bg-paper text-ink max-[900px]:w-[calc(100%-54px)] max-[680px]:w-[calc(100%-36px)] max-[380px]:w-[calc(100%-28px)]">
    <header class="landing-header flex h-[91px] items-center justify-between border-b border-[#e9ece5] max-[680px]:h-[72px]">
      <BrandLogo />
      <nav class="landing-nav flex items-center gap-[38px] max-[680px]:gap-[17px] max-[380px]:gap-[11px]" aria-label="Main navigation">
        <a href="#how-it-works">How it works</a>
        <BaseButton to="/login" variant="outline" size="small">Sign in</BaseButton>
      </nav>
    </header>

    <section class="landing-hero relative grid min-h-[568px] grid-cols-[.94fr_1.06fr] items-center py-[55px] pb-16 max-[900px]:min-h-[520px] max-[900px]:grid-cols-[.9fr_1.1fr] max-[680px]:flex max-[680px]:flex-col max-[680px]:items-stretch max-[680px]:py-[58px] max-[680px]:pb-[37px]">
      <div class="hero-copy relative z-[2] pl-[31px] max-[900px]:pl-2 max-[680px]:p-0">
        <div class="hero-kicker"><span class="kicker-mark">✳</span> LESS SCATTER. MORE FLOW.</div>
        <h1>Make work<br />feel <span>in sync.</span></h1>
        <p class="hero-description">Bring your work into one clear view. Supermix helps your team find its rhythm and keep the important things moving.</p>
        <div class="hero-actions mt-[27px] flex items-center gap-[25px] max-[680px]:mt-[22px] max-[680px]:gap-[19px]">
          <BaseButton to="/login">Get started <span aria-hidden="true">→</span></BaseButton>
          <a class="text-link" href="#how-it-works">See how it works <span aria-hidden="true">↓</span></a>
        </div>
        <div class="hero-note"><span class="avatar-stack"><i>J</i><i>M</i><i>A</i></span><span>A calmer way to get things done</span></div>
      </div>

      <div class="hero-art" aria-label="A preview of the Supermix workspace">
        <div class="art-glow"></div>
        <div class="art-sun"></div>
        <div class="floating-note note-top"><span class="note-check">✓</span><span><b>Nice progress</b><small>Everything is moving</small></span></div>
        <div class="floating-note note-bottom"><span class="note-avatar">J</span><span><b>Jordan</b><small>just wrapped a task</small></span><span class="note-time">now</span></div>
        <div class="mock-window">
          <div class="mock-top"><div class="mock-brand"><span class="brand-mark brand-mark-small"><i></i><i></i><i></i></span>supermix</div><div class="mock-user">J</div></div>
          <div class="mock-body">
            <div class="mock-greeting"><div><span>{{ todayLabel }}</span><b>Your day,<br />in good shape.</b></div><div class="mock-weather">☼ <small>clear skies</small></div></div>
            <div class="mock-stat-row"><div><span>IN MOTION</span><b>08</b><i class="mock-meter"><em></em></i></div><div><span>DONE THIS WEEK</span><b>16</b><i class="mock-lines"><em></em><em></em><em></em></i></div></div>
            <div class="mock-list-title"><span>UP NEXT</span><span>View all <b>↗</b></span></div>
            <div class="mock-task"><span class="task-box"></span><span>Review new requests</span><span class="task-pill pill-lilac">Today</span></div>
            <div class="mock-task"><span class="task-box task-box-checked">✓</span><span class="task-done">Send the weekly update</span><span class="task-pill pill-green">Done</span></div>
            <div class="mock-task"><span class="task-box"></span><span>Team check-in</span><span class="task-pill pill-peach">2:30</span></div>
          </div>
        </div>
        <div class="art-stamp"><span>GOOD<br />THINGS<br />IN MOTION</span><b>↗</b></div>
      </div>
      <div class="hero-side-label">A LITTLE MORE CLARITY, EVERY DAY <span></span></div>
    </section>

    <section id="how-it-works" class="landing-bottom grid min-h-[164px] grid-cols-[1.2fr_1px_1fr_43px] items-center gap-[45px] border-y border-[#e7eae2] px-[31px] py-[25px] max-[900px]:grid-cols-[1.1fr_1px_1fr_40px] max-[900px]:gap-[25px] max-[900px]:px-2 max-[680px]:grid-cols-[1fr_42px] max-[680px]:gap-x-5 max-[680px]:gap-y-[15px] max-[680px]:px-0 max-[680px]:py-6">
      <div class="bottom-intro"><span class="eyebrow">A CLEARER WAY FORWARD</span><h2>Less time untangling.<br /><span>More time moving.</span></h2></div>
      <div class="bottom-divider"></div>
      <p>Bring the day into focus, keep track of what matters, and make room for your team to do its best work.</p>
      <BaseButton to="/login" variant="circle" size="round" class="transition-transform hover:rotate-45" aria-label="Sign in to Supermix">↗</BaseButton>
    </section>
    <footer class="landing-footer flex h-[57px] items-center justify-between text-[9px] text-[#9ba39b] max-[680px]:h-12 max-[680px]:text-[8px]"><span>© 2026 Supermix</span><span>Keep your rhythm <b>✳</b></span></footer>
  </main>
</template>
