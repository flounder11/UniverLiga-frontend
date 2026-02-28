<script setup>
import { ref } from 'vue'

const open = ref(false)
const selected = ref(null)
const emit = defineEmits(['selectedData'])

const props = defineProps({
	options: {
		type: Array,
		required: true,
	},
})

const select = option => {
	selected.value = option
	open.value = false
	emit('selectedData', option)
}
</script>

<template>
	<div ref="root" class="relative w-72">
		<!-- Button -->
		<button
			type="button"
			@click="open = !open"
			class="flex w-full items-center justify-between rounded-xl border border-gray-200 bg-white px-4 py-3 text-left transition hover:border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-100"
		>
			<span class="truncate">
				{{ selected?.label || 'Выберите значение' }}
			</span>

			<svg
				class="h-4 w-4 transition-transform"
				:class="open ? 'rotate-180' : ''"
				viewBox="0 0 24 24"
				fill="none"
			>
				<path
					d="M6 9l6 6 6-6"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
				/>
			</svg>
		</button>

		<!-- Dropdown -->
		<Transition
			enter-active-class="transition duration-150 ease-out"
			enter-from-class="opacity-0 translate-y-1"
			enter-to-class="opacity-100 translate-y-0"
			leave-active-class="transition duration-100 ease-in"
			leave-from-class="opacity-100 translate-y-0"
			leave-to-class="opacity-0 translate-y-1"
		>
			<div
				v-if="open"
				class="absolute left-0 mt-2 w-full z-2 rounded-xl border border-gray-200 bg-white shadow-lg"
			>
				<button
					v-for="option in options"
					:key="option.id"
					@click="select(option)"
					class="block w-full px-4 py-3 text-left transition hover:bg-gray-50"
				>
					{{ option.label }}
				</button>
			</div>
		</Transition>
	</div>
</template>
