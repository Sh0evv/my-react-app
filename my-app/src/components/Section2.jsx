import React from 'react'

export default function Section2() {
	return (
		<div>
			<section className='bg-[#000211] h-[100vh]' >
				<h1 className='text-center text-[40px] text-white font-bold p-[30px]'>Программа курса:</h1>
				<div className='bg-[#000211] flex justify-center'>
					<div className='flex gap-[40px] bg-[#39839A] p-[30px]'>
						<div>
							<h1 className='text-[#00FFFF] text-[50px]'>01.</h1>
						</div>
						<div className=''>
							<h1 className='text-[#00FFFF] text-[30px] font-bold'>
								Что такое арбитраж <br />
								трафика?
							</h1>
							<h1 className='text-[#B2FF51] text-[28px] font-bold'>
								В этом уроке вы узнаете:
							</h1>
						</div>
					</div>
					<div className='bg-[#3B93E3] p-[30px]'>
						<h1 className='text-[#FFFFFF] font-bold text-[30px]'>Результат</h1>
						<p className='text-[#FFFFFF]  text-[20px]'>
							Узнаешь что такое арбитраж трафика и <br /> сможешь выбрать
							страны, с которыми <br /> будешь работать исходя из своего
							бюджета.
						</p>
					</div>
				</div>
				<div className='flex justify-center bg-[#000211] '>
					<div className='bg-[#252C2F] w-[72.70%] p-[30px]'>
						<span className='font-bold text-[#B2FF51]'>Продолжительность:</span>
						<span className='font-bold text-[white]'>40 мин</span>
						<br />

						<p className='text-[#B2FF51] font-bold mt-[20px]'>
							Что такое арбитраж трафика в социальных сетях;
						</p>
						<p className='text-white font-bold'>Участники рынка;</p>
						<p className='text-white font-bold'>
							Модели продаж (CPL, CPA, CPS, Revshare);
						</p>
						<p className='text-white font-bold'>
							Навыки и принципы мышления нужные для получения результата;
						</p>
						<p className='text-white font-bold'>
							Актуальный бюджет для рекламы в разных странах.
						</p>
					</div>
				</div>
			</section>
		</div>
	)
}
