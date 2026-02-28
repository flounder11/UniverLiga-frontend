import { defineStore } from 'pinia'
import { ref } from 'vue'

const getTasksUrl = ''
const getStaffUrl = ''

export const useFormStore = defineStore('formStore', () => {
	const tasks = ref([])
	const staff = ref([])

	const getTasks = async () => {
		const res = await fetch(`${getTasksUrl}`)
		const data = await res.json()
		console.log('задачи', data)
		tasks.value = data
	}

	const getStaff = async () => {
		const res = await fetch(`${getStaffUrl}`)
		const data = await res.json()
		console.log('сотрудники', data)
		staff.value = data
	}

	return {
		tasks,
		getTasks,
		staff,
		getStaff,
	}
})
