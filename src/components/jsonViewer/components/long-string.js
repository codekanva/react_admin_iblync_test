import React, { useState } from 'react'

const LongString = React.forwardRef(({ str, editing, handleKeyDown, className }, ref) => {
	const [fold, setFold] = useState(true)

	return editing ? (
		<span
			className={className}
			contentEditable={editing}
			dangerouslySetInnerHTML={{ __html: `"${str}"` }}
			ref={ref}
			onKeyDown={handleKeyDown}
		/>
	) : str.length <= 10 ? (
		<span className={className}>"{str}"</span>
	) : (
		<span onClick={() => setFold(!fold)} className={className + ' cursor-pointer'}>
			"{fold ? str.slice(0, 6) + '...' + str.slice(-4) : str}"
		</span>
	)
})

export default LongString
