import React from 'react'
import bg from '../assets/photo_2025-10-19_15-16-17.jpg'
import IMAGE from '../assets/IMAGEN.png'
import Card1 from './Card1'
import img from '../assets/Rectangle 1125.png'

export default function Section1() {
	return (
		<div className='relative overflow-hidden bg-[#282F4A]'>
			<div
				className='bg-cover bg-center h-[700px] relative'
				style={{ backgroundImage: `url(${bg})` }}
			>
				<div className='flex justify-center'>
					<h1 className='text-center text-[#000211] font-bold text-[22px] bg-white	 px-[20px] py-[10px] rounded-b-3xl'>
						Старт 20 января
					</h1>
				</div>

				<button className='bg-[#013A50] border border-[#00FFFF] text-[#00FFFF] px-[15px] py-[4px] rounded-[5px] absolute top-[10px] right-[45px]'>
					Поддержка
				</button>

				<div className='text-center flex justify-center mt-[80px] font-bold text-[80px]'>
					<span className='text-[#FFFFFF]'>ПОГРУЖЕНИЕ </span>
					<span className='text-[#00FFFF]'>1.0</span>
				</div>

				<div className='flex justify-center'>
					<img
						className='w-[900px] absolute top-[140px] object-contain'
						src={IMAGE}
						alt=''
					/>
				</div>

				<div className='backdrop-blur-sm border-2 border-[#506C79] absolute top-[520px] left-[280px] flex gap-[20px] p-[15px] rounded-[10px] px-[70px] bg-[#00000070]'>
					<div>
						<h1 className='text-[#FFFFFF] font-bold text-[20px]'>
							Как зарабатывать от 2000 $ в месяц
						</h1>
						<p className='text-[white] font-extralight'>
							на арбитраже трафика в соц сетях из любой точки мира.
						</p>
					</div>
					<div>
						<button className='bg-[#03FFFFE0] text-[#000211] font-bold text-center p-[15px] px-[30px] rounded-[10px] text-[20px]'>
							Принять участие
						</button>
					</div>
				</div>
			</div>

			<div className='bg-[#090E26] pt-[35px]'>
				<h1 className='text-white text-center text-[30px] font-bold'>
					Это для тебя:
				</h1>
				<h1 className='text-white text-center text-[30px] font-bold'>
					если ты
				</h1>
			</div>

			<div className='flex overflow-x-auto gap-5 px-[50px] py-[30px] scroll-smooth scrollbar-thin scrollbar-thumb-[#03FFFF]'>
				<Card1 img={img} />
				<Card1 img={img} />
				<Card1 img={img} />
			</div>
		</div>
	)
}
