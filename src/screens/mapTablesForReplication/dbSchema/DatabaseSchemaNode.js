import { Box, Text, VStack } from "@chakra-ui/react";
import { useState } from "react";
import { useDrag } from "react-dnd";
import { useSelector } from "react-redux";
import { Handle, Position, useReactFlow } from "reactflow";
import Assets from "../../../assets";
import Colors from "../../../theme/colors";

const ItemType = "BOX";

export default function DatabaseSchemaNode({
  data: { tableName, columns, edges = [], foreignKeys, primaryKey },
}) {

  const { getEdges, setEdges } = useReactFlow();


  const [{ isDragging }, dragRef] = useDrag(() => ({
    type: ItemType,
    item: { tableName, columns, foreignKeys, primaryKey },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  // const droppedTables = useSelector((state) => state.replications.droppedTable ?? []) ?? [];
  const tabs = useSelector((state) => state.replications.tabs ?? []) ?? [];
  const activeTab = useSelector((state) => state.replications.activeTab ?? 0) ?? 0;

  const droppedTables = tabs[activeTab]?.droppedTable ?? [];

  const hasEdge = (col, type) => {
    const id = `${type}-${tableName}-${col?.columnName}`;
    return edges.some((e) => e.sourceHandle === id || e.targetHandle === id);
  }

  const isDropped = [...droppedTables].includes(tableName);

  const [isHovered, setIsHovered] = useState(false);

  const [hovered, setHovered] = useState(false);

  const handleMouseEnter = () => {

    const edges = getEdges();
    edges.forEach(edge => {
      if (
        edge.sourceHandle.includes(tableName) ||
        edge.targetHandle.includes(tableName)
      ) {
        const edgeEl = document.querySelector(`path#${edge.id}`);
        if (edgeEl) {
          edgeEl.style.stroke = Colors.PRIMARY_COLOR;
          edgeEl.style.strokeWidth = '2';
        }
      }
    });

  };

  const handleMouseLeave = () => {
    const edges = getEdges();
    edges.forEach(edge => {
      const edgeEl = document.querySelector(`path#${edge.id}`);
      if (edgeEl) {
        edgeEl.style.stroke = '#b1b1b7';
        edgeEl.style.strokeWidth = '1';
      }
    });
  };

  return (
    <div
      ref={isDropped ? null : dragRef}
      style={{
        cursor: isDropped ? "not-allowed" : 'pointer',
        zIndex: 999
      }}
    >
      <Box
        bg="white"
        border="1px solid #ccc"
        borderRadius="md"
        minWidth="200px"
        opacity={isDropped ? 0.5 : 1}
        backgroundColor={"white"}
        className="table-container"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="table-name-scheme">
          <Text fontWeight="bold" textAlign="start" textTransform="capitalize">
            {tableName}
          </Text>
        </div>

        <VStack align="start" spacing={1} position="relative">
          {columns.map((col, index) => (
            <Box
              key={index}
              position="relative"
              display="flex"
              alignItems="center"
              width="100%"
              height="50px"
              className="table-column-scheme"
            >
              {hasEdge(col, "target") && (
                <Handle
                  type="target"
                  position={Position.Left}
                  id={`target-${tableName}-${col?.columnName}`}
                  style={{
                    top: "50%",
                    transform: "translateY(-50%)",
                  }}
                />
              )}

              <div className="column-container">
                <img src={Assets.Icons.column} className="column-icon" />
                <label>
                  {col?.columnName}
                </label>
              </div>
              {hasEdge(col, "source") && (
                <Handle
                  type="source"
                  position={Position.Right}
                  id={`source-${tableName}-${col?.columnName}`}
                  style={{
                    top: "50%",
                    transform: "translateY(-50%)",
                  }}
                />
              )}
            </Box>
          ))}
        </VStack>
      </Box>
    </div>
  );
}
