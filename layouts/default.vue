<template>
	<div>
		<slot />
		<div
			class="footer w-[100%] flex justify-center bg-white text-[18px] py-[13px] sm-max:px-[20px]"
		>
			<div
				class="max-w-[1280px] w-[100%] flex items-center justify-between flex-wrap sm-max:gap-[20px] sm-max:justify-center"
			>
				<div
					class="flex items-center gap-[32px] sm-max:flex-col sm-max:items-center sm-max:gap-[10px]"
				>
					<div class="logo max-w-[296px]">
						<img
							src="/logo.png"
							alt="logo"
						/>
					</div>
					<div class="logo">
						<img
							src="/logo2.png"
							alt="logo"
						/>
					</div>
				</div>
				<div class="flex gap-[32px] sm-max:flex-col sm-max:items-center">
					<a href="#">Лицензия</a>
					<a href="#">Политика конфиденциальности</a>
				</div>
			</div>
		</div>
		<div class="footer-end flex items-center justify-center bg-black h-[40px]">
			<p class="text-white text-[12px]">
				CD PROJEKT®, Cyberpunk®, Cyberpunk 2077®
			</p>
		</div>
	</div>
</template>
