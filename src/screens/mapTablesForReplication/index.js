import { Box } from "@chakra-ui/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { DndProvider, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import ReactFlow, {
  getNodesBounds,
  PanOnScrollMode,
  ReactFlowProvider,
  useReactFlow,
  useStoreApi
} from "reactflow";
import "reactflow/dist/style.css";
import Assets from "../../assets";
import CsvView from "../../components/csvView";
import JsonView from "../../components/jsonViewer";
import '../../components/jsonViewer/style.css';
import ModalComponent from "../../components/modal";
import CustomModalComponent from "../../components/modal/customModal";
import FullScreenModal from "../../components/modal/fullScreenModal";
import PrimaryButton from "../../components/primaryButton";
import ReplicationSave from '../../components/replicationSave';
import Select from "../../components/select";
import Switch from "../../components/switch";
import SimpleTreeView from "../../components/treeView";
import {
  clearMappedData,
  createReplication,
  destinationAPI,
  saveActiveTab,
  saveDestinationSqlToSqlTables,
  saveSourceSqlToSqlTables,
  saveTabs,
  sourceAPI
} from "../../redux/reducers/replicationSlice";
import { getSqlToSqlData, showToast } from "../../utils";
import Strings from "../../utils/strings";
import CustomEdge from "./dbSchema/CustomEdge";
import DatabaseSchemaNode from "./dbSchema/DatabaseSchemaNode";
import {
  buildNestedStructure, deepKeyExists,
  deleteByPath,
  extractEntitiesWithColumns,
  generateNodesAndEdgesFromSchema,
  getTablePaths
} from "./dbSchema/generateNodes";
import './styles.scss';

const nodeTypes = {
  databaseSchema: DatabaseSchemaNode,
};

const ItemType = "BOX";

const edgeTypes = {
  customEdge: CustomEdge,
};

const DropZone = ({
  tables,
  amazonS3FormatType,
  singleJsonAllowed
}) => {

  // const json = useSelector((state) => state.replications.droppedJson ?? {});
  // const actualJson = useSelector((state) => state.replications.actualJson ?? {});
  // const droppedTable = useSelector((state) => state.replications.droppedTable ?? []);
  const tabs = useSelector((state) => state.replications.tabs ?? []) ?? [];
  const activeTab = useSelector((state) => state.replications.activeTab ?? 0) ?? 0;

  const dispatch = useDispatch();

  const jsonRef = useRef({});
  const tabsRef = useRef([]);
  const activeTabRef = useRef(0);

  const handleEdit = (edit) => {
    // setJson(edit.src);
  };

  const handleAdd = (add) => {
    // setJson(add.src);
  };

  const [showReplacedJson, setShowReplacedJson] = useState(false);

  const [replacedJson, setReplacedJson] = useState({
    json: {},
    tableName: '',
    childrenTables: []
  })

  const handleDelete = (del, fullPath = []) => {

    let {
      actualJson,
      droppedJson,
      droppedTable
    } = tabs[activeTab]

    let item = deleteByPath(droppedJson, del);

    let lastItem = fullPath[fullPath.length - 1];

    if (typeof lastItem !== "number") {
      let tableKeys = Object.keys(actualJson);

      const hasTable = tableKeys.includes(lastItem);

      if (hasTable) {
        const checkForeignKeyChecks = deepKeyExists(item, lastItem);

        if (!checkForeignKeyChecks) {

          if (droppedJson[lastItem] === undefined) {
            const droppedTableCopy = [...droppedTable];
            const finalDropped = droppedTableCopy.filter(k => k !== lastItem);
            const actualJSONCopy = { ...actualJson }

            delete actualJSONCopy[lastItem];

            saveTabsMethod({
              actualJson: {
                ...actualJSONCopy
              },

              droppedTable: [...finalDropped],
            })

            // dispatch(saveActualJson({
            //   ...actualJSONCopy
            // }))


            // dispatch(saveMultipleDroppedTable([...finalDropped]))

          } else {
            let {
              actualJson,
              droppedJson,
              droppedTable
            } = tabs[activeTab]
            const multipleTableKeys = Object.keys(droppedJson[lastItem]);

            const hasMultipleTables = multipleTableKeys.filter(it => it !== "columns" && it !== "foreignKeys") ?? [];

            hasMultipleTables.push(lastItem);

            const result = droppedTable.filter(item => !hasMultipleTables.includes(item));


            const actualJSONCopy = { ...actualJson }

            hasMultipleTables.forEach(key => {
              delete actualJSONCopy[key];
            });


            saveTabsMethod({
              actualJson: {
                ...actualJSONCopy
              },

              droppedTable: [...result],
            })

            // dispatch(saveMultipleDroppedTable([...result]));

            // dispatch(saveActualJson({
            //   ...actualJSONCopy
            // }))
          }

        }
      }

    }

    // dispatch(replaceDroppedJson({
    //   ...item
    // }))

    setTimeout(() => {
      saveTabsMethod({
        droppedJson: {
          ...item
        }
      })
    }, 50);


  };

  useEffect(() => {
    jsonRef.current = tabs[activeTab]?.actualJson;
    tabsRef.current = tabs
    activeTabRef.current = activeTab
  }, [tabs, activeTab])

  const dropJson = (values, currentJson) => {
    const {
      tableName,
      columns,
      foreignKeys,
      primaryKey
    } = values;

    let columnsObject = {}

    for (let i = 0; i < columns.length; i++) {
      const element = columns[i]?.columnName;
      columnsObject = {
        ...columnsObject,
        [element]: '',
      }
    }
    let finalJson = {
      ...currentJson,
      [tableName]: {
        ...columnsObject,
        foreignKeys,
        primaryKey
      }
    }

    const {
      item,
      childrenTables
    } = buildNestedStructure(finalJson);

    let hasMoreThanTwoKeys = Object.keys(item).length > 1;

    if (Object.keys(jsonRef.current).length > 0 && singleJsonAllowed) {

      let json = {
        [tableName]: {
          ...columnsObject,
          foreignKeys,
          primaryKey
        }
      }

      setReplacedJson({
        json: {
          ...json
        },
        tableName: tableName,
        childrenTables: []
      });

      setShowReplacedJson(true);
      return
    }

    if (hasMoreThanTwoKeys) {
      let json = {
        [tableName]: {
          ...item[tableName],
          primaryKey
        }
      }

      setReplacedJson({
        json: {
          ...json
        },
        tableName: tableName,
        childrenTables: childrenTables
      });

      setShowReplacedJson(true);

    } else {
      saveTabsMethod({
        actualJson: {
          ...finalJson
        },
        droppedJson: {
          ...item
        },
      }, tableName)

      // dispatch(replaceDroppedJson({
      //   ...item
      // }))

      // dispatch(saveActualJson({
      //   ...finalJson
      // }))

      // dispatch(saveDroppedTable(tableName))
    }

  }


  const saveTabsMethod = (updatedValues, tableName) => {

    let items = [...tabsRef.current];

    if (tableName) {
      let updatedTabs = items.map((it, index) => {
        if (index === activeTabRef.current) {
          return {
            ...it,
            ...updatedValues,
            droppedTable: [...(it.droppedTable ?? []), tableName],
          }
        } else {
          return {
            ...it
          }
        }
      });
      dispatch(saveTabs(updatedTabs))

    } else {
      let updatedTabs = items.map((it, index) => {
        if (index === activeTabRef.current) {
          return {
            ...it,
            ...updatedValues,
          }
        } else {
          return {
            ...it
          }
        }
      });
      dispatch(saveTabs(updatedTabs))

    }

  }


  const [{ isOver }, dropRef] = useDrop(() => ({
    accept: ItemType,
    drop: (data) => {
      // showLoader(true)
      dropJson(data, jsonRef.current)
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const onPressYes = () => {

    const {
      json,
      tableName,
      childrenTables
    } = replacedJson

    saveTabsMethod({
      actualJson: {
        ...json
      },
      droppedJson: {
        ...json
      },
      droppedTable: childrenTables && childrenTables.length > 0 ? childrenTables : [tableName],
    })
    // dispatch(replaceDroppedJson({
    //   ...json
    // }))

    // dispatch(saveActualJson({
    //   ...json
    // }))

    // dispatch(removeAllDroppedTable());

    // dispatch(saveDroppedTable(tableName));

    setShowReplacedJson(false)
  }

  return (
    <div ref={dropRef} style={{
      height: '100%',
      marginLeft: "20px",
      marginTop: "20px"
    }}>

      {
        !isOver ?
          <div>
            {
              amazonS3FormatType === 'json' ?
                <JsonView
                  src={tabs[activeTab]?.droppedJson}
                  editable
                  onDelete={handleDelete}
                  onEdit={handleEdit}
                  onAdd={handleAdd}
                />
                :
                <CsvView data={tabs[activeTab]?.droppedJson} />
            }
          </div>

          :

          <div className="drop-zone">
            Drop the table here
          </div>

      }

      <ModalComponent
        show={showReplacedJson}
        label={Strings.replace_json}
        isPrimary={true}
        onClickPrimary={() => onPressYes()}
        onClickSecondary={() => {
          setShowReplacedJson(false)
        }}
      >
        {Strings.confirmReplaceJson}
      </ModalComponent>

    </div>
  );
};

const DragZone = ({
  tables,
  isFullScreen
}) => {

  const { nodes, edges } = generateNodesAndEdgesFromSchema(tables);


  const nodesWithEdges = nodes.map((node) => ({
    ...node,
    data: {
      ...node.data,
      edges: edges.filter(
        (e) => e.source === node.id || e.target === node.id
      )
    }
  }));


  const onConnect = useCallback(
    (connection) => {
      const edge = {
        ...connection,
        animated: true,
        id: `${edges.length} + 1`,
        type: "customEdge",
      };
      // setEdges((prevEdges) => addEdge(edge, prevEdges));
    },
    [edges]
  );
  const [{ isOver }, dropRef] = useDrop(() => ({
    accept: ItemType,
    drop: () => {
      alert("Dropped into ReactFlow!");
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  }));

  const { getViewport, setViewport } = useReactFlow();

  const [translateExtent, setTranslateExtent] = useState({
    first: Infinity,
    second: Infinity,
  });

  const store = useStoreApi();

  return (
    <Box
      width="100%"
      height={isFullScreen ? "100vh" : "68vh"}
      maxW="100%"
      overflow="auto"
    >
      <ReactFlow
        translateExtent={[
          [0, -50],
          [translateExtent.first, translateExtent.second],
        ]}
        nodes={nodesWithEdges}
        edges={edges}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        nodesDraggable={isFullScreen}
        zoomOnScroll={isFullScreen}
        zoomOnPinch={isFullScreen}
        proOptions={{
          hideAttribution: !isFullScreen
        }}
        panOnDrag={isFullScreen}
        panOnScroll={!isFullScreen}
        panOnScrollMode={PanOnScrollMode.Free}
        preventScrolling={isFullScreen}
        zoomOnDoubleClick={isFullScreen}
        fitView
        onInit={() => {
          const { nodeInternals } = store.getState();
          const nodes = Array.from(nodeInternals).map(([, node]) => node);

          if (nodes.length > 0) {
            const bounds = getNodesBounds(nodes);

            setTranslateExtent({
              first: bounds.width + bounds.x,
              second: bounds.height + bounds.y + 100,
            });
          }

          const { x } = getViewport();

          setViewport({
            x: x - 80,
            y: 20,
            zoom: 0.7,
          });
        }}
      >

      </ReactFlow>
    </Box>
  );
};

const MapTablesForReplication = () => {

  const navigate = useNavigate()

  const location = useLocation();

  const dispatch = useDispatch();

  const tables = location.state?.mapTable || [];
  const destinationTables = location.state?.destinationTables || [];
  const destinationSqlToSqlTables = location.state?.destinationSqlToSqlTables || [];
  const sqlToSqlModeTables = location.state?.sqlToSqlModeTables || [];

  const replicationName = location.state?.replication || "";
  const destDt = location.state?.destDt || null;
  const srcDt = location.state?.srcDt || null;
  const destinationCollections = location.state?.destinationCollections || [];
  const selectedDestDbType = location.state?.selectedDestDbType || null;
  const selectedSrcDbType = location.state?.selectedSrcDbType || null;
  const fileCompressionType1 = location.state?.fileCompressionType1 || null;
  const destFolderPath = location.state?.destFolderPath || null;
  const destMaximumRecordPerFile = location.state?.destMaximumRecordPerFile || null;

  const hideTabs = /^(restApi|amazonS3|mysql|oracle|postgres|sqlServer|db2|bigQuery)$/i.test(selectedDestDbType);

  const sqlToSqlMode = /^(bigQuery)/.test(selectedDestDbType) || /^(mysql|oracle|postgres|sqlServer|db2)$/i.test(selectedSrcDbType) && /^(mysql|oracle|postgres|sqlServer|db2)$/i.test(selectedDestDbType);
  const [globalToggleValue, setGlobalToggleValue] = useState(false)

  const amazonDestination = /^(amazonS3)$/i.test(selectedDestDbType);
  const restApiDestination = /^(restApi)$/i.test(selectedDestDbType);

  const [showReplication, setShowReplication] = useState(false)
  const [replicationFailed, setReplicationFailed] = useState(false)
  const [currentTableName, setCurrentTableName] = useState('')
  const [showFullScreenModal, setShowFullScreenModal] = useState(null)
  const [selectedDestTable, setSelectedDestTable] = useState(null)

  const json = useSelector((state) => state?.replications?.droppedJson ?? {});
  const droppedTable = useSelector((state) => state?.replications?.droppedTable ?? []) ?? []
  const droppedSqlToSqlTables = useSelector((state) => state?.replications?.droppedSqlToSqlTables ?? []) ?? []


  const tabs = useSelector((state) => state?.replications?.tabs ?? []) ?? []

  const activeTab = useSelector((state) => state?.replications?.activeTab ?? 0) ?? 0

  const tabsContainerRef = useRef(null);

  const tabsRef = useRef([]);

  const stepOne = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        resolve(true)
      }, 2000);
    })
  }

  const amazonS3Option = [
    {
      label: 'JSON',
      value: 'json'
    },
    {
      label: 'CSV',
      value: 'csv'
    }
  ]
  const [amazonS3FormatType, setAmazonS3FormatType] = useState({
    label: 'JSON',
    value: 'json'
  })

  const stepTwo = (request) => {

    let droppedTablesDocument = `${request?.topicToSubDocumentPath}`.split(",")

    let documentType = Array.isArray(droppedTablesDocument) ? droppedTablesDocument.length > 1 ? 'SUBDOCUMENT' : 'DOCUMENT' : 'DOCUMENT';

    return new Promise(async (resolve, reject) => {
      let finalRequest = {
        blyncReplication: {
          ...request
        },
        topicToCollections: request?.topicToCollections,
        database: request?.database,
        topicToDocumentId: request?.topicToDocumentId,
        destinationTable: request?.destinationTable,
        documentType,
        topicToSubDocumentOperation: request?.topicToSubDocumentOperation,
        topicToSubDocumentPath: request?.topicToSubDocumentPath,
        ...request,

      }
      sourceAPI(finalRequest).then(res => {
        resolve(res)
      }).catch(err => {
        resolve(false)
      })
    })

  }

  const stepThree = (request) => {


    let droppedTablesDocument = `${request?.topicToSubDocumentPath}`.split(",")

    let documentType = Array.isArray(droppedTablesDocument) ? droppedTablesDocument.length > 1 ? 'SUBDOCUMENT' : 'DOCUMENT' : 'DOCUMENT';

    return new Promise(async (resolve, reject) => {
      let finalRequest = {
        blyncReplication: {
          ...request
        },
        topicToCollections: request?.topicToCollections,
        database: request?.database,
        topicToDocumentId: request?.topicToDocumentId,
        destinationTable: request?.destinationTable,
        documentType,
        topicToSubDocumentOperation: request?.topicToSubDocumentOperation,
        topicToSubDocumentPath: request?.topicToSubDocumentPath,
        ...request
      }

      destinationAPI(finalRequest).then(res => {
        resolve(res)
      }).catch(err => {
        resolve(false)
      })

    })
  }

  const stepFour = (request) => {
    return new Promise((resolve, reject) => {
      createReplication(request).then(res => {
        dispatch(clearMappedData())
        // setTimeout(() => {
        //   setSuccess(true)
        // }, 3000);
        resolve(true)
      }).catch(_err => {
        resolve(false)
      })
    })
  }

  const initialSteps = [
    {
      text: "Initializing Replication",
      status: "idle",
      completedText: 'Replication Initialized',
      method: stepOne,
      stepKey: "init"
    },
    {
      text: "Connecting to Source...",
      status: "idle",
      completedText: 'Connected to Source Successfully.',
      errorText: "Error connecting to source",
      method: stepTwo,
      stepKey: "source"
    },
    {
      text: "Connecting to Destination...",
      status: "idle",
      completedText: 'Connected to Destination Successfully',
      errorText: "Error connecting to destination",
      method: stepThree,
      stepKey: "destination"
    },
    {
      text: "Saving Replication...",
      status: "idle",
      completedText: 'Replication Saved.',
      errorText: "Error saving replication",
      method: stepFour,
      stepKey: "save"
    },
  ];

  const [steps, setSteps] = useState(initialSteps);

  const [success, setSuccess] = useState(false);

  const [failed, setFailed] = useState(false);

  useEffect(() => {
    tabsRef.current = tabs
  }, [tabs])

  const onPressCreateReplication = async () => {

    setReplicationFailed(false);
    let {
      isValid,
      requests
    } = await validateTabs(hideTabs);

    if (isValid) {

      const baseSteps = steps.map(step => ({
        ...step,
        status: 'idle'
      }));


      setShowReplication(true)

      mainLoop: for (let i = 0; i < requests.length; i++) {
        const element = requests[i];

        const freshSteps = baseSteps.map(step => ({ ...step, status: 'idle' }));
        await new Promise(resolve => {
          setSteps(freshSteps);
          setTimeout(resolve, 0);
        });

        const tabIndexValue = parseInt(element.tabIndex) - 1;



        setCurrentTableName(element?.destinationTable);

        for (let j = 0; j < steps.length; j++) {
          const item = steps[j];

          try {
            if (item.stepKey === "source" && i !== 0) {
              updateSteps(j, "success");
            } else {
              updateSteps(j, "loading");

              const { method } = item;
              const status = await method(element);

              updateSteps(j, status ? "success" : "failed");

              if (!status) {
                saveTabsMethod({ status: "failed" }, tabIndexValue);
                setReplicationFailed(true);
                break mainLoop
              }

              if (j === (steps.length - 1)) {
                saveTabsMethod({ status: "success" }, tabIndexValue);
              }
            }

          } catch (e) {
            saveTabsMethod({ status: "failed" }, tabIndexValue);
            setReplicationFailed(true);
            updateSteps(j, "failed");
          }
        }
      }

      // for (let i = 0; i < initialSteps.length; i++) {
      //   const element = initialSteps[i];
      //   updateSteps(i, "loading");
      //   const {
      //     method
      //   } = element

      //   let status = await method(request)

      //   updateSteps(i, status ? "success" : "failed");

      //   if (!status) {
      //     setFailed(true)
      //     break;
      //   };
      // }
    }

  }

  const saveTabsMethod = (updatedValues, i) => {

    let updatedTabs = tabsRef.current.map((it, index) => {
      if (index === i) {
        return {
          ...it,
          ...updatedValues,
        }
      } else {
        return {
          ...it
        }
      }
    });

    dispatch(saveTabs(updatedTabs))

  }

  const validateTabs = (singleTabsAllowed) => {

    if (sqlToSqlMode) {

      if (droppedSqlToSqlTables.length === 0) {
        showToast(`Please drop at least one table in the destination`, "error");
        return { isValid: false };
      }

      let topicToCollectionsReplication = replicationName + "_" + srcDt?.datasourceName;

      let schemaCheck = srcDt?.schema?.replace(/\s+/g, "") ?? "";

      let dataset = destDt?.schema?.replace(/\s+/g, "") ?? "";

      let destinationSqlTables = getSqlToSqlData('destinationSqlToSqlTables');

      let droppedTablesForSqlToSql = destinationSqlTables.filter(it => it.isDropped || it.droppedSameSchema);

      let topicToCollections = "";

      let topicToDatasets = "";

      let topicToTable = "";

      let topicToPk = "";

      let sqlToSqlCDCTables = [];

      let tableIncludeList = "";

      let tableNameFormat = "";

      let tablePrimaryKeys = "";

      for (let i = 0; i < droppedTablesForSqlToSql.length; i++) {
        const {
          label,
          actualTableName,
          primaryKey
        } = droppedTablesForSqlToSql[i];

        let topic = ""

        if (schemaCheck) {
          topic = `${topicToCollectionsReplication}.${schemaCheck}.${actualTableName}`
        } else {
          topic = `${topicToCollectionsReplication}.${actualTableName}`
        }

        sqlToSqlCDCTables.push(label);
        topicToCollections += `${topic}=${label}${i == tables.length - 1 ? '' : ','}`;
        topicToDatasets += `${topic}=${dataset}${i == tables.length - 1 ? '' : ','}`;
        topicToTable += `${topic}=${label}${i == tables.length - 1 ? '' : ','}`;
        topicToPk += `${topic}=${primaryKey}${i == tables.length - 1 ? '' : ','}`;

        tablePrimaryKeys += `${primaryKey}${i == tables.length - 1 ? '' : ','}`
        tableIncludeList += `${schemaCheck ? (schemaCheck + '.') : ''}${label},`;
        tableNameFormat += `${dataset ? (dataset + '.') : ''}${label},`;

      }

      let request = {
        replicationName,
        destDtId: {
          id: destDt?.id
        },
        srcDtId: {
          id: srcDt?.id,
          ...srcDt
        },
        topicToCollections,
        topicToDatasets,
        topicToTable,
        topicToPk,
        sourceSchema: schemaCheck,
        droppedTable: sqlToSqlCDCTables,
        sqlToSqlMode: true,
        tableIncludeList: tableIncludeList.slice(0, -1),
        tableNameFormat: tableNameFormat.slice(0, -1),
        sourceServiceAccount: srcDt?.serviceAccount,
        destinationServiceAccount: destDt?.serviceAccount,
        tablePrimaryKeys
      }

      let requests = []

      requests.push(request);

      return { isValid: true, requests };
    } else {
      let requests = [];

      let schemaCheck = srcDt?.schema?.replace(/\s+/g, "") ?? "";

      let destinationSchemaCheck = destDt?.schema?.replace(/\s+/g, "") ?? "";

      let tableIncludeList = "";

      let tableNameFormat = "";

      tabs.forEach(it => {
        let tables = extractEntitiesWithColumns(it.droppedJson);

        tableIncludeList += tables
          .map(itx => `${schemaCheck ? (schemaCheck + '.') : ''}${itx.tableName},`)
          .join('');

      })

      for (let i = 0; i < tabs.length; i++) {
        const {
          title,
          droppedJson,
          droppedTable,
          status
        } = tabs[i];

        if (status !== 'success' && status !== 'failed') {

          if (!singleTabsAllowed && (!title || title === 'New Tab')) {
            showToast(`Please select a table in the destination at tab ${i + 1}`, "error");
            return { isValid: false };
          }

          if (!droppedJson || Object.keys(droppedJson).length === 0) {
            if (singleTabsAllowed) {
              showToast(`Please drop at least one table in the destination`, "error");
            } else {
              showToast(`Please drop at least one table in the destination at tab "${title}"`, "error");
            }
            return { isValid: false };
          }

          let tables = extractEntitiesWithColumns(droppedJson);


          let topicToCollections = "";
          let database = "";
          let topicToDocumentId = "";
          let topicToSubDocumentOperation = "";
          let writeToStrategy = "";
          let topicToUniqueDocumentKeyCheck = "";


          const {
            bucketName,
            schema,
            databaseName
          } = destDt;

          let bucketNameCheck = bucketName ?? databaseName ?? "";

          let topicToCollectionsReplication = replicationName + "_" + srcDt?.datasourceName;

          let parentTable = Object.keys(droppedJson)[0];


          const topicPrefix = schemaCheck
            ? `${topicToCollectionsReplication}.${schemaCheck}`
            : topicToCollectionsReplication;

          topicToCollections = tables
            .map(({ tableName }) => {
              const topic = `${topicPrefix}.${tableName}`;
              return `${topic}=${bucketNameCheck}${bucketNameCheck ? "." : ""}${schema}.${title}`;
            })
            .join(",");

          database = tables
            .map(({ tableName }) => {
              const topic = `${topicPrefix}.${tableName}`;
              return `${topic}=${bucketNameCheck}${bucketNameCheck ? "." : ""}${schema}`;
            })
            .join(",");

          topicToDocumentId = tables
            .map(({ tableName, primaryKey, foreignKey }) => {
              const topic = `${topicPrefix}.${tableName}`;
              const key = foreignKey || primaryKey;
              return `${topic}=\${/${key}}`;
            })
            .join(",");

          writeToStrategy = tables
            .map(({ tableName }) => {
              const topic = `${topicPrefix}.${tableName}`;
              const strategy = tableName !== parentTable ? "ARRAY_UNIQUE_APPEND" : "UPSERT";
              return `${topic}=${strategy}`;
            })
            .join(",");

          if (tables.length > 1) {
            topicToSubDocumentOperation = tables
              .map(({ tableName }) => {
                const topic = `${topicPrefix}.${tableName}`;
                const strategy = tableName !== parentTable ? "ARRAY_UNIQUE_APPEND" : "UPSERT";
                return `${topic}=${strategy}`;
              })
              .join(",");

            topicToUniqueDocumentKeyCheck = tables
              .filter(({ tableName }) => tableName !== parentTable)
              .map(({ tableName, primaryKey }) => {
                const topic = `${topicPrefix}.${tableName}`;
                return `${topic}=${primaryKey}`;
              })
              .join(",");
          }

          let topicToSubDocumentPath = "";
          let documentPathToUpdate = "";

          const topicSchema = schemaCheck
            ? `${topicToCollectionsReplication}.${schemaCheck}`
            : `${topicToCollectionsReplication}`;

          const tablePaths = getTablePaths(droppedJson, droppedTable);

          const updatedPaths = tablePaths
            .map((element) =>
              `${element}`.replace(Strings.replaceKey, `${topicSchema}.`)
            )
            .join(",");

          if (tables.length > 1) {
            topicToSubDocumentPath = updatedPaths;
          }
          documentPathToUpdate = updatedPaths;

          let request = {
            replicationName,
            destDtId: {
              id: destDt?.id
            },
            srcDtId: {
              id: srcDt?.id,
              ...srcDt
            },
            mappedTable: `${JSON.stringify(droppedJson)}`.replaceAll("\"", "'"),
            topicToCollections,
            database,
            topicToDocumentId,
            destinationTable: title,
            topicToSubDocumentOperation,
            writeToStrategy,
            documentPathToUpdate,
            topicToSubDocumentPath,
            topicToUniqueDocumentKeyCheck,
            tabIndex: `${i + 1}`,
            fileCompressionType1: fileCompressionType1,
            maxRecordPerFile: destMaximumRecordPerFile,
            folderPathTemplate: destFolderPath,
            droppedTable: droppedTable,
            sourceSchema: schemaCheck,
            sqlToSqlMode: false,
            tableIncludeList: tableIncludeList.slice(0, -1),
            tableNameFormat: tableNameFormat
          }

          requests.push(request)
        }

      }

      return { isValid: true, requests };
    }

  };


  const updateSteps = (i, status) => {
    setSteps(prev => {
      const updated = [...prev];
      updated[i].status = status;
      return updated;
    });
  };

  useEffect(() => {
    dispatch(saveDestinationSqlToSqlTables(destinationSqlToSqlTables))
    dispatch(saveSourceSqlToSqlTables(sqlToSqlModeTables))
    return () => {
      dispatch(clearMappedData())
    }
  }, [])

  const handleAddTab = () => {
    const newTab = {
      title: "New Tab",
      json: {},
      destinationTable: null,
      droppedTable: [],
      actualJson: {},
      droppedJson: {},
      status: ''
    };
    let items = [...tabs]
    items.push(newTab)
    dispatch(saveTabs(items));
    dispatch(saveActiveTab(tabs.length));
    setTimeout(() => {
      if (tabsContainerRef.current) {
        tabsContainerRef.current.scrollTo({
          left: tabsContainerRef.current.scrollWidth,
          behavior: 'smooth',
        });
      }
    }, 0);
  };

  const handleRemoveTab = (index) => {
    const newTabs = tabs.filter((_, i) => i !== index);
    dispatch(saveTabs(newTabs))

    if (activeTab === index) {
      dispatch(saveActiveTab(Math.max(0, index - 1)));
    } else if (index < activeTab) {
      dispatch(saveActiveTab(prev => prev - 1));
    }
  };

  const onChangeDestinationTable = (e) => {
    const updatedTabs = tabs.map((tab, index) => {
      if (index === activeTab) {
        return {
          ...tab, // clone to avoid mutation
          title: e?.label ?? 'New Tab',
          destinationTable: e
        };
      }
      return tab;
    });
    dispatch(saveTabs(updatedTabs))
  }

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="top-map-container">
        <div className="create-replication-header">
          <img
            src={Assets.Icons.back_arrow}
            alt="back-arrow"
            className="back-arrow"
            onClick={() => navigate(-1)} />
          <label className="create-replication-title">{Strings.mapTables}</label>
        </div>
        <div>
          <PrimaryButton
            title={Strings.createReplication}
            onPress={() => onPressCreateReplication()}
          />
        </div>
      </div>
      <div className="map-tables-container">
        <div className="source-tables">
          <div className="source-container">
            <label className="title-source">Source</label>
            <div>
              <img
                onClick={() => setShowFullScreenModal("source")}
                src={Assets.Icons.expand}
                className="expand-icon"
                alt="Expand" />
            </div>
          </div>
          {(!showFullScreenModal && !sqlToSqlMode) && <ReactFlowProvider>
            <DragZone tables={tables} isFullScreen={false} />
          </ReactFlowProvider>}

          {
            sqlToSqlMode &&
            <SimpleTreeView
              isDestination={false} />
          }
        </div>
        <div className="destinations-tables">
          {!hideTabs && <div className="tabs-container" ref={tabsContainerRef}>
            {
              tabs.map((it, index) => (
                <div
                  key={index}
                  className={`tab-item ${index === activeTab ? 'active' : ''}`}
                  onClick={() => dispatch(saveActiveTab(index))}
                >
                  <label className="tab-title">{`${it?.title}`}</label>
                  {tabs.length > 1 && <img
                    src={Assets.Icons.close_grey_tab}
                    alt="close-red"
                    className="close-red"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRemoveTab(index);
                    }}
                  />}
                  <div className="tab-divider" />
                </div>
              ))
            }

            <div className={`tab-add-item`} onClick={handleAddTab} >
              <img
                src={Assets.Icons.add}
                alt="add-tab"
                className="add-tab"
              />
            </div>
          </div>}
          {(!hideTabs || sqlToSqlMode) && <div className="destination-container">
            <div className="destination-title-container">
              <label className="title-destination">Destination</label>
              {
                !hideTabs &&
                <div className="col-5">
                  <Select
                    options={destinationCollections}
                    placeholder={'Select destination table'}
                    value={tabs[activeTab]?.destinationTable}
                    onChange={(e) => {
                      onChangeDestinationTable(e)
                      setSelectedDestTable(e)
                    }} />
                </div>
              }
              {
                sqlToSqlMode && !/^(bigQuery)/.test(selectedDestDbType) &&
                <div className="col-5 bi-directional-container">
                  <Switch
                    value={globalToggleValue}
                    onChange={(e) => setGlobalToggleValue(e)} />
                  <div className="bi-directional-text-container">
                    <label className="bi-directional-text">{"("}</label>
                    <img src={Assets.Icons.bi_directional} alt="bi-directional" className="bi-directional" />
                    <label className="bi-directional-text">{" Bi-Directional )"}</label>
                  </div>
                </div>
              }
            </div>

            {sqlToSqlMode && <div>
              <img
                onClick={() => setShowFullScreenModal("destination")}
                src={Assets.Icons.expand}
                className="expand-icon"
                alt="Expand" />
            </div>}
          </div>}

          {/* {(!amazonDestination && !restApiDestination) && <div className="destination-container">
            <label className="title-destination">Destination</label>
            <div className="col-5">
              <Select
                options={destinationCollections}
                placeholder={'Select destination table'}
                value={tabs[activeTab]?.destinationTable}
                onChange={(e) => {
                  onChangeDestinationTable(e)
                  setSelectedDestTable(e)
                }}  />
            </div>
          </div>} */}

          {amazonDestination && <div className="destination-container">
            <label className="title-destination">Format</label>
            <div className="col-5">
              <Select
                options={amazonS3Option}
                placeholder={'Select Format'}
                value={amazonS3FormatType}
                onChange={(e) => {
                  setAmazonS3FormatType(e)
                }} />
            </div>
          </div>}


          {!sqlToSqlMode && <DropZone
            tables={tables}
            amazonS3FormatType={amazonS3FormatType?.value ?? 'json'}
            singleJsonAllowed={hideTabs}
          />}

          {
            sqlToSqlMode &&
            <SimpleTreeView
              isDestination={true} />
          }
        </div>

      </div>

      <CustomModalComponent show={showReplication}>
        <ReplicationSave
          steps={steps}
          success={success}
          replicationFailed={replicationFailed}
          sqlToSqlMode={sqlToSqlMode}
          failed={failed}
          currentTableName={currentTableName}
          onDiscard={() => {
            setSuccess(false);
            setFailed(false);
            setShowReplication(false)
          }}
          onDismiss={() => {
            dispatch(saveTabs([]))
            dispatch(saveActiveTab(0))
            setSuccess(false);
            setFailed(false);
            setShowReplication(false)
          }}
          onPressContinue={() => {
            onPressCreateReplication()
          }} />


      </CustomModalComponent>

      <FullScreenModal show={showFullScreenModal !== null}>
        <img
          src={Assets.Icons.close_black}
          alt="close-icon"
          className="full-screen-close-icon"
          onClick={() => setShowFullScreenModal(null)} />
        <ReactFlowProvider>
          <DragZone tables={showFullScreenModal === "source" ? tables : destinationTables} isFullScreen={true} />
        </ReactFlowProvider>
      </FullScreenModal>


    </DndProvider >
  );
};

export default MapTablesForReplication;