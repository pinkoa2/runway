<script lang="ts">
	import { t } from '$lib/i18n';
	import { onMount, tick } from 'svelte';
	import { initForm } from '@formspree/ajax';
	import Seo from '$lib/Seo.svelte';

	let formEl: HTMLFormElement;
	let sentHeading = $state<HTMLHeadingElement>();
	let sending = $state(false);
	let sent = $state(false);
	let topic = $state('');

	onMount(() => {
		// The Educator page CTA links here with ?topic=lessons.
		if (new URLSearchParams(location.search).get('topic') === 'lessons') topic = 'Lessons';

		const handle = initForm({
			formElement: formEl,
			formId: 'mdarjleg',
			useDefaultStyles: false,
			// Svelte owns the button's label and disabled state; the library's
			// defaults rewrite its textContent, which detaches the reactive text.
			disable: () => {},
			enable: () => {},
			onSubmit: () => (sending = true),
			onSuccess: async () => {
				sending = false;
				formEl.reset();
				topic = '';
				sent = true;
				await tick();
				sentHeading?.focus();
			},
			onError: () => (sending = false),
			onFailure: () => (sending = false),
		});

		return () => handle.destroy();
	});

	async function writeAgain() {
		sent = false;
		await tick();
		formEl.querySelector<HTMLInputElement>('#name')?.focus();
	}
</script>

<Seo title={$t.meta.contact} />

<main>
	<header class="lead">
		<h1>{$t.contactMe}</h1>
		<p class="intro">{$t.contactIntro}</p>
		{#if !sent}<p class="next">{$t.contactNext}</p>{/if}
	</header>

	<div class="form-area">
		{#if sent}
			<div class="sent" role="status">
				<h2 bind:this={sentHeading} tabindex="-1">{$t.formSentTitle}</h2>
				<svg class="flourish" aria-hidden="true" viewBox="0 0 120 16" width="120" height="16">
					<path d="M2 9c10-8 18 6 28 0s18-8 28 0 18 6 28 0 18-7 32-1" />
				</svg>
				<p>{$t.formSentBody}</p>
				<button type="button" class="again" onclick={writeAgain}>{$t.formSendAnother}</button>
			</div>
		{/if}

		<form bind:this={formEl} action="https://formspree.io/f/mdarjleg" method="POST" hidden={sent}>
			<input type="hidden" name="_subject" value="Website inquiry: {topic || 'General'}" />

			<div class="field">
				<label for="name">{$t.formName} <span class="optional">({$t.formOptional})</span></label>
				<input type="text" id="name" name="name" autocomplete="name" data-fs-field />
			</div>

			<div class="field">
				<label for="email">{$t.formEmail}</label>
				<input type="email" id="email" name="email" autocomplete="email" inputmode="email" placeholder={$t.formEmailPlaceholder} required data-fs-field />
			</div>

			<fieldset class="field">
				<legend>{$t.formTopic}</legend>
				<div class="topics">
					{#each $t.formTopics as o}
						<label class="topic">
							<input type="radio" name="topic" value={o.value} bind:group={topic} required />
							<span class="topic-face">
								<span class="dot" aria-hidden="true"></span>
								{o.label}
							</span>
						</label>
					{/each}
				</div>
			</fieldset>

			{#if topic === 'Lessons'}
				<div class="lesson-fields">
					<p class="lesson-note">{$t.formLessonDetails}</p>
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

			<div class="field">
				<label for="message">{$t.formMessage}</label>
				<textarea id="message" name="message" rows="5" placeholder={$t.formMessagePlaceholder} required data-fs-field></textarea>
			</div>

			<button type="submit" class="btn btn-primary send" data-fs-submit-btn disabled={sending} aria-busy={sending}>
				{sending ? $t.formSending : $t.formSend}
			</button>

			<p class="form-error" role="alert" data-fs-error>{$t.formError}</p>
		</form>
	</div>

	<section class="direct" aria-labelledby="direct-heading">
		<span class="strings" aria-hidden="true"></span>
		<h2 id="direct-heading">{$t.contactDirect}</h2>
		<ul>
			<li>
				<a href="mailto:tingcellostudio@gmail.com">
					<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
						<rect x="2" y="4" width="20" height="16" rx="2" />
						<polyline points="2,4 12,13 22,4" />
					</svg>
					<span>tingcellostudio@gmail.com</span>
				</a>
			</li>
			<li>
				<a href="https://instagram.com/tingzhen0518" target="_blank" rel="noopener">
					<svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24">
						<rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
						<circle cx="12" cy="12" r="4" />
						<circle class="fill" cx="17.5" cy="6.5" r="0.5" />
					</svg>
					<span>@tingzhen0518</span>
				</a>
			</li>
		</ul>
	</section>
</main>

<style>
	/* Phone: intro, form, then the direct channels as a quiet alternative. */
	main {
		display: grid;
		grid-template-areas: 'lead' 'form' 'direct';
		row-gap: 2.5rem;
		max-width: 560px;
		margin: 0 auto;
		padding: 6rem 1.5rem 3.5rem;
	}

	/* --- Lead --- */
	.lead {
		grid-area: lead;
	}

	h1 {
		font-size: clamp(2.6rem, 11vw, 3.1rem);
		color: var(--accent);
	}

	.intro {
		margin-top: 1.25rem;
		font-size: 1.05rem;
		line-height: 1.7;
		color: var(--text-soft);
		max-width: 32em;
		text-wrap: pretty;
	}

	.next {
		margin-top: 0.75rem;
		font-size: 1rem;
		line-height: 1.6;
		color: var(--accent-soft);
	}

	/* --- Form --- */
	.form-area {
		grid-area: form;
	}

	form {
		display: flex;
		flex-direction: column;
		gap: 1.6rem;
	}

	form[hidden] {
		display: none;
	}

	.field {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		border: none;
		min-width: 0;
	}

	label,
	legend {
		font-size: 0.95rem;
		letter-spacing: 0.02em;
		color: var(--accent);
	}

	legend {
		margin-bottom: 0.6rem;
	}

	.optional {
		color: var(--accent-soft);
		font-style: italic;
	}

	input:not([type='radio']),
	textarea {
		font-family: inherit;
		font-size: 1.05rem;
		padding: 0.75rem 0.9rem;
		/* Field edges need 3:1 against the white fill (WCAG 1.4.11): --color-1 is 3.7:1. */
		border: 1px solid var(--color-1);
		border-radius: 10px;
		background: var(--surface);
		color: var(--text);
		transition: border-color 0.2s;
	}

	textarea {
		resize: vertical;
		min-height: 8.5rem;
		line-height: 1.6;
	}

	input:not([type='radio']):hover,
	textarea:hover {
		border-color: var(--accent-soft);
	}

	input:not([type='radio']):focus-visible,
	textarea:focus-visible {
		outline: 2px solid var(--accent);
		outline-offset: 1px;
		border-color: var(--accent);
		border-radius: 10px;
	}

	/* Set at runtime by Formspree on fields the server rejects. */
	:global(form [aria-invalid='true']) {
		border-color: var(--error) !important;
	}

	::placeholder {
		color: var(--placeholder);
		opacity: 1;
	}

	/* Topic: full-width rows, the page's one real decision. Native radio stays for a11y. */
	.topics {
		display: flex;
		flex-direction: column;
		gap: 0.6rem;
	}

	.topic,
	.chip {
		position: relative;
		display: block;
	}

	.topic input,
	.chip input {
		position: absolute;
		inset: 0;
		opacity: 0;
		margin: 0;
		cursor: pointer;
	}

	.topic-face {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		min-height: 52px;
		padding: 0.6rem 1rem;
		border: 1px solid var(--color-1);
		border-radius: 12px;
		background: var(--surface);
		font-size: 1.05rem;
		color: var(--text-soft);
		transition: border-color 0.2s, box-shadow 0.2s, color 0.2s;
	}

	.dot {
		flex-shrink: 0;
		width: 18px;
		height: 18px;
		border: 1.5px solid var(--color-1);
		border-radius: 50%;
		display: grid;
		place-items: center;
		transition: border-color 0.2s;
	}

	.dot::after {
		content: '';
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background: var(--accent);
		transform: scale(0);
		transition: transform 0.25s cubic-bezier(0.16, 1, 0.3, 1);
	}

	.topic:hover .topic-face {
		border-color: var(--accent-soft);
	}

	.topic input:checked + .topic-face {
		border-color: var(--accent);
		box-shadow: inset 0 0 0 1px var(--accent);
		color: var(--accent);
	}

	.topic input:checked + .topic-face .dot {
		border-color: var(--accent);
	}

	.topic input:checked + .topic-face .dot::after {
		transform: scale(1);
	}

	.topic input:focus-visible + .topic-face,
	.chip input:focus-visible + span {
		outline: 2px solid var(--accent);
		outline-offset: 2px;
	}

	/* Lesson follow-ups: short answers, so compact pills. */
	.lesson-fields {
		display: flex;
		flex-direction: column;
		gap: 1.25rem;
		margin-top: -0.4rem;
		padding-left: 1rem;
		border-left: 1px solid var(--color-3);
		animation: fields-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) both;
	}

	@keyframes fields-in {
		from {
			opacity: 0;
			transform: translateY(-6px);
		}
	}

	.lesson-note {
		font-size: 0.95rem;
		line-height: 1.55;
		font-style: italic;
		color: var(--accent-soft);
	}

	.lesson-fields fieldset {
		border: none;
		min-width: 0;
	}

	/* Every group has three answers: an even row of three, so a long label wraps
	   inside its own segment instead of pushing the last one onto a line alone. */
	.chips {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 0.5rem;
	}

	.chip span {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
		min-height: 48px;
		padding: 0.4rem 0.6rem;
		border: 1px solid var(--color-1);
		border-radius: 12px;
		text-align: center;
		line-height: 1.25;
		text-wrap: balance;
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

	/* Send: the filled primary, full width under the thumb on phones. */
	.send {
		margin-top: 0.4rem;
		width: 100%;
		font-family: inherit;
		cursor: pointer;
	}

	.send:disabled {
		cursor: progress;
		opacity: 0.75;
	}

	.form-error {
		font-size: 0.95rem;
		line-height: 1.55;
		color: var(--error);
	}

	.form-error:not([data-fs-active]) {
		display: none;
	}

	/* --- Sent: the form gives way to a thank-you --- */
	.sent {
		padding: 2.5rem 0 1rem;
	}

	.sent h2 {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 500;
		font-size: 2.4rem;
		line-height: 1.1;
		color: var(--accent);
	}

	.sent h2:focus {
		outline: none;
	}

	.flourish {
		display: block;
		margin-top: 0.75rem;
		fill: none;
		stroke: var(--color-2);
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-dasharray: 140;
		stroke-dashoffset: 140;
		animation: draw 1.1s 0.15s cubic-bezier(0.65, 0, 0.35, 1) forwards;
	}

	@keyframes draw {
		to {
			stroke-dashoffset: 0;
		}
	}

	.sent p {
		margin-top: 1.25rem;
		font-size: 1.05rem;
		line-height: 1.7;
		color: var(--text-soft);
		max-width: 30em;
	}

	.again {
		margin-top: 1.25rem;
		min-height: 44px;
		padding: 0;
		border: none;
		background: none;
		font-family: inherit;
		font-size: 1rem;
		letter-spacing: 0.03em;
		color: var(--accent);
		text-decoration: underline;
		text-decoration-color: var(--color-3);
		text-underline-offset: 0.2em;
		cursor: pointer;
		transition: text-decoration-color 0.2s;
	}

	.again:hover {
		text-decoration-color: var(--accent);
	}

	/* --- Direct channels --- */
	.direct {
		grid-area: direct;
	}

	/* The same strings divider the rest of the site uses to mark a turn. */
	.direct .strings {
		margin-bottom: 1.75rem;
	}

	.direct h2 {
		font-family: var(--font-display);
		font-style: italic;
		font-weight: 500;
		font-size: 1.5rem;
		line-height: 1.2;
		color: var(--accent);
	}

	.direct ul {
		list-style: none;
		margin-top: 0.75rem;
	}

	.direct a {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		min-height: 44px;
		font-size: 1rem;
		letter-spacing: 0.02em;
		color: var(--accent);
		text-decoration: underline;
		text-decoration-color: transparent;
		transition: text-decoration-color 0.2s;
		overflow-wrap: anywhere;
	}

	.direct a:hover {
		text-decoration-color: var(--color-2);
	}

	.direct svg {
		flex-shrink: 0;
		fill: none;
		stroke: currentColor;
		stroke-width: 1.6;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.direct svg .fill {
		fill: currentColor;
		stroke: none;
	}

	@media (prefers-reduced-motion: reduce) {
		.lesson-fields {
			animation: none;
		}

		.flourish {
			animation: none;
			stroke-dashoffset: 0;
		}

		.dot::after {
			transition: none;
		}
	}

	/* --- Desktop: the lead and direct channels hold the left; the form takes the right. --- */
	@media (min-width: 960px) {
		main {
			max-width: 1160px;
			grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
			grid-template-rows: auto 1fr;
			grid-template-areas:
				'lead form'
				'direct form';
			column-gap: clamp(4rem, 8vw, 8rem);
			row-gap: 3rem;
			padding: 9rem 3rem 6rem;
		}

		h1 {
			font-size: clamp(3.5rem, 5.2vw, 4.75rem);
		}

		.intro {
			margin-top: 1.75rem;
			font-size: 1.1rem;
		}

		.direct {
			align-self: start;
		}

		.form-area {
			padding-top: 0.6rem;
		}

		.send {
			width: auto;
			align-self: flex-start;
			padding-left: 2.75rem;
			padding-right: 2.75rem;
		}

		.sent {
			padding-top: 0.5rem;
		}

		.sent h2 {
			font-size: 3rem;
		}
	}
</style>
