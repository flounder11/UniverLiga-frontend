<script setup>
import { ref, watch } from 'vue'
import { useFormStore } from '../../../store/FormStore'
import AppDropDown from '../../ui/AppDropDown.vue'

const formStore = useFormStore()
const active = ref(false)

const options = [
	{ id: '1', label: 'По работе' },
	{ id: '2', label: 'Отношения в команде' },
]

const selectedData = ref('')
const handleOptions = data => {
	selectedData.value = data
}

watch(selectedData, val => {
	console.log(val?.label)
})
</script>

<template>
	<AppDropDown :options="options" @selectedData="handleOptions" />

	<div v-if="selectedData?.label == 'По работе'">
		<div v-for="task in formStore.getTasks" :key="task.id">
			<AppDropDown :options="task" />
		</div>
	</div>

	<div
		v-else-if="selectedData?.label == 'Отношения в команде'"
		class="flex flex-col w-sm"
	>
		<input type="text" placeholder="Что случилось?" />
		<button>
			<img
				@click="active = !active"
				:style="{ color: active ? 'fill-amber-300' : '' }"
				src="/src/assets/like.svg"
				alt=""
			/>
			<svg
				viewBox="0 0 24 24"
				:class="active ? 'fill-amber-300' : 'fill-gray-400'"
				class="w-6 h-6 transition"
			>
				<path d="/src/assets/like.svg" />
			</svg>
		</button>

		<button>
			<img src="/src/assets/dislike.svg" alt="" />
		</button>
		<textarea name="" id=""></textarea>
	</div>
	<div v-else>
		<span>Выберите категорю</span>
	</div>
</template>
