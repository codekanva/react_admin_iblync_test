import { IconButton } from "@chakra-ui/react";
import {
  EdgeLabelRenderer,
  getBezierPath,
  useReactFlow
} from "reactflow";

export default function CustomEdge(props) {
  const {
    id,
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
    style = {},
    markerEnd,
    data,
  } = props;

  const { setEdges } = useReactFlow();

  const [edgePath, labelX, labelY] = getBezierPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
    sourcePosition,
    targetPosition,
  });

  const isHighlighted = data?.highlight;

  return (
    <>
      <path
        id={id}
        style={{
          ...style,
          stroke: isHighlighted ? "#007bff" : "#b1b1b7",
          strokeWidth: isHighlighted ? 2 : 1,
          fill: "none",
        }}
        className={`react-flow__edge-path ${isHighlighted ? "highlighted-edge" : ""}`}
        d={edgePath}
        markerEnd={markerEnd}
      />

      <EdgeLabelRenderer>
        <IconButton
          aria-label="Delete Edge"
          pos="absolute"
          color="red"
          transform={`translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`}
          pointerEvents="all"
          bg="transparent"
          size="small"

        />
      </EdgeLabelRenderer>
    </>
  );
}
