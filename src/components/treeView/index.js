import { useCallback, useEffect, useState } from 'react';
import { useDrag, useDrop } from 'react-dnd';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import Assets from '../../assets';
import { saveDestinationSqlToSqlTables, saveDroppedSqlToSqlTables } from '../../redux/reducers/replicationSlice';
import { getSqlToSqlData } from '../../utils';
import FormInput from "../formInput";
import { isObject } from '../jsonViewer/utils';
import CustomModalComponent from '../modal/customModal';
import PrimaryButton from '../primaryButton';
import './styles.scss';

const hasChildren = (node) => Array.isArray(node.children) && node.children.length > 0;
const ItemType = "BOX";

const SimpleTreeView = ({ isDestination }) => {

    const destinationSqlToSqlTables = useSelector((state) => state?.replications?.destinationSqlToSqlTables ?? []) ?? [];
    const sourceSqlToSqlTables = useSelector((state) => state?.replications?.sourceSqlToSqlTables ?? []) ?? [];
    const [openIds, setOpenIds] = useState(new Set());
    const droppedSqlToSqlTables = useSelector((state) => state?.replications?.droppedSqlToSqlTables ?? []) ?? [];

    const dispatch = useDispatch();

    const SAME_SCHEMA = "same-schema";
    const SAME_TABLE_DIFF_SCHEMA = "same-table-diff-schema";
    const DIFFERENCE_TABLE_DIFF_SCHEMA = "different-table-diff-schema";

    const [showPopup, setShowPopup] = useState(false)
    const [popupData, setPopupData] = useState({})
    const [validateTable, setValidateTable] = useState(null)

    useEffect(() => {
        setOpenIds(new Set((isDestination ? destinationSqlToSqlTables : sourceSqlToSqlTables).flatMap(function flatten(node) {
            return [node.label, ...(node.children ? node.children.flatMap(flatten) : [])];
        })))
    }, [sourceSqlToSqlTables])


    const toggle = useCallback((label) => {
        setOpenIds((prev) => {
            const next = new Set(prev);
            if (next.has(label)) next.delete(label);
            else next.add(label);
            return next;
        });
    }, []);


    const TreeNode = ({ node, level = 0 }) => {

        const [{ isDragging }, dragRef] = useDrag(() => ({
            type: ItemType,
            item: { node },
            collect: (monitor) => ({
                isDragging: monitor.isDragging(),
            }),
        }));

        const isDropped = droppedSqlToSqlTables.includes(node.id)

        const open = openIds.has(node.label);

        const children = node.children || [];

        const droppedSameSchema = node.droppedSameSchema || false;

        const dispatch = useDispatch()

        const onClickClose = (e, node) => {
            e.stopPropagation();

            const {
                id,
                droppedSameSchema,
                label,
                sourceTableId
            } = node;



            let item = [...destinationSqlToSqlTables]
            let droppedTables = [...droppedSqlToSqlTables]

            const tableIndex = item.findIndex(it => it.id === id);
            const droppedTableIndex = droppedTables.findIndex(it => it === (droppedSameSchema ? sourceTableId : id));

            if (tableIndex !== -1) {
                if (droppedSameSchema) {
                    item = item.map(it =>
                        it?.label === label
                            ? { ...it, droppedSameSchema: false }
                            : it
                    );
                } else {
                    item.splice(tableIndex, 1);
                }
            }
            if (droppedTableIndex !== -1) {
                droppedTables.splice(droppedTableIndex, 1)
            }
            dispatch(saveDroppedSqlToSqlTables(droppedTables))
            dispatch(saveDestinationSqlToSqlTables(item))
        }

        const hasItsChilderen = hasChildren(node);

        return (
            <div
                ref={(!isDestination && children.length > 0 && !isDropped) ? dragRef : null}
                style={{
                    cursor: !isDestination ? (children.length === 0 && !isDropped)
                        ? "auto"
                        : !isDropped
                            ? "pointer"
                            : "not-allowed" : children.length === 0 ? 'auto' : 'pointer',
                    zIndex: 999,
                    opacity: !isDestination ? (children.length === 0) ? 1 : !isDropped ? 1 : 0.2 : 1,
                    backgroundColor: isDestination && droppedSameSchema ? "rgba(255, 161, 206, 0.1)" : "transparent"
                }}
            >

                <li>
                    <div
                        tabIndex={0}
                        aria-expanded={hasItsChilderen ? open : undefined}
                        onClick={() => hasItsChilderen && toggle(node.label)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                                e.preventDefault();
                                if (hasItsChilderen) toggle(node.label);
                            }
                            if (e.key === 'ArrowRight' && hasItsChilderen && !open) {
                                e.preventDefault();
                                toggle(node.label);
                            }
                            if (e.key === 'ArrowLeft' && hasItsChilderen && open) {
                                e.preventDefault();
                                toggle(node.label);
                            }
                        }}
                        className="tree-node"
                        style={{
                            paddingLeft: `${level * 16 + 8}px`,
                        }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.background = !isDestination && children.length > 0 ? "#f3f3f3" : "transparent";
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.background = "transparent";
                        }}
                    >
                        {hasItsChilderen ? (
                            <img
                                src={Assets.Icons.tree_arrow}
                                className={`tree-chevron ${open ? 'open' : ''}`} />
                        ) : (
                            <img src={node?.isPrimaryKey ? Assets.Icons.primary_key : Assets.Icons.column} className="column-icon" />
                        )}


                        <div className='table-columns'>
                            <div className='destination-dropped-table'>
                                <span
                                    data-tooltip-id={isObject(node.label) ? "my-tooltip" : "na"}
                                    data-tooltip-content={isObject(node.label) ? node.label?.dataType : node?.label}
                                    className={`tree-label ${hasItsChilderen ? 'children' : 'column'}`}>
                                    {isObject(node.label) ? node.label?.columnName : node?.label}
                                </span>
                                <Tooltip id="my-tooltip" place="right" />
                                {
                                    (children && isDestination && (isDropped || droppedSameSchema)) && <img src={Assets.Icons.close_red} className="close-icon-red" onClick={(e) => onClickClose(e, node)} />
                                }
                            </div>
                            {
                                node.isForeignKey && <img src={Assets.Icons.tree_foreign_key} className="foreign-key" />
                            }
                        </div>
                    </div>


                    {hasItsChilderen && (
                        <ul className={`tree-children ${open ? 'open' : ''}`}>
                            {children.map((c) => (
                                <div key={isObject(c.label) ? c.label?.columnName : c.label}>
                                    <TreeNode key={c.label} node={c} level={level + 1} />
                                </div>
                            ))}
                        </ul>
                    )}
                </li>
            </div>
        );
    };



    const validateDroppingTable = ({
        label,
        children
    }) => {

        const destinationTables = getSqlToSqlData("destinationSqlToSqlTables");

        const tableData = destinationTables.find(it => it.label === label);

        if (tableData) {
            let hasSameChildren = areEqualByLabel(children, tableData?.children);

            if (hasSameChildren) {
                return SAME_SCHEMA
            } else {
                return SAME_TABLE_DIFF_SCHEMA
            }

        } else {
            return DIFFERENCE_TABLE_DIFF_SCHEMA
        }

    }

    const areEqualByLabel = (arr1, arr2) => {
        if (arr1.length !== arr2.length) return false;

        let labels1 = arr1.map(it => it.label?.columnName).sort();
        let labels2 = arr2.map(it => it.label?.columnName).sort();

        return labels1.every((label, idx) => label === labels2[idx]);
    }

    const onShowPopup = (validTable, node) => {
        switch (validTable) {
            case SAME_SCHEMA: {
                setSameTableShemaFromSourceAndDest(node)
                break;
            }
            case SAME_TABLE_DIFF_SCHEMA: {
                setPopupData(node)
                setShowPopup(true)
                break;
            }
            case DIFFERENCE_TABLE_DIFF_SCHEMA: {
                setPopupData(node)
                setShowPopup(true)
                break;
            }
        }
    }

    const [{ isOver }, dropRef] = useDrop(() => ({
        accept: ItemType,
        drop: (data) => {
            const validTable = validateDroppingTable(data?.node);
            setValidateTable(validTable)
            onShowPopup(validTable, data?.node)
        },
        collect: (monitor) => ({
            isOver: monitor.isOver(),
        }),
    }));

    const setSameTableShemaFromSourceAndDest = (node) => {
        let destinationTables = getSqlToSqlData('destinationSqlToSqlTables');
        let droppedTables = getSqlToSqlData('droppedSqlToSqlTables');

        let updatedTables = destinationTables.map(item =>
            item?.label === node?.label
                ? { ...item, droppedSameSchema: true, sourceTableId: node?.id, actualTableName: item?.label, }
                : {
                    ...item,
                    actualTableName: item?.label,
                }
        );

        let item = [...droppedTables];
        item.push(node?.id);
        dispatch(saveDroppedSqlToSqlTables(item))

        dispatch(saveDestinationSqlToSqlTables(updatedTables));
    }

    const ReNameTable = ({
        data
    }) => {

        const destinationSqlToSqlTables = useSelector((state) => state?.replications?.destinationSqlToSqlTables ?? []);
        const droppedSqlToSqlTables = useSelector((state) => state?.replications?.droppedSqlToSqlTables ?? []);

        const {
            handleSubmit,
            register,
            formState: { errors },
            setError,
        } = useForm({ mode: "onBlur" });

        const [tableName] = useState(data?.label);

        const dispatch = useDispatch();

        const onSubmit = (value) => {
            if (validateTable === SAME_TABLE_DIFF_SCHEMA && validateHasDestinationTable(value?.tableName)) {
                setError("tableName", { type: "manual", message: "Same table name cannot be dropped in destination. Please rename the table name" });
                return
            }

            let tables = [...destinationSqlToSqlTables];

            const primaryKey = data?.children?.find(it => it.isPrimaryKey);

            tables.push({
                ...data,
                label: value?.tableName,
                isDropped: true,
                actualTableName: data?.label,
                primaryKey: primaryKey?.label?.columnName ?? ''
            });

            let item = [...droppedSqlToSqlTables];
            item.push(data?.id);

            dispatch(saveDroppedSqlToSqlTables(item))
            dispatch(saveDestinationSqlToSqlTables(tables))
            setPopupData(null)
            setShowPopup(false)

            // setError("tableName", { type: "manual", message: "Invalid email" });
        }

        const validateHasDestinationTable = (tableName) => {
            const hasTableAlready = destinationSqlToSqlTables.find(it => it.label === tableName);
            return hasTableAlready ? Object.keys(hasTableAlready).length > 0 : false
        }
        return (
            <div>
                <div className='rename-table-container'>
                    <label className='source-title-rename'>Source Table Name: <label className='rename-table-name'>{data?.label}</label></label>
                    <img
                        alt="modal-close"
                        src={Assets.Icons.close_black}
                        className="modal-close-icon"
                        onClick={() => setShowPopup(null)}
                    />
                </div>
                <div className='mt-3'>
                    <label className='label-title'>Destination Table Name:</label>
                    <FormInput
                        value={tableName}
                        name="tableName"
                        className={'mt-1'}
                        error={errors.tableName}
                        messages={errors}
                        register={register("tableName", {
                            required: "Table Name is required",
                        })} />
                    <div className='button-rename-container'>
                        <PrimaryButton
                            className='button-rename'
                            title={'Create a New Table'}
                            onPress={handleSubmit(onSubmit)}
                        />
                    </div>
                </div>
                <label className="column-title">Columns:</label>
                <div className='row'>
                    {
                        data?.children?.map((it, index) => {
                            return (
                                <div className="col-3 popup-columns-container" key={`${index}`}>
                                    <img src={it?.isPrimaryKey ? Assets.Icons.primary_key : Assets.Icons.column} className="column-icon" alt="column-icon" />
                                    <label
                                        data-tooltip-id={isObject(it.label) ? "my-tooltip-modal" : "na"}
                                        data-tooltip-content={isObject(it.label) ? it.label?.dataType : it?.label}
                                        className='column-keys'>
                                        {isObject(it.label) ? it.label?.columnName : it.label}
                                    </label>
                                    {
                                        it.isForeignKey && <img src={Assets.Icons.tree_foreign_key} className="foreign-key" alt='foreign-key' />
                                    }
                                    <Tooltip id="my-tooltip-modal" place="bottom" />
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        )
    }

    return (
        <div>
            {
                !isDestination ?
                    <div className="tree-container">
                        <ul className="tree-root">
                            {sourceSqlToSqlTables.map((node) => (
                                <div key={isObject(node.label) ? node.label?.columnName : node.label}>
                                    <TreeNode node={node} level={0} />
                                </div>
                            ))}
                        </ul>
                    </div>
                    :
                    <div ref={dropRef} style={{
                    }}>
                        {
                            !isOver ? <div className="tree-container">
                                <ul className="tree-root">
                                    {destinationSqlToSqlTables.map((node) => (
                                        <div key={isObject(node.label) ? node.label?.columnName : node.label}>
                                            <TreeNode node={node} level={0} />
                                        </div>
                                    ))}
                                </ul>
                            </div> :
                                <div className="tree-container drop-tree-zone drop-tree-zone">
                                    Drop the table here
                                </div>
                        }
                    </div>
            }
            <CustomModalComponent show={showPopup} className='custom-modal-children-container-two'>
                <ReNameTable data={popupData} />
            </CustomModalComponent>

        </div>

    );
}

export default SimpleTreeView