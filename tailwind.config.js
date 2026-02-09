/** @type {import('tailwindcss').Config} */
module.exports = {
	content: [
		'./components/**/*.{js,vue,ts}',
		'./layouts/**/*.vue',
		'./pages/**/*.vue',
		'./plugins/**/*.{js,ts}',
		'./app.vue',
		'./error.vue'
	],
	theme: {
		extend: {
			backgroundImage: {
				'back-first': "url('/background.png')",
				'back-two': "url('/background2.png')",
				'back-three': "url('/background3.png')"
			},
			screens: {
				'lg-max': { max: '1200px' },
				'sm-max': { max: '950px' }
			}
		}
	},
	plugins: []
}
