// type treeDataType = {
//     id: number,
//     title: string,
//     children?: treeDataType[]
// }

interface treeDataType {
    id: number,
    title: string,
    children?: treeDataType[],
}
const treeDataStructure: treeDataType = {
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
                    children: [],
                },
                {
                    id: 4,
                    title: "Child 1-2",
                    children: [
                        {
                            id: 5,
                            title: "child 1-2-1",
                            children: []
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
                    children: [],
                },
                {
                    id: 8,
                    title: "Child 2-2",
                    children: [],
                },
                {
                    id: 9,
                    title: "Child 2-3",
                    children: [
                        {
                            id: 10,
                            title: "Child 2-3-1",
                            children: [],
                        },
                        {
                            id: 11,
                            title: "Child 2-3-2",
                            children: [],
                        },
                    ],
                },
            ],
        },
    ],
};

const deleteNode = (id:number, node:treeDataType = treeDataStructure) => {
    const foundIndex = node.children?.findIndex(item => item.id === id);

    if(foundIndex !== -1 && foundIndex !== undefined) {
        node?.children?.splice(foundIndex,1);
        console.log(node);
        
        return;
    } else {
        if(node.children) {
            for(let i = 0 ; i < node.children.length ; i++) {
                deleteNode(id,node.children[i]!)
            }
        }
    }
}

deleteNode(6);