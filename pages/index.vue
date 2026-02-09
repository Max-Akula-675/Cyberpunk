<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const backgrounds = ['bg-back-first', 'bg-back-two', 'bg-back-three']

const currentBgIndex = ref(0)

let intervalId = null

const changeBackground = () => {
	currentBgIndex.value = (currentBgIndex.value + 1) % backgrounds.length
}

onMounted(() => {
	intervalId = setInterval(changeBackground, 30000)
})

onUnmounted(() => {
	if (intervalId) {
		clearInterval(intervalId)
	}
})

const currentBackground = computed(() => backgrounds[currentBgIndex.value])
</script>

<template>
	<div>
		<div
			:class="[
				'first-page',
				currentBackground,
				'bg-center h-[1000px] w-[100%] flex flex-col items-center bg-no-repeat bg-cover px-[20px] sm-max:h-[713px] transition-all duration-1000 ease-in-out'
			]"
		>
			<!-- Header -->
			<div class="grid justify-center">
				<div
					class="header flex items-center justify-between max-h-[74px] max-w-[1280px] w-[100vw] flex-wrap px-[20px] pt-[20px]"
				>
					<div class="logo max-w-[296px]">
						<img
							src="/logo.png"
							alt="logo"
						/>
					</div>
					<nav
						class="nav flex items-center max-w-[379px] w-[100%] h-[30px] justify-between"
					>
						<a href="#">
							<img
								src="/youtube.png"
								alt="youtube"
							/>
						</a>
						<a href="#">
							<img
								src="/vk.png"
								alt="vk"
							/>
						</a>
						<a href="#">
							<img
								height="30"
								width="30"
								src="/facebook.png"
								alt="fc"
							/>
						</a>
						<a href="#">
							<img
								src="/twitter.png"
								alt="twitter"
							/>
						</a>
						<a href="#">
							<img
								src="/twitch.png"
								alt="twitch"
							/>
						</a>
						<a href="#">
							<img
								src="/insta.png"
								alt="insta"
							/>
						</a>
					</nav>
				</div>
			</div>
			<div class="max-w-[1280px] w-[100%] h-[100%] flex justify-end items-end">
				<div
					class="max-w-[624px] max-h-[369px] w-[100%] h-[100vw] bg-[#F8F200] parallelogram flex flex-col justify-center items-center sm-max:max-w-[320px] sm-max:max-h-[207px]"
				>
					<div class="sm-max:grid sm-max:justify-center sm-max:max-w-[320px]">
						<h1
							class="text-[62px] font-arch max-w-[484px] sm-max:text-[30px] sm-max:max-w-[295px] sm-max:text-center"
						>
							Доступно на всех платформах
						</h1>
						<button
							class="max-w-[272px] max-h-[78px] bg-[#000000] text-[#F8F200] w-[100%] h-[100%] mt-[25px] text-[24px] font-[700] leading-[40px] sm-max:max-w-[244px] sm-max:max-h-[60px]"
						>
							Узнать больше
						</button>
					</div>
				</div>
			</div>
		</div>
		<div
			class="two-page w-[100%] h-[100%] py-[70px] flex flex-col items-center px-[20px]"
		>
			<div class="max-w-[1280px] w-[100%]">
				<div class="title">
					<h1 class="font-arch">Найт-Сити изменит тебя навсегда</h1>
				</div>
				<div class="content max-w-[952px] mt-[25px]">
					<p class="text-[18px] leading-[34px] text-[#777]">
						<span class="font-bold text-[#52BEDC]">Cyberpunk 2077</span>
						— приключенческая ролевая игра, действие которой происходит в
						мегаполисе Найт-Сити, где власть, роскошь и модификации тела ценятся
						выше всего. Ты играешь за V, наёмника в поисках устройства,
						позволяющего обрести бессмертие. Ты сможешь менять киберимпланты,
						навыки и стиль игры своего персонажа, исследуя открытый мир, где
						твои поступки влияют на ход сюжета и всё, что тебя окружает.
					</p>
				</div>
				<div
					class="flex mt-[70px] justify-between flex-wrap lg-max:justify-center lg-max:gap-[32px]"
				>
					<div
						class="grid content-between lg-max:flex lg-max:justify-center lg-max:gap-[32px] sm-max:grid sm-max:gap-[10px]"
					>
						<img
							class="parallelogram"
							src="/image1.png"
							alt=""
						/>
						<img
							class="parallelogram"
							src="/image2.png"
							alt=""
						/>
					</div>
					<div>
						<img
							class="parallelogram"
							src="/image3.png"
							alt=""
						/>
					</div>
				</div>
			</div>
		</div>
		<div class="decor-img mt-[70px]">
			<img
				src="/decoration.png"
				alt=""
			/>
		</div>
		<div
			class="three-page w-[100%] h-[100%] py-[70px] px-[20px] flex flex-col items-center bg-black"
		>
			<div class="max-w-[1280px] w-[100%]">
				<div class="title flex items-end gap-[32px] flex-wrap">
					<img
						src="/promotion.png"
						alt=""
					/>
					<h1 class="font-arch text-white">Играй и выигрывай!</h1>
				</div>
				<div class="content max-w-[952px] mt-[25px]">
					<p class="text-[18px] leading-[34px] text-[#fff]">
						Играй в
						<span class="font-bold text-[#52BEDC]">Cyberpunk 2077</span>
						и получи возможность выиграть консоль
						<span class="font-bold text-[#52BEDC]">Xbox Series X</span>
						или
						<span class="font-bold text-[#52BEDC]">Sony PlayStation 5!</span>
						Заполни форму ниже и приложи скриншот о покупке игры. Итоги
						розыгрыша будут подведены 1 февраля. Удачи! ;)
					</p>
				</div>
				<div
					class="flex items-end justify-between mt-[25px] lg-max:items-center sm-max:flex-col-reverse sm-max:items-center"
				>
					<div
						class="form grid gap-[35px] text-white text-[18px] sm-max:px-[10px]"
					>
						<input
							class="max-w-[460px] w-[100vw] h-[35px] border-b-[1px] sm-max:max-w-[300px]"
							type="text"
							placeholder="Как тебя зовут?"
						/>

						<input
							class="max-w-[460px] w-[100vw] h-[35px] border-b-[1px] sm-max:max-w-[300px]"
							type="email"
							placeholder="Твой e-mail"
						/>
						<div
							class="relative max-w-[460px] max-h-[120px] w-[100vw] h-[100vw] flex flex-col justify-center items-center border-dashed border-[1px] sm-max:max-w-[300px]"
						>
							<input
								class="opacity-0 cursor-pointer after:content-[''] absolute z-10 inset-0"
								type="file"
							/>
							<div class="flex flex-col items-center font-[300] leading-[100%]">
								<span class="border-b-[1px] w-max text-[18px]">
									Прикрепить скриншот
								</span>
								<span class="text-[12px] mt-[7px]">.png / .jpg / .pdf</span>
							</div>
						</div>
						<button
							class="max-w-[192px] w-[100%] h-[59px] bg-[#F8F200] text-black font-[700] text-[18px] leading-[100%]"
						>
							Отправить
						</button>
						<div class="flex relative gap-[10px] items-center">
							<input
								class="absolute z-10 opacity-0 top-0 left-0 checkbox h-[14px] cursor-pointer inset-0"
								type="checkbox"
								name="check"
								id="check"
							/>
							<button class="w-[14px] h-[14px] border-[1px] btn-check"></button>
							<p class="font-[300] text-[12px] leading-[100%]">
								Согласен на обработку персональных данных
							</p>
						</div>
					</div>
					<div
						class="flex lg-max:grid max-w-[778px] sm-max:flex sm-max:max-w-[296px]"
					>
						<div
							class="xbox relative z-10 grid justify-end max-w-[460px] w-[100vh] max-h-[456px] h-[100vw] bg-[url('/back-xbox.png')] bg-cover bg-center lg-max:w-[100%] sm-max:max-w-[132px] sm-max:max-h-[131px]"
						>
							<img
								class="max-w-[296px] sm-max:max-w-[89px]"
								src="/xbox.png"
								alt=""
							/>
						</div>
						<div
							class="playstation relative left-[-80px] lg-max:left-0 grid justify-end max-w-[460px] w-[100vh] max-h-[456px] h-[100vw] bg-[url('/back-playstation.png')] bg-cover bg-center sm-max:max-w-[132px] sm-max:max-h-[131px]"
						>
							<img
								class="max-w-[296px] sm-max:max-w-[89px]"
								src="/playstation.png"
								alt=""
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="decor-img">
			<img
				src="/decoration2.png"
				alt=""
			/>
		</div>
		<div
			class="four-page w-[100%] h-[100%] py-[70px] px-[20px] flex flex-col items-center bg-[#F8F200]"
		>
			<div
				class="flex gap-[32px] max-w-[1280px] w-[100%] sm-max:flex-col sm-max:items-center"
			>
				<div
					class="max-w-[684px] w-[100%] flex flex-col justify-center gap-[26px]"
				>
					<img
						class="h-[430px]"
						src="/hp-monitor.png"
						alt=""
					/>
					<img
						class="h-[80px]"
						src="/hpXcyber.svg"
						alt=""
					/>
				</div>
				<div class="max-w-[624px] w-[100%] flex flex-col gap-[25px]">
					<div class="title">
						<h1 class="font-arch">Полное погружение вместе с HP</h1>
					</div>
					<p class="text-[18px] leading-[34px]">
						Погрузись в современные экшен-игры с реалистичным изображением с
						помощью монитора с диагональю 23,8 дюйма, созданном для отображения
						максимально насыщенных цветов. Успевай реагировать на любые события
						с временем отклика 1 мс и частотой в 144 Гц!
					</p>
					<div class="flex flex-col gap-[15px]">
						<div class="flex items-center gap-[10px]">
							<img
								src="/color.svg"
								alt=""
							/>
							<p class="text-[18px] leading-[100%]">Яркие насыщенные цвета</p>
						</div>
						<div class="flex items-center gap-[10px]">
							<img
								src="/stars.svg"
								alt=""
							/>
							<p class="text-[18px] leading-[100%]">
								Кристальная четкость изображения
							</p>
						</div>
						<div class="flex items-center gap-[10px]">
							<img
								src="/motion.svg"
								alt=""
							/>
							<p class="text-[18px] leading-[100%]">
								Быстрые движения и плавный геймплей
							</p>
						</div>
					</div>
					<button
						class="w-[194px] h-[59px] bg-black text-[#F8F200] font-[700] text-[18px] leading-[100%]"
					>
						Подробнее
					</button>
				</div>
			</div>
		</div>
		<div
			class="five-page w-[100%] h-[100%] flex bg-black gap-[32px] sm-max:flex-col"
		>
			<div
				class="max-w-[944px] w-[100%] max-h-[717px] sm-max:h-[198px] bg-[url('/back-last.png')] bg-no-repeat bg-cover"
			></div>
			<div
				class="w-[100%] mt-[70px] sm-max:mt-[40px] pb-[70px] sm-max:px-[20px]"
			>
				<div class="title max-w-[624px]">
					<h1 class="font-arch text-white">Купить игру Cyberpunk 2077</h1>
				</div>
				<div class="mt-[25px] mb-[70px] flex flex-col gap-[15px]">
					<span class="font-[700] text-[24px] leading-[100%] text-[#52BEDC]">
						В комплект входит:
					</span>
					<div class="flex items-center gap-[10px]">
						<img
							src="/disk1.svg"
							alt=""
						/>
						<p class="text-[18px] leading-[100%] text-white">
							Футляр с игровыми дисками
						</p>
					</div>
					<div class="flex items-center gap-[10px]">
						<img
							src="/disk2.svg"
							alt=""
						/>
						<p class="text-[18px] leading-[100%] text-white">
							Футляр с кодом для загрузки игры и дисками (pc)
						</p>
					</div>
					<div class="flex items-center gap-[10px]">
						<img
							src="/disk3.svg"
							alt=""
						/>
						<p class="text-[18px] leading-[100%] text-white">
							Справочник с информацией об игровом мире
						</p>
					</div>
				</div>
				<div class="platform max-w-[319px]">
					<span class="font-[700] text-[24px] leading-[100%] text-[#52BEDC]">
						Выберите платформу:
					</span>
					<div class="mt-[25px] grid grid-cols-2 gap-[47px]">
						<img
							src="/pc.svg"
							alt=""
						/>
						<img
							src="/xbox.svg"
							alt=""
						/>
						<img
							src="/stadia.svg"
							alt=""
						/>
						<img
							src="/ps.svg"
							alt=""
						/>
					</div>
				</div>
			</div>
		</div>
	</div>
</template>

<style scoped>
.checkbox:checked + .btn-check {
	background: url('/check.svg') no-repeat center;
}
</style>
