<script setup>
	import { ref } from "vue";
	import { useRoute, useRouter } from "vue-router";
	import BaseButton from "../components/BaseButton.vue";
	import BrandLogo from "../components/BrandLogo.vue";
	import { setAuthToken, authApi } from "../services/auth";

	const router = useRouter();
	const route = useRoute();
	const email = ref("");
	const password = ref("");
	const loginError = ref("");
	const isSubmitting = ref(false);
	const currentYear = new Date().getFullYear();

	async function signIn() {
		loginError.value = "";
		isSubmitting.value = true;

		try {
			const result = await authApi.login(email.value.trim(), password.value);
			const token = result?.data?.token;

			if (!token)
				throw new Error("The API did not return an authentication token.");

			setAuthToken(token);
			const redirect = route.query.redirect;
			const destination =
				typeof redirect === "string" &&
				redirect.startsWith("/") &&
				!redirect.startsWith("//")
					? redirect
					: { name: "dashboard" };

			await router.replace(destination);
		} catch (error) {
			loginError.value =
				error.message || "Unable to sign in. Please try again.";
		} finally {
			isSubmitting.value = false;
		}
	}
</script>

<template>
	<main
		class="auth-page grid min-h-screen grid-cols-[minmax(360px,.88fr)_1.12fr] bg-white text-ink max-[680px]:block"
	>
		<section
			class="auth-story"
			aria-label="Welcome to Supermix"
		>
			<BrandLogo light />
			<div class="auth-story-copy">
				<span class="eyebrow eyebrow-light">YOUR WORK, IN RHYTHM</span>
				<h1>Good work starts with a little more clarity.</h1>
				<p>
					One calm place to keep your day, your team, and your next move in
					sync.
				</p>
			</div>
			<div class="auth-story-foot">
				<span class="status-dot"></span> A clearer day starts here
			</div>
			<img
				class="auth-story-image"
				src="/img/core-img/about1.png"
				alt="Construction team reviewing a project"
			/>
			<div class="story-orbit orbit-one"></div>
			<div class="story-orbit orbit-two"></div>
		</section>

		<section class="auth-form-wrap">
			<RouterLink
				class="back-link"
				to="/"
				><span aria-hidden="true">←</span> Back to home</RouterLink
			>
			<div class="auth-form-card w-full max-w-[370px]">
				<span class="eyebrow">WELCOME BACK</span>
				<h1>Sign in to Supermix</h1>
				<p class="form-intro">Pick up right where you left off.</p>

				<form
					class="login-form mt-8 flex flex-col"
					@submit.prevent="signIn"
				>
					<label for="email">Email address</label>
					<input
						id="email"
						v-model="email"
						type="email"
						placeholder="you@company.com"
						required
						:disabled="isSubmitting"
					/>

					<label for="password">Password</label>
					<input
						id="password"
						v-model="password"
						type="password"
						placeholder="Enter your password"
						required
						:disabled="isSubmitting"
					/>

					<p
						v-if="loginError"
						class="form-error"
						role="alert"
					>
						{{ loginError }}
					</p>
					<BaseButton
						class="mt-0.5 w-full"
						type="submit"
						:disabled="isSubmitting"
						:aria-busy="isSubmitting"
					>
						{{ isSubmitting ? "Signing in…" : "Sign in" }}
						<span aria-hidden="true">→</span>
					</BaseButton>
				</form>
				<p class="auth-footnote">Your workspace is waiting for you.</p>
			</div>
			<p class="auth-legal">© {{ currentYear }} Supermix</p>
		</section>
	</main>
</template>
