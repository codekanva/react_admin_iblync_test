import Strings from "../../../utils/strings";

const HORIZONTAL_SPACING = 300;
const BASE_NODE_HEIGHT = 50; // For table name + padding
const COLUMN_HEIGHT = 50;
const NODE_VERTICAL_MARGIN = 80; // Space between rows

export function generateNodesAndEdgesFromSchema(schema) {
  const nodes = [];
  const edges = [];
  const tableNameToNodeId = {};

  const columnsPerRow = 3;
  const rowHeights = [];

  // Step 1: Precompute row heights
  const totalRows = Math.ceil(schema.length / columnsPerRow);

  for (let row = 0; row < totalRows; row++) {
    let maxColumnsInRow = 0;

    for (let col = 0; col < columnsPerRow; col++) {
      const index = row * columnsPerRow + col;
      if (index >= schema.length) break;

      const table = schema[index];
      if (table.columns.length > maxColumnsInRow) {
        maxColumnsInRow = table.columns.length;
      }
    }

    const rowHeight = BASE_NODE_HEIGHT + (maxColumnsInRow * COLUMN_HEIGHT) + NODE_VERTICAL_MARGIN;
    rowHeights[row] = rowHeight;
  }

  // Step 2: Calculate cumulative Y positions per row
  const rowYPositions = [];
  let currentY = 0;

  for (let row = 0; row < totalRows; row++) {
    rowYPositions[row] = currentY;
    currentY += rowHeights[row];
  }

  // Step 3: Generate nodes with calculated Y
  schema.forEach((table, index) => {
    const nodeId = (index + 1).toString();
    const row = Math.floor(index / columnsPerRow);
    const col = index % columnsPerRow;

    tableNameToNodeId[table.tableName] = nodeId;

    const node = {
      id: nodeId,
      type: "databaseSchema",
      position: {
        x: col * HORIZONTAL_SPACING,
        y: rowYPositions[row],
      },
      data: {
        tableName: table.tableName,
        columns: table.columns,
        foreignKeys: table.foreignKeys,
        primaryKey: table.primaryKey
      },
    };

    nodes.push(node);
  });

  // Step 4: Generate edges
  schema.forEach((table) => {
    const sourceNodeId = tableNameToNodeId[table.tableName];

    table.foreignKeys?.forEach((fk, fkIndex) => {
      const targetNodeId = tableNameToNodeId[fk.tableName];

      if (sourceNodeId && targetNodeId) {
        edges.push({
          id: `e-${sourceNodeId}-${targetNodeId}-${fkIndex}`,
          source: sourceNodeId,
          sourceHandle: `source-${table.tableName}-${fk.columnName}`,
          target: targetNodeId,
          targetHandle: `target-${fk.tableName}-${fk.primaryColumn}`,
          type: "customEdge",
        });
      }
    });
  });

  return { nodes, edges };
}


export const buildNestedStructure = (input) => {
  const clonedInput = JSON.parse(JSON.stringify(input));
  const output = {};
  const nestedInto = new Set();

  // Map to store children tables for each table
  const childrenMap = [];

  // Reverse lookup: who references whom?
  const findChildrenOf = (parentTableName) => {
    const children = [];

    for (const [tableName, tableData] of Object.entries(clonedInput)) {
      const foreignKeys = tableData.foreignKeys || [];
      for (const fk of foreignKeys) {
        if (fk.tableName === parentTableName && tableName !== parentTableName) {
          children.push(tableName);
          break;
        }
      }
    }

    return children;
  };

  const nestTable = (tableName, parentChain = []) => {
    const table = clonedInput[tableName];
    if (!table) return;

    const children = findChildrenOf(tableName);

    // Store children in childrenMap
    if (!childrenMap.includes(tableName)) {
      childrenMap.push(tableName)
    }

    for (const childTableName of children) {
      if (parentChain.includes(childTableName)) continue; // prevent cycles

      const child = JSON.parse(JSON.stringify(clonedInput[childTableName]));

      // Remove FKs that point back to parent or earlier ancestors
      // child.foreignKeys = (child.foreignKeys || []).filter(
      //   fk => !parentChain.includes(fk.tableName) && fk.tableName !== tableName
      // );

      // Now nest the cleaned child
      if (!table[childTableName]) table[childTableName] = [];
      const alreadyExists = table[childTableName].some(
        existing => JSON.stringify(existing) === JSON.stringify(child)
      );
      if (!alreadyExists) {
        table[childTableName].push(child);
        nestedInto.add(childTableName);

        // 🔁 Recurse with updated ancestry
        nestTable(childTableName, [...parentChain, tableName]);
      }
    }

    // Only include this table in top-level if it's not nested into someone else
    if (!nestedInto.has(tableName)) {
      output[tableName] = table;
    }
  };

  // Process all tables
  Object.keys(clonedInput).forEach((tableName) => {
    nestTable(tableName);
  });

  return {
    item: output,
    childrenTables: childrenMap
  };
};




export const deleteColumnsFromJson = ({ value, depth, src, indexOrName, parentType }) => {
  const traverse = (node, currentDepth = 1) => {
    if (currentDepth > depth || typeof node !== 'object' || node === null) return;

    for (const key in node) {
      const child = node[key];

      if (Array.isArray(child)) {
        if (parentType === 'array' && currentDepth === depth) {
          if (typeof indexOrName === 'number' && child[indexOrName] === value) {
            child.splice(indexOrName, 1);
            if (child.length === 0) delete node[key];
          } else if (typeof indexOrName === 'string') {
            // Handle case when indexOrName is a key (e.g., 'columns')
            if (key === indexOrName) {
              const filtered = child.filter(item => item !== value);
              if (filtered.length === 0) {
                delete node[key];
              } else {
                node[key] = filtered;
              }
            }
          }
        }

        // Recurse into each object in the array
        child.forEach(item => {
          if (typeof item === 'object' && item !== null) {
            traverse(item, currentDepth + 1);
          }
        });
      } else if (typeof child === 'object' && child !== null) {
        traverse(child, currentDepth + 1);
      }
    }
  };

  const clone = structuredClone(src);
  traverse(clone);
  return clone;
};


export const deleteByPath = (obj, path) => {
  const clonedObj = structuredClone(obj);

  const pathParts = path
    .replace(/\[(\d+)\]/g, '.$1') // convert [0] to .0
    .split('.');

  let current = clonedObj;
  for (let i = 0; i < pathParts.length - 1; i++) {
    current = current?.[pathParts[i]];
    if (current === undefined) return clonedObj;
  }

  const lastKey = pathParts[pathParts.length - 1];
  if (Array.isArray(current)) {
    current.splice(Number(lastKey), 1);
  } else {
    delete current[lastKey];
  }

  return clonedObj;
};

export const deepKeyExists = (obj, targetKey) => {
  if (typeof obj !== 'object' || obj === null) return false;

  if (obj.hasOwnProperty(targetKey)) return true;

  for (let key in obj) {
    if (typeof obj[key] === 'object') {
      if (deepKeyExists(obj[key], targetKey)) {
        return true;
      }
    }
  }
  return false;
}

export const extractEntitiesWithColumns = (obj) => {
  const result = [];
  const seen = new Set();

  function recurse(current, key, parentKey) {
    if (current && typeof current === 'object' && key !== 'foreignKeys') {
      if (key && !seen.has(key)) {
        const columns = current;

        const primaryKey = columns["primaryKey"];

        let foreignKey = null;

        if (Array.isArray(current['foreignKeys']) && current['foreignKeys'].length > 0 && parentKey) {
          for (const fk of current['foreignKeys']) {
            if (fk.tableName === parentKey) {
              foreignKey = fk.columnName;
              break;
            }
          }
        }

        result.push({ tableName: key, primaryKey, foreignKey });
        seen.add(key);
      }

      for (const k in current) {
        const value = current[k];
        if (Array.isArray(value)) {
          value.forEach(item => recurse(item, k, key));
        } else if (typeof value === 'object') {
          recurse(value, k, key);
        }
      }
    }
  }

  recurse(obj, null, null);
  return result;
};



export const getTablePaths = (obj, tables, currentPath = '', results = []) => {
  for (let key in obj) {
    const path = currentPath ? `${currentPath}.${key}` : key;

    if (tables.includes(key)) {
      results.push(`${Strings.replaceKey}${key}=${path}`);
    }

    const value = obj[key];
    if (Array.isArray(value)) {
      value.forEach(item => {
        if (typeof item === 'object') {
          getTablePaths(item, tables, path, results);
        }
      });
    } else if (typeof value === 'object' && value !== null) {
      getTablePaths(value, tables, path, results);
    }
  }

  return results;
}
