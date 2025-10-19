import React from 'react'

export default function Card1({ img }) {
	return (
		<div className='bg-[#ffffff1a] backdrop-blur-md rounded-2xl flex items-center min-w-[400px] md:min-w-[500px] lg:min-w-[600px] p-6 border border-[#00FFFF20] shadow-lg'>
			<div className='px-6'>
				<div className='border-b border-[#1F5A72] w-40 mb-4'>
					<h1 className='text-[#03FFFF] text-3xl'>03.</h1>
				</div>
				<div>
					<h1 className='text-[#03FFFF] text-5xl w-[50%] font-bold'>Обычный человек</h1>
					<br />
					<p className='text-2xl font-bold w-50 text-white'>
						который хочет освоить онлайн профессию
					</p>
				</div>
			</div>
			<div className='flex justify-end'>
				<img
					className='h-[200px] w-[400px] object-contain select-none'
					src={img}
					alt='card visual'
				/>
			</div>
		</div>
	)
}
