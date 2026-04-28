import ReactFlow, {
    Handle,
    MarkerType,
    Position
} from 'reactflow';

import 'reactflow/dist/style.css';
import Assets from '../../assets'; // your logo path
import Strings from '../../utils/strings';
import './styles.scss'; // your SCSS file

// Simple box node (Box 1, Box 2)
const SimpleNode = ({ data }) => {

    const {
        isError,
        label,
        count
    } = data

    return (
        <div className="simple-node" style={{
            border: !isError ? "1px solid #4caf50" : "1px solid #f44336"
        }}>
            <Handle type="target" position={Position.Left} style={{ visibility: 'hidden' }} />
            <div className='count-value'>
                <label>{count}</label>
            </div>
            {data.label}
            <Handle type="source" position={Position.Right} style={{ visibility: 'hidden' }} />
        </div>
    )
};

// Diagram node (iBlync with image)
const DiagramNode = ({ data }) => (
    <div className="diagram-node">
        <Handle type="target" position={Position.Left} style={{ visibility: 'hidden' }} />
        <img src={Assets.Images.logo} alt="logo" className="iBlync-logo" />
        <Handle type="source" position={Position.Right} style={{ visibility: 'hidden' }} />
    </div>
);

const nodeTypes = {
    simple: SimpleNode,
    diagram: DiagramNode,
};

// Equal spacing manually set (centered in 600px)
const nodes = [
    {
        id: '1',
        type: 'simple',
        data: { label: 'MySql', isError: false, count: 0 },
        position: { x: 50, y: 100 },
    },
    {
        id: '2',
        type: 'diagram',
        data: { label: 'iBlync Flow' },
        position: { x: 250, y: 100 },
    },
    {
        id: '3',
        type: 'simple',
        data: { label: 'Couchbase', isError: true, count: 9 },
        position: { x: 400, y: 100 },
    },
];

const edges = [
    {
        id: 'e1-2',
        source: '1',
        target: '2',
        animated: true,
        style: {
            stroke: '#4caf50',
            strokeWidth: 2.5,
            strokeDasharray: '5 5',        // Dotted pattern
            animation: 'dashGreen 1s linear infinite' // Animation
        },
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#4caf50',
        },
    },
    {
        id: 'e2-3',
        source: '2',
        target: '3',
        animated: true,
        style: {
            stroke: '#f44336',
            strokeWidth: 2.5,
            strokeDasharray: '5 5',
            animation: 'dashRed 1s linear infinite'
        },
        markerEnd: {
            type: MarkerType.ArrowClosed,
            color: '#f44336',
        },
    },
];

const StackTraceView = ({ isEdit = false, onClickDelete, onClickSave, data }) => {
    return (
        <div>
            <label className='flow-diagram'>Flow Diagram:</label>
            <div style={{ height: 200, width: '100%', display: 'flex', justifyContent: 'center' }}>
                <div style={{ width: 600, pointerEvents: 'none' }}>
                    <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        nodeTypes={nodeTypes}
                        fitView
                        zoomOnScroll={false}
                        panOnScroll={false}
                        panOnDrag={false}
                        zoomOnDoubleClick={false}
                        nodesDraggable={false}
                        nodesConnectable={false}
                        elementsSelectable={false}
                        proOptions={{ hideAttribution: true }}
                    />
                </div>
            </div>
            <hr />
            <label className='flow-diagram mt-1 mb-3'>{Strings.stackTrace}:</label>
            <label style={{ display: 'block', fontFamily: 'monospace', whiteSpace: 'pre-wrap', backgroundColor: '#f8f8f8', padding: '10px', border: '1px solid #ccc', borderRadius: '5px' }}>
                Error: Something went wrong!
                {"\n"}    at App (src/App.js:42:13)
                {"\n"}    at renderWithHooks (react-dom.development.js:16305:18)
                {"\n"}    at mountIndeterminateComponent (react-dom.development.js:20074:13)
                {"\n"}    at beginWork (react-dom.development.js:21587:16)
                {"\n"}    at HTMLUnknownElement.callCallback (react-dom.development.js:4164:14)
                {"\n"}    at Object.invokeGuardedCallbackDev (react-dom.development.js:4213:16)
                {"\n"}    at invokeGuardedCallback (react-dom.development.js:4277:31)
                {"\n"}    at beginWork$1 (react-dom.development.js:27451:7)
                {"\n"}    at performUnitOfWork (react-dom.development.js:26557:12)
                {"\n"}    at workLoopSync (react-dom.development.js:26466:5)
            </label>

        </div>
    );
};

export default StackTraceView;
