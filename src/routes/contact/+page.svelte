<script lang="ts">
	import { t } from '$lib/i18n';
	import { onMount } from 'svelte';
	import { initForm } from '@formspree/ajax';
	import Seo from '$lib/Seo.svelte';

	let formEl: HTMLFormElement;
	let sending = $state(false);
	let topic = $state('');

	onMount(() => {
		// The Educator page CTA links here with ?topic=lessons.
		if (new URLSearchParams(location.search).get('topic') === 'lessons') topic = 'Lessons';

		const handle = initForm({
			formElement: formEl,
			formId: 'mdarjleg',
			useDefaultStyles: false,
			onSubmit: () => (sending = true),
			onSuccess: () => (sending = false),
			onError: () => (sending = false),
			onFailure: () => (sending = false),
		});

		return () => handle.destroy();
	});
</script>

<Seo title={$t.meta.contact} />

<main>
	<div class="content">
		<h1>{$t.contactMe}</h1>

		<div class="socials">
			<a href="https://instagram.com/tingzhen0518" target="_blank" rel="noopener">
				<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
					<rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
					<circle cx="12" cy="12" r="4"/>
					<circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
				</svg>
				<span>@tingzhen0518</span>
			</a>
			<a href="mailto:tingcellostudio@gmail.com">
				<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
					<rect x="2" y="4" width="20" height="16" rx="2"/>
					<polyline points="2,4 12,13 22,4"/>
				</svg>
				<span>tingcellostudio@gmail.com</span>
			</a>
		</div>

		<form bind:this={formEl} action="https://formspree.io/f/mdarjleg" method="POST" class="contact-form">
			<input type="hidden" name="_subject" value="Website inquiry: {topic || 'General'}" />

			<label for="name">{$t.formName}</label>
			<input type="text" id="name" name="name" autocomplete="name" placeholder={$t.formNamePlaceholder} />

			<label for="email">{$t.formEmail}</label>
			<input type="email" id="email" name="email" autocomplete="email" placeholder={$t.formEmailPlaceholder} required />

			<fieldset>
				<legend>{$t.formTopic}</legend>
				<div class="chips">
					{#each $t.formTopics as o}
						<label class="chip">
							<input type="radio" name="topic" value={o.value} bind:group={topic} required />
							<span>{o.label}</span>
						</label>
					{/each}
				</div>
			</fieldset>

			{#if topic === 'Lessons'}
				<div class="lesson-fields">
					{#each [
						{ name: 'student', legend: $t.formStudent, options: $t.formStudents },
						{ name: 'level', legend: $t.formLevel, options: $t.formLevels },
						{ name: 'format', legend: $t.formFormat, options: $t.formFormats },
					] as group}
						<fieldset>
							<legend>{group.legend}</legend>
							<div class="chips">
								{#each group.options as o}
									<label class="chip">
										<input type="radio" name={group.name} value={o.value} />
										<span>{o.label}</span>
									</label>
								{/each}
							</div>
						</fieldset>
					{/each}
				</div>
			{/if}

			<label for="message">{$t.formMessage}</label>
			<textarea id="message" name="message" rows="5" placeholder={$t.formMessagePlaceholder} required></textarea>

			<button type="submit" data-fs-submit-btn aria-busy={sending}>
				{sending ? $t.formSending : $t.formSend}
			</button>

			<div role="status" aria-live="polite">
				<p data-fs-success>{$t.formSuccess}</p>
				<p data-fs-error>{$t.formError}</p>
			</div>
		</form>
	</div>
</main>

<style>
	main {
		min-height: 100dvh;
		display: flex;
		align-items: center;
		justify-content: center;
		padding: 5rem 1.5rem 2rem;
	}

	.content {
		display: flex;
		flex-direction: column;
		gap: 2rem;
		max-width: 420px;
		width: 100%;
	}

	h1 {
		font-size: 2.4rem;
		color: var(--accent);
		margin: 0;
	}

	.socials {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
	}

	.socials a {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		text-decoration: none;
		color: var(--accent);
		font-size: 0.95rem;
		letter-spacing: 0.03em;
		transition: color 0.2s;
	}

	.socials a:hover {
		color: var(--accent-soft);
	}

	.contact-form {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		margin-top: 0.5rem;
	}

	.contact-form label {
		font-size: 0.85rem;
		letter-spacing: 0.03em;
		color: var(--accent);
		margin-top: 0.75rem;
	}

	.contact-form fieldset {
		border: none;
		margin-top: 0.75rem;
	}

	.contact-form legend {
		font-size: 0.85rem;
		letter-spacing: 0.03em;
		color: var(--accent);
		margin-bottom: 0.5rem;
	}

	.lesson-fields {
		display: flex;
		flex-direction: column;
		padding-left: 0.9rem;
		border-left: 1px solid var(--color-4);
		animation: fields-in 0.35s cubic-bezier(0.16, 1, 0.3, 1) both;
	}

	@keyframes fields-in {
		from {
			opacity: 0;
			transform: translateY(-4px);
		}
	}

	/* Radio choices as tappable pills; the native input stays for a11y. */
	.chips {
		display: flex;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.chip {
		position: relative;
		margin: 0 !important;
	}

	.chip input {
		position: absolute;
		opacity: 0;
		inset: 0;
		margin: 0;
		cursor: pointer;
	}

	.chip span {
		display: inline-flex;
		align-items: center;
		min-height: 40px;
		padding: 0 1rem;
		border: 1px solid var(--color-3);
		border-radius: 999px;
		background: var(--surface);
		font-size: 0.95rem;
		color: var(--text-soft);
		transition: background 0.2s, border-color 0.2s, color 0.2s;
	}

	.chip:hover span {
		border-color: var(--color-1);
	}

	.chip input:checked + span {
		background: var(--accent);
		border-color: var(--accent);
		color: var(--surface);
	}

	.chip input:focus-visible + span {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}

	@media (prefers-reduced-motion: reduce) {
		.lesson-fields {
			animation: none;
		}
	}

	.contact-form input:not([type='radio']),
	.contact-form textarea {
		font-family: inherit;
		font-size: 1rem;
		padding: 0.6rem 0.75rem;
		border: 1px solid var(--color-3);
		border-radius: 8px;
		background: var(--surface);
		color: var(--text);
		resize: vertical;
	}

	.contact-form input:not([type='radio']):focus-visible,
	.contact-form textarea:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 1px;
		border-color: var(--accent);
		border-radius: 8px;
	}

	.contact-form ::placeholder {
		color: var(--placeholder);
		opacity: 1;
	}

	.contact-form button {
		margin-top: 1rem;
		align-self: flex-start;
		min-height: 44px;
		padding: 0.65rem 1.75rem;
		border: 1px solid var(--color-3);
		border-radius: 999px;
		background: var(--color-5);
		color: var(--accent);
		font-family: inherit;
		font-size: 0.95rem;
		letter-spacing: 0.03em;
		cursor: pointer;
		transition: background 0.2s, color 0.2s;
	}

	.contact-form button:hover:not(:disabled) {
		background: var(--color-4);
	}

	.contact-form button:disabled {
		cursor: progress;
		opacity: 0.7;
	}

	.contact-form button:focus-visible {
		border-radius: 999px;
	}

	.contact-form [data-fs-success],
	.contact-form [data-fs-error] {
		margin-top: 0.5rem;
		font-size: 0.9rem;
	}

	.contact-form [data-fs-success]:not([data-fs-active]),
	.contact-form [data-fs-error]:not([data-fs-active]) {
		display: none;
	}

	.contact-form [data-fs-success] {
		color: var(--accent);
	}

	.contact-form [data-fs-error] {
		color: var(--error);
	}

	@media (min-width: 768px) {
		.content {
			max-width: 520px;
			gap: 2.5rem;
			padding: 3rem 3.5rem;
			background: var(--surface);
			border: 1px solid var(--color-3);
			border-radius: 16px;
			box-shadow: var(--shadow);
		}

		h1 {
			font-size: 3rem;
		}

		.socials {
			gap: 1.5rem;
		}

		.socials a {
			font-size: 1.1rem;
		}

		.contact-form {
			gap: 0.75rem;
		}

		.contact-form label,
		.contact-form legend {
			font-size: 0.95rem;
		}

		.contact-form input:not([type='radio']),
		.contact-form textarea {
			font-size: 1.1rem;
			padding: 0.75rem 0.9rem;
		}

		.contact-form button {
			font-size: 1.05rem;
			padding: 0.8rem 2.25rem;
		}

		.contact-form [data-fs-success],
		.contact-form [data-fs-error] {
			font-size: 1rem;
		}
	}
</style>
