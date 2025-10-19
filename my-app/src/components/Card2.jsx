import React from 'react'
import Card from "../assets/Card_01_tarif_close.png"
export default function Card2() {
  return (
	 <div>
		<div className='flex justify-center gap-[20px]'>
			<img className='w-[290px]' src={Card} alt="" />
			<img className='w-[290px]' src={Card} alt="" />
			<img className='w-[290px]' src={Card} alt="" />
		</div>
	 </div>
  )
}
