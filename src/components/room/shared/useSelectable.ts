import type { ThreeEvent } from '@react-three/fiber'
import { useEffect } from 'react'
import { useSetupStore } from './setup.store'
import type { SelectableObject } from './setup.type'

export function useSelectable(object: SelectableObject) {
	const selected = useSetupStore(state => {
		return state.selectedObject === object
	})

	const selectObject = useSetupStore(state => {
		return state.selectObject
	})

	useEffect(() => {
		return () => {
			document.body.style.cursor = 'auto'
		}
	}, [])

	const onClick = (event: ThreeEvent<MouseEvent>) => {
		event.stopPropagation()
		selectObject(object)
	}

	const onPointerOver = (event: ThreeEvent<PointerEvent>) => {
		event.stopPropagation()
		document.body.style.cursor = 'pointer'
	}

	const onPointerOut = () => {
		document.body.style.cursor = 'auto'
	}

	return { selected, onClick, onPointerOver, onPointerOut }
}
