import { createContext, useState } from 'react'
import JsonNode from './json-node'

export const JsonViewContext = createContext({
	collapseStringsAfterLength: 99,
	collapseObjectsAfterLength: 20,
	enableClipboard: true,
	collapsed: false,
	editable: false,
	src: undefined,
	onEdit: () => { },
	onDelete: () => { },
	onAdd: () => { },
	onChange: () => { },
	forceUpdate: () => { }
})

export default function JsonView({
	src,
	collapseStringsAfterLength = 99,
	collapseObjectsAfterLength = 20,
	enableClipboard = true,
	collapsed = false,
	editable = false,
	onEdit,
	onDelete,
	onAdd,
	onChange
}) {
	const [_, update] = useState(0)
	const forceUpdate = () => update(state => ++state)


	return (
		<JsonViewContext.Provider
			value={{
				collapseStringsAfterLength,
				collapseObjectsAfterLength,
				enableClipboard,
				collapsed,
				editable,
				src,
				onEdit,
				onDelete,
				onAdd,
				onChange,
				forceUpdate
			}}
		>
			<code className='json-view'>
				<JsonNode node={src} depth={1} />
			</code>
		</JsonViewContext.Provider>
	)
}
