import { Checkbox } from 'antd';
import { useDispatch, useSelector } from 'react-redux';
import { removeUncheckedKeys, saveUncheckedKeys } from '../../../redux/reducers/replicationSlice';
import JsonNode from './json-node';

export default function NameValue({ name, value, depth, parent, deleteHandle, editHandle, path }) {

	const dispatch = useDispatch();

	const uncheckedKeys = useSelector(state => state.replications.uncheckedKeys ?? []) ?? [];

	const pathAdditions = path.join(".") + (path.length > 0 ? "." : "") + name;

	// console.log(pathAdditions, value)

	return (
		(name !== 'foreignKeys' && name !== "primaryKey") ?
			<div className={`json-view--pair ${typeof value !== 'object' ? 'json-view-name-value' : ''}`}>
				{(typeof value !== 'object') && <span>
					<Checkbox
						className='json-view-checkbox'
						checked={!uncheckedKeys.includes(pathAdditions)}
						onChange={(e) => {
							if (e.target.checked) {
								dispatch(removeUncheckedKeys(pathAdditions))
							} else {
								dispatch(saveUncheckedKeys(pathAdditions))
							}

						}} />
				</span>}
				<span className={typeof name === 'number' ? 'json-view--index' : 'json-view--property'}>{name}</span>:{' '}
				<JsonNode
					node={value}
					depth={depth + 1}
					deleteHandle={deleteHandle}
					editHandle={editHandle}
					parent={parent}
					name={name}
					path={[...path, name]}
				/>
			</div> : <></>
	)
}
