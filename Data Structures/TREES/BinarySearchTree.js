class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

class BinarySearchTree {
    constructor() {
        this.root = null;
    }

    isEmpty() {
        return this.root === null;
    }

    insert(value) {
        const newNode = new Node(value);
        if(this.isEmpty()) {
            this.root = newNode;
            return;
        } else {
            this.insertNode(this.root, newNode);
        }
    }

    insertNode(root, newNode) {
        if(newNode.value < root.value) {
            if(root.left === null) {
                root.left = newNode;
            } else {
                this.insertNode(root.left, newNode);
            }
        } else {
            if(root.right === null) {
                root.right = newNode;
            } else {
                this.insertNode(root.right, newNode);
            }
        }
    }

    search(root, value) {
        if(!root) {
            return false;
        } else {
            if(root.value === value) {
                return true;
            } else if(value < root.value) {
                return this.search(root.left, value);
            } else {
                return this.search(root.right, value);
            }
        }
    }

    preOrderTraversal(root) {
        if(root) {
            console.log(root.value);
            this.preOrderTraversal(root.left);
            this.preOrderTraversal(root.right);
        }
    }

    inOrderTraversal(root) {
        if(root) {
            this.inOrderTraversal(root.left);
            console.log(root.value);
            this.inOrderTraversal(root.right);
        }
    }

    postOrderTraversal(root) {
        if(root) {
            this.postOrderTraversal(root.left);
            this.postOrderTraversal(root.right);
            console.log(root.value);
        }
    }

    breadFirstTraversal() {
        const queue = [];
        queue.push(this.root);
        while(queue.length) {
            let curr = queue.shift();
            console.log(curr.value);
            if(curr.left) {
                queue.push(curr.left);
            }
            if(curr.right) {
                queue.push(curr.right);
            }
        }
    }

    min(root) {
        if(!root.left) {
            return root.value;
        } else {
            return this.min(root.left);
        }
    }

     max(root) {
        if(!root.right) {
            return root.value;
        } else {
            return this.min(root.right);
        }
    }

    delete(value) {
        this.root = this.deleteNode(this.root, value);
    }

    deleteNode(root, value) {
        if( root === null) {
            return root;
        }
        if(value <root.value) {
            root.left = this.deleteNode(root.left, value);
        } else if(value > root.value) {
            root.right = this.deleteNode(root.right, value);
        } else {
            // case 1: no child
            if(!root.left && !root.right) {
                return null;
            }       
            // case 2: one child
            if(!root.left) {
                return root.right;
            } else if(!root.right) {
                return root.left;
            }
            // case 3: two children
            root.value = this.min(root.right);
            root.right = this.deleteNode(root.right, root.value);
        }
        return root;
    }
}

const bst = new BinarySearchTree();
console.log(`Is the tree empty? ${bst.isEmpty()}`);
// console.log(bst.search(bst.root, 5)); // true
bst.insert(10);
bst.insert(5);
bst.insert(15);
bst.insert(3);
bst.insert(7);
// console.log(`Is the tree empty? ${bst.isEmpty()}`);
// console.log(bst.search(bst.root, 5)); // true
// console.log(bst.search(bst.root, 20)); // false  
// console.log(bst.root)
// bst.preOrderTraversal(bst.root); // 10, 5, 3, 7, 15
// bst.inOrderTraversal(bst.root); // 3, 5, 7, 10, 15
// bst.postOrderTraversal(bst.root); // 3, 7, 5, 15, 10
bst.breadFirstTraversal(); // 10, 5, 15, 3, 7
// console.log(bst.min(bst.root));
// console.log(bst.max(bst.root));

bst.delete(10);
bst.breadFirstTraversal(); // 15, 5, 3, 7