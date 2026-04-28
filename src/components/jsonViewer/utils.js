export const isObject = (node) => {
    return Object.prototype.toString.call(node) === '[object Object]';
}

export const stringifyForCopying = (node, space) => {
    try {
        return JSON.stringify(
            node,
            (key, value) => {
                switch (typeof value) {
                    case 'bigint':
                        return String(value) + 'n';
                    case 'number':
                    case 'boolean':
                    case 'object':
                    case 'string':
                        return value;
                    default:
                        return String(value);
                }
            },
            space
        );
    } catch (error) {
        return `${error.name}: ${error.message}` || 'JSON.stringify failed';
    }
}

export const formatPath = (pathArray) => {
    return pathArray.reduce((acc, key) => {
        if (typeof key === 'number') {
            return acc + `[${key}]`
        }
        return acc ? `${acc}.${key}` : key
    }, '')
}