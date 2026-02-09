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
				'back-first': "url('/background.png')"
			},
			screens: {
				'lg-max': { max: '1200px' },
				'sm-max': { max: '950px' }
			}
		}
	},
	plugins: []
}
