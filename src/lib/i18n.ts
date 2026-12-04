import { writable, derived } from 'svelte/store';

export type Lang = 'en' | 'zh';

// Mandarin is the default: pages prerender in it (for search, link previews, and
// families in Taiwan), and it's the fallback when the browser prefers neither language.
export const lang = writable<Lang>('zh');

const STORAGE_KEY = 'lang';

/**
 * Restore the visitor's language after hydration: a saved choice wins,
 * otherwise follow the browser's first preference we support (zh-* → Mandarin,
 * en-* → English; anything else falls back to Mandarin). Then persist
 * every change. Pages are prerendered in Mandarin, so this must run client-side.
 */
export function initLang() {
	let initial: Lang | null = null;
	try {
		const saved = localStorage.getItem(STORAGE_KEY);
		if (saved === 'en' || saved === 'zh') initial = saved;
	} catch {
		/* storage blocked (private mode) — fall through to browser language */
	}
	if (!initial) {
		const preferred = (navigator.languages ?? [navigator.language]).find((l) => /^(zh|en)\b/i.test(l));
		initial = preferred?.toLowerCase().startsWith('en') ? 'en' : 'zh';
	}
	lang.set(initial);

	// Only persist explicit changes (skip the immediate call for the initial value),
	// so a browser-detected language keeps following the browser.
	let first = true;
	return lang.subscribe((l) => {
		if (first) return void (first = false);
		try {
			localStorage.setItem(STORAGE_KEY, l);
		} catch {
			/* ignore */
		}
	});
}

const translations = {
	en: {
		name: 'Ting-Chen Chen',
		title: 'Cellist',
		intro: 'Ting-Chen Chen is a cellist and interdisciplinary artist whose work spans solo and chamber performance, studio recording, and cross-genre collaborations. Passionate about artistic innovation, she creates projects that connect music, culture, and storytelling while inspiring audiences through both performance and education.',
		home: 'Home',
		homeLessons: 'Cello lessons',
		homeLessonsLink: 'Explore lessons',
		aboutMe: 'About Me',
		educator: 'Educator',
		contactMe: 'Contact Me',
		formEmail: 'Email',
		formEmailPlaceholder: 'your@email.com',
		formMessage: 'Message',
		formMessagePlaceholder: 'Say hello...',
		formName: 'Name',
		formOptional: 'optional',
		contactIntro: "Whether you're looking for cello lessons, planning a performance, or simply want to say hello, I'd love to hear from you.",
		contactNext: "Leave a note here and I'll write back by email.",
		contactDirect: 'Or write to me directly',
		formLessonDetails: 'A few details help me prepare (all optional).',
		formTopic: 'What is this about?',
		formTopics: [
			{ value: 'Lessons', label: 'Cello lessons' },
			{ value: 'Performance', label: 'Performance or collaboration' },
			{ value: 'Other', label: 'Something else' },
		],
		formStudent: 'Who are the lessons for?',
		formStudents: [
			{ value: 'Child', label: 'A child' },
			{ value: 'Teen', label: 'A teenager' },
			{ value: 'Adult', label: 'An adult' },
		],
		formLevel: 'Current level',
		formLevels: [
			{ value: 'Beginner', label: 'New to cello' },
			{ value: 'Intermediate', label: 'Some experience' },
			{ value: 'Advanced', label: 'Advanced' },
		],
		formFormat: 'Lesson format',
		formFormats: [
			{ value: 'In person', label: 'In person' },
			{ value: 'Remote', label: 'Remote' },
			{ value: 'Either', label: 'Either is fine' },
		],
		formSend: 'Send',
		formSending: 'Sending...',
		formSentTitle: 'Thank you',
		formSentBody: "Your message is on its way. I'll write back to you by email.",
		formSendAnother: 'Send another message',
		formError: 'Something went wrong. Please try again or email me directly.',
		scanToVisit: 'Scan to visit',
		qrPrint: 'Print',
		qrTagline: 'Cellist · Cello lessons',
		share: 'Share this site',
		linkCopied: 'Link copied',
		qrCode: 'QR Code',
		qrAlt: 'QR code linking to tingcellostudio.org',
		portraitAlt: 'Ting-Chen Chen seated with her cello, bow in hand',
		menuOpen: 'Open menu',
		menuClose: 'Close menu',
		doodle: 'click me',
		notFoundTitle: 'Page not found',
		notFoundBody: "This page doesn't exist — it may have moved.",
		errorTitle: 'Something went wrong',
		errorBody: 'Please try again in a moment.',
		backHome: 'Back to home',
		footerSignoff: "Let's make music together.",
		aboutPlaceholder: 'More coming soon.',

		meta: {
			site: 'Ting-Chen Chen · Cellist',
			description: 'Ting-Chen Chen is a cellist and interdisciplinary artist offering performances, recordings, and cello lessons for all levels.',
			about: 'About Me',
			educator: 'Cello Lessons',
			educatorDescription: 'Private cello lessons and cello ensembles for beginners, advanced students, and adults — remote or in person.',
			contact: 'Contact',
			qr: 'QR Code',
		},

		edu: {
			headline: 'Music, woven into the fabric of life.',
			tagline: 'A space to listen, to discover, and to grow together through music.',
			heroLink: 'Ask about lessons',

			valuesHeading: 'Core Values',
			values: [
				{
					title: 'A Strong Foundation',
					short: 'Rooted in thoughtful technique, clear understanding, and a listening ear.',
					long: 'Every musical journey begins with a foundation. I help students build healthy technique, clear musical understanding, and confidence in their instrument—so they can let the cello truly sing.',
				},
				{
					title: 'Growing Through Music',
					short: 'Learning discipline, finding confidence, and becoming more fully ourselves.',
					long: 'Music teaches us more than how to play an instrument. Through practice, patience, and discovery, students learn discipline, build confidence, and grow into themselves.',
				},
				{
					title: 'Finding Your Voice',
					short: 'Listening deeply, imagining freely, and expressing what words cannot.',
					long: 'Music gives us a way to express what words cannot. I encourage students to listen deeply, imagine freely, and discover their own way of making music.',
				},
				{
					title: 'Joy in Making Music',
					short: 'Finding connection, fulfillment, and joy in the music we create.',
					long: 'There is something special about the moment we truly connect with the music we make. Whatever their goals, I hope students can find joy, connection, and a sense of fulfillment in playing the cello.',
				},
			],

			lessonsHeading: 'Lessons',
			lessonsIntro: 'I teach beginners, advanced students, and adults.',
			lessons: [
				{
					title: 'Private Cello Lessons',
					level: 'All levels · Remote or in person',
					lead: 'Lessons are tailored to each student and may include:',
					items: [
						'Posture & healthy technique',
						'Bow technique & tone production',
						'Intonation',
						'Scales & technical exercises',
						'Repertoire',
						'Sight-reading',
						'Music theory & ear training',
						'Performance preparation',
						'Effective practice strategies',
					],
				},
				{
					title: 'Cello Ensembles',
					level: 'For students with basic technique and sight-reading skills',
					lead: 'Explore the art of making music together through:',
					items: [
						'Ensemble skills',
						'Listening & collaboration',
						'Tone blending & balance',
						'Musical understanding',
						'Musical expression',
					],
				},
			],

			ctaHeading: 'Interested in lessons?',
			ctaBody: 'Get in touch to ask about availability or arrange a trial lesson.',
			ctaButton: 'Ask about a trial lesson',
		},
	},
	zh: {
		name: '陳婷辰',
		title: '大提琴演奏家',
		intro: '陳婷辰是一位大提琴家與跨領域藝術家，其創作涵蓋獨奏與室內樂演出、錄音室錄音及跨界合作。她熱衷於藝術創新，致力打造結合音樂、文化與故事的計畫，並透過演出與教育啟發聽眾。',
		home: '主頁',
		homeLessons: '大提琴課程',
		homeLessonsLink: '了解課程',
		aboutMe: '關於我',
		educator: '教學',
		contactMe: '聯繫我',
		formEmail: '電子郵件',
		formEmailPlaceholder: 'you@email.com',
		formMessage: '留言',
		formMessagePlaceholder: '想說的話...',
		formName: '姓名',
		formOptional: '選填',
		contactIntro: '無論是想了解大提琴課程、洽談演出合作，或只是想打聲招呼，都非常歡迎與我聯繫。',
		contactNext: '請在這裡留言，我會以電子郵件回覆您。',
		contactDirect: '也可以直接聯繫我',
		formLessonDetails: '以下資訊能幫助我先做準備（皆為選填）。',
		formTopic: '想詢問的內容',
		formTopics: [
			{ value: 'Lessons', label: '大提琴課程' },
			{ value: 'Performance', label: '演出或合作' },
			{ value: 'Other', label: '其他' },
		],
		formStudent: '上課的學生是？',
		formStudents: [
			{ value: 'Child', label: '兒童' },
			{ value: 'Teen', label: '青少年' },
			{ value: 'Adult', label: '成人' },
		],
		formLevel: '目前程度',
		formLevels: [
			{ value: 'Beginner', label: '從未學過' },
			{ value: 'Intermediate', label: '有一些基礎' },
			{ value: 'Advanced', label: '進階' },
		],
		formFormat: '上課方式',
		formFormats: [
			{ value: 'In person', label: '實體' },
			{ value: 'Remote', label: '線上' },
			{ value: 'Either', label: '都可以' },
		],
		formSend: '送出',
		formSending: '傳送中...',
		formSentTitle: '謝謝您的來信',
		formSentBody: '訊息已送出，我會以電子郵件回覆您。',
		formSendAnother: '再寄一則訊息',
		formError: '發生錯誤，請再試一次或直接寄信給我。',
		scanToVisit: '掃描造訪網站',
		qrPrint: '列印',
		qrTagline: '大提琴演奏家 · 大提琴課程',
		share: '分享網站',
		linkCopied: '已複製連結',
		qrCode: 'QR Code',
		qrAlt: '連結至 tingcellostudio.org 的 QR Code',
		portraitAlt: '陳婷辰手持琴弓，與大提琴合影',
		menuOpen: '開啟選單',
		menuClose: '關閉選單',
		doodle: '點我',
		notFoundTitle: '找不到頁面',
		notFoundBody: '這個頁面不存在，可能已經移動。',
		errorTitle: '發生錯誤',
		errorBody: '請稍後再試一次。',
		backHome: '回到主頁',
		footerSignoff: '一起來玩音樂吧。',
		aboutPlaceholder: '更多內容即將推出。',

		meta: {
			site: '陳婷辰 · 大提琴演奏家',
			description: '陳婷辰是一位大提琴家與跨領域藝術家，提供演出、錄音，以及各程度的大提琴課程。',
			about: '關於我',
			educator: '大提琴課程',
			educatorDescription: '為初學者、進階學生與成人開設的私人大提琴課與大提琴合奏，可線上或實體授課。',
			contact: '聯繫我',
			qr: 'QR Code',
		},

		edu: {
			headline: '音樂，交織於生活之中。',
			tagline: '在音樂裡聆聽、探索、玩樂，並一同成長。',
			heroLink: '詢問課程',

			valuesHeading: '核心價值',
			values: [
				{
					title: '扎實的基礎',
					short: '建立於扎實的技巧、清晰的理解，以及善於聆聽的耳朵。',
					long: '每一段音樂旅程，都從扎實的基礎開始。我重視正確的技巧、清楚的音樂概念，以及對樂器的理解，讓學生能自在地運用大提琴，發出屬於自己的聲音。',
				},
				{
					title: '在音樂中成長',
					short: '學習自律、建立自信，也在音樂中慢慢成為自己。',
					long: '音樂教會我們的，不只是如何演奏。在練習、等待與探索的過程裡，學生學習自律、建立自信，也慢慢成為更完整的自己。',
				},
				{
					title: '找到自己的聲音',
					short: '深深聆聽、自由想像，表達言語無法說出的情感。',
					long: '音樂讓我們表達那些言語無法說出的情感。我鼓勵學生聆聽、想像與探索，在音樂裡慢慢找到屬於自己的聲音。',
				},
				{
					title: '享受創造音樂的快樂',
					short: '在自己創造的音樂裡，找到連結、成就與喜悅。',
					long: '當我們真正與自己創造的音樂產生連結，那一刻總有一種特別的喜悅。不論學習的目標是什麼，我希望學生都能在拉琴的過程裡找到快樂、共鳴與成就感。',
				},
			],

			lessonsHeading: '課程',
			lessonsIntro: '教學對象包含初學者、進階學生與成人。',
			lessons: [
				{
					title: '私人大提琴課',
					level: '適合各程度 · 可線上或實體授課',
					lead: '課程將依照每位學生的程度、需求與學習目標調整，內容可能包含：',
					items: [
						'演奏姿勢與正確技巧',
						'弓法與音色',
						'音準',
						'音階與技巧練習',
						'曲目學習',
						'視譜',
						'樂理與聽覺訓練',
						'演出準備',
						'有效的練習方法',
					],
				},
				{
					title: '大提琴合奏',
					level: '適合具備基礎技巧與視譜能力的學生',
					lead: '一同探索合奏的藝術：',
					items: [
						'合奏技巧',
						'聆聽與合作',
						'音色融合與平衡',
						'音樂理解',
						'音樂表現力',
					],
				},
			],

			ctaHeading: '有興趣上課嗎？',
			ctaBody: '歡迎與我聯繫，詢問時段或安排體驗課。',
			ctaButton: '詢問體驗課',
		},
	},
} as const;

export const t = derived(lang, ($lang) => translations[$lang]);
