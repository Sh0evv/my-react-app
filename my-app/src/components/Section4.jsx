import React from 'react'
import Card2 from '../components/Card2'
import Number1 from '../assets/Sign_humero.png'
import Bgr from '../assets/Frame 763.png'
import Apt from '../assets/Sign_+.png'

export default function Section4() {
	return (
		<div className='bg-[#031223]'>
			<h1 className='text-center text-white font-bold text-[30px] pt-[20px]'>
				ТАРИФЫ:
			</h1>

			<div className='flex justify-center'>
				<button className='text-white bg-[#263746] p-[15px] px-[50px] rounded-[10px] font-bold mt-[50px] mb-[20px]'>
					<span className='text-[20px] font-bold'>00</span>
					<span className='text-[20px] text-[#00FFFF]'>:</span>
					<span className='text-[20px] font-bold'>00</span>
					<span className='text-[20px] text-[#00FFFF]'>:</span>
					<span className='text-[20px] font-bold'>25</span>
				</button>
			</div>

			<Card2 />

			<div className='text-center mt-[40px]'>
				<h1 className='text-[30px] font-bold'>
					<span className='text-[#00FFFF]'>Возникли проблемы </span>
					<span className='text-white'>с оплатой?</span>
				</h1>
				<h2 className='text-white text-[30px] font-bold'>
					напиши в чат поддержки погружения.
				</h2>
				<button className='bg-[#03FFFF] p-[10px] px-[80px] text-[20px] rounded-[5px] mt-[30px] font-bold'>
					поддержка
				</button>
			</div>

			<div className='flex justify-center mt-[50px]'>
				<div className='bg-[#245065] p-[20px] px-[50px] w-[40%] rounded-tl-2xl rounded-bl-2xl'>
					<h1 className='text-white text-[40px] font-bold'>
						Можно платить <br /> частями
					</h1>
					<button className='text-white bg-[#4B5B68] p-[20px] rounded-[5px] font-bold mt-[30px] w-[400px] text-[20px]'>
						Оформить рассрочку
					</button>
				</div>

				<div className='bg-[#206178] p-[20px] w-[30%] rounded-tr-2xl rounded-br-2xl'>
					{[1, 2, 3, 4].map(i => (
						<div key={i} className='flex items-start mb-[10px]'>
							<img className='w-[40px]' src={Number1} alt='' />
							<div className='ml-[10px]'>
								<p className='text-[#00FFFF] font-bold text-[22px]'>
									Без процентов
								</p>
								<p className='text-[23px] font-bold text-white'>
									на 3, 6 и 12 месяцев
								</p>
							</div>
						</div>
					))}
				</div>
			</div>

			<div className='text-center mt-[50px]'>
				<h1 className='text-[30px] font-bold'>
					<span className='text-[#00FFFF]'>Как проходит </span>
					<span className='text-white'>обучение:</span>
				</h1>
				<div className='flex justify-center mt-[40px]'>
					<img className='w-[900px]' src={Bgr} alt='' />
				</div>
			</div>

			<div className='text-center mt-[50px]'>
				<h1 className='text-[30px] font-bold'>
					<span className='text-white'>Какие </span>
					<span className='text-[#00FFFF]'>плюсы </span>
					<span className='text-white'>обучения:</span>
				</h1>

				<div className='flex flex-col items-center gap-[10px] mt-[30px]'>
					{[1, 2, 3, 4].map(i => (
						<div key={i} className='flex items-start'>
							<img className='w-[40px]' src={Apt} alt='' />
							<p className='font-bold text-[18px] ml-[10px]'>
								<span className='text-[#00FFFF]'>Лучший на рынке </span>
								<span className='text-white'>
									обучающий материал по арбитражу от экспертов
								</span>
							</p>
						</div>
					))}
				</div>
			</div>
		</div>
	)
}
