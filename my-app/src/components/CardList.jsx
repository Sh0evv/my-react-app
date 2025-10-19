import React, { useState } from 'react'
import {
	Button,
	Dialog,
	DialogTitle,
	DialogContent,
	TextField,
	DialogActions,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import EditIcon from '@mui/icons-material/Edit'
import DeleteIcon from '@mui/icons-material/Delete'
import Group from '../assets/Group 48096431.png'

export default function CardList() {
	const [cards, setCards] = useState([
		{ id: 1, title: 'Choose profitable offers', img: Group },
		{ id: 2, title: 'Create eye-catching creatives', img: Group },
		{ id: 3, title: 'Set up technical settings', img: Group },
		{ id: 4, title: 'Launch advertising campaigns', img: Group },
		{ id: 5, title: 'Use all necessary tools', img: Group },
		{ id: 6, title: 'Sell products and services worldwide', img: Group },
		{ id: 7, title: 'Analyze data and make decisions', img: Group },
		{ id: 8, title: 'Earn in dollars, euros, and crypto', img: Group },
	])

	const [open, setOpen] = useState(false)
	const [editData, setEditData] = useState(null)
	const [form, setForm] = useState({ title: '', img: '' })
	const [search, setSearch] = useState('')

	function handleAdd() {
		setEditData(null)
		setForm({ title: '', img: '' })
		setOpen(true)
	}

	function handleEdit(card) {
		setEditData(card)
		setForm({ title: card.title, img: card.img })
		setOpen(true)
	}

	function handleDelete(id) {
		setCards(cards.filter(c => c.id !== id))
	}

	function handleSave() {
		if (editData) {
			setCards(cards.map(c => (c.id === editData.id ? { ...c, ...form } : c)))
		} else {
			const newCard = { id: Date.now(), ...form }
			setCards([newCard, ...cards])
		}
		setOpen(false)
	}

	function handleChange(e) {
		const { name, value } = e.target
		setForm(prev => ({ ...prev, [name]: value }))
	}

	const filteredCards = cards.filter(card =>
		card.title.toLowerCase().includes(search.toLowerCase())
	)

	return (
		<div className='p-10 bg-[#090E26] min-h-screen text-white'>
			<h1 className='text-center text-3xl font-bold mb-6'>
				По итогу курса <br />
				ты научишься:
			</h1>

			<div className='flex justify-center mb-6 gap-4'>
				<input
					type='text'
					placeholder='Search...'
					value={search}
					onChange={e => setSearch(e.target.value)}
					className='p-2 rounded-lg w-full max-w-md text-black'
				/>
				<Button
					variant='contained'
					color='success'
					startIcon={<AddIcon />}
					onClick={handleAdd}
				>
					Add
				</Button>
			</div>

			<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
				{filteredCards.map(card => (
					<div
						key={card.id}
						className='bg-gradient-to-br from-[#3b3b98] to-[#8250ff] p-6 rounded-2xl text-center shadow-xl hover:scale-[1.03] transition-all duration-200'
					>
						<img
							src={card.img}
							alt='icon'
							className='w-[120px] h-[80px] mx-auto mb-4 object-contain'
						/>
						<h2 className='text-lg font-semibold mb-3'>{card.title}</h2>
						<div className='flex justify-center gap-3'>
							<Button
								variant='contained'
								color='primary'
								size='small'
								onClick={() => handleEdit(card)}
								startIcon={<EditIcon />}
							>
								Edit
							</Button>
							<Button
								variant='contained'
								color='error'
								size='small'
								onClick={() => handleDelete(card.id)}
								startIcon={<DeleteIcon />}
							>
								Delete
							</Button>
						</div>
					</div>
				))}
			</div>

			<Dialog open={open} onClose={() => setOpen(false)}>
				<DialogTitle>{editData ? 'Edit Card' : 'Add New Card'}</DialogTitle>
				<DialogContent className='flex flex-col gap-4 mt-2'>
					<TextField
						label='Title'
						name='title'
						value={form.title}
						onChange={handleChange}
						fullWidth
					/>
					<TextField
						label='Image URL'
						name='img'
						value={form.img}
						onChange={handleChange}
						fullWidth
					/>
				</DialogContent>
				<DialogActions>
					<Button onClick={() => setOpen(false)}>Cancel</Button>
					<Button variant='contained' onClick={handleSave}>
						{editData ? 'Save' : 'Add'}
					</Button>
				</DialogActions>
			</Dialog>
			<div className='flex justify-center mt-[50px]'>
				<button className='text-[#000211] bg-[#4FE8E9] font-bold p-[15px] px-[80px] rounded-[10px] text-[23px]'>
					принять участие
				</button>
			</div>
		</div>
	)
}
