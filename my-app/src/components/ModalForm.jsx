import React, { useState } from 'react'
import {
	Dialog,
	DialogTitle,
	DialogContent,
	TextField,
	DialogActions,
	Button,
} from '@mui/material'

export default function ModalForm({ open, onClose, onSave, initialData }) {
	const [form, setForm] = useState({ title: '', description: '' })

	function handleOpen() {
		if (initialData) {
			setForm(initialData)
		} else {
			setForm({ title: '', description: '' })
		}
	}

	function handleChange(e) {
		const { name, value } = e.target
		setForm(prev => ({ ...prev, [name]: value }))
	}

	function handleSubmit() {
		onSave(form)
	}

	return (
		<Dialog open={open} onClose={onClose} onEnter={handleOpen}>
			<DialogTitle>{initialData ? 'Edit Card' : 'Add New Card'}</DialogTitle>

			<DialogContent className='flex flex-col gap-4 mt-2'>
				<TextField
					label='Title'
					name='title'
					value={form.title}
					onChange={handleChange}
					fullWidth
				/>
				<TextField
					label='Description'
					name='description'
					value={form.description}
					onChange={handleChange}
					fullWidth
				/>
			</DialogContent>

			<DialogActions>
				<Button onClick={onClose} color='secondary'>
					Cancel
				</Button>
				<Button onClick={handleSubmit} variant='contained' color='primary'>
					{initialData ? 'Save Changes' : 'Add Card'}
				</Button>
			</DialogActions>
		</Dialog>
	)
}
