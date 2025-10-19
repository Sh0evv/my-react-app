import React from 'react'
import PODARKA from '../assets/Frame 48096548.png'
export default function Section3() {
	return (
		<div className='bg-[#031223] h-[80vh]'>
			<div className='flex justify-center '>
				<button className='text-[#FFFFFF] bg-[#263746] p-[15px] px-[50px] rounded-[10px] font-bold mt-[50px] mb-[40px]'>
					Открыть всю программу курса
				</button>
			</div>
			<section className='flex justify-center '>
				<div className='bg-[#38416F] p-[30px] px-[50px] rounded-tl-3xl rounded-bl-2xl'>
					<div className='flex bg-[#38416F] gap-[30px]'>
						<div>
							<img className='w-[50px]' src={PODARKA} alt='' />
						</div>
						<div>
							<h1 className='text-[#BAA6FF] font-bold text-[30px]'>
								Бонусный блок
							</h1>
						</div>
					</div>
					<h1 className='text-[#B2FF51] mt-[30px]'>Уроки</h1>
				</div>
				<div className='bg-[#1FA8D0] p-[30px] px-[90px] rounded-tr-3xl rounded-br-3xl'>
					<h1 className='text-[white] text-[30px] font-bold'>Результат</h1>
					<h1 className='text-white'>
						Научишься искать чужие связки и <br /> зарабатывать вместе <br />
						 с китами рынка
					</h1>
				</div>
			</section>
			<div className='flex justify-center '>
				<button className='text-[#FFFFFF] bg-[#263746] p-[15px] px-[50px] rounded-[10px] font-bold mt-[50px] mb-[20px]'>
					Открыть всю программу курса
				</button>
			</div>
		</div>
	)
}
