"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const treeDataStructure = {
    id: 1,
    title: "root",
    children: [
        {
            id: 2,
            title: "Child 1",
            children: [
                {
                    id: 3,
                    title: "Child 1-1",
                },
                {
                    id: 4,
                    title: "Child 1-2",
                    children: [
                        {
                            id: 5,
                            title: "child 1-2-1",
                        }
                    ],
                },
            ],
        },
        {
            id: 6,
            title: "Child 2",
            children: [
                {
                    id: 7,
                    title: "Child 2-1",
                },
                {
                    id: 8,
                    title: "Child 2-2",
                },
                {
                    id: 9,
                    title: "Child 2-3",
                    children: [
                        {
                            id: 10,
                            title: "Child 2-3-1",
                        },
                        {
                            id: 11,
                            title: "Child 2-3-2",
                        },
                    ],
                },
            ],
        },
    ],
};
///////DELETE Node
const deleteNode = (id, node = treeDataStructure) => {
    if (!node.children)
        return false;
    const foundIndex = node.children.findIndex(item => item.id === id);
    if (foundIndex !== -1 && foundIndex !== undefined) {
        node.children.splice(foundIndex, 1);
        return true;
    }
    for (const child of node.children) {
        if (deleteNode(id, child))
            return true;
    }
    return false;
};
deleteNode(6);
///////ADD Node
let nextId = 12;
const addNode = (parentId, newNodeData, index, node = treeDataStructure) => {
    if (node.id === parentId) {
        node.children ??= [];
        const newNode = {
            id: nextId++,
            ...newNodeData,
        };
        if (index === undefined)
            node.children.push(newNode);
        else
            node.children.splice(index, 0, newNode);
        return true;
    }
    if (node.children) {
        for (const child of node.children) {
            if (addNode(parentId, newNodeData, index, child)) {
                return true;
            }
        }
    }
    return false;
};
addNode(2, { title: "New Child" }, 1);
addNode(5, { title: "New Child Add in last" });
//////UPDATE Node
const updateNodeType = (id, changes, node = treeDataStructure) => {
    if (node.id === id) {
        Object.assign(node, changes);
        return true;
    }
    if (!node.children)
        return false;
    for (const child of node.children) {
        if (updateNodeType(id, changes, child))
            return true;
    }
    return false;
};
updateNodeType(2, { title: "change title of child with id equal 2" });
//# sourceMappingURL=practise-2-1.js.map