class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.tail = null;
        this.size = 0;
    }

    isEmpty() {
        return this.size === 0;
    }

    getSize() {
        return this.size;
    }

    prepend(value) {
        const node = new Node(value);
        if(this.isEmpty()) {
            this.head = node;
            this. tail = node;
            this.size++;
            return
        }
        node.next =this.head
        this.head = node;
        this.size++;
        return;
    }

    append(value) {
        const node = new Node(value);
        if(this.isEmpty()) {
            this.head = node;
            this.tail = node;
            this.size++;
            return;
        }
        this.tail.next = node;
        this.tail = node;
        this.size++;
        return;
    }

    removeFromFront() {
        if(this.isEmpty()) {
            console.log('You are trying to delete a value from empty list')
            return;
        }
        const deletedNode = this.head.value;
        this.head = this.head.next;
        this.size--;
        console.log(`removed ${deletedNode} from the list`);
        return;

    }

    removeFromEnd() {
        if(this.isEmpty()) {
            console.log('You are trying to delete a value from empty list');
            return;
        }
        let deletedNode;
        console.log('tail', this.tail)
        if(this.size === 1) {
            deletedNode  = this.head.value
            this.head = null;
            this.tail = null;
            this.size--;
            console.log(`removed ${deletedNode} from the list`);
            return;
        }
        let prev = this.head;
        while(prev.next != this.tail) {
            prev = prev.next;
        }
        deletedNode = prev.next;
        prev.next = null;
        this.tail = prev;
        this.size--
        console.log(`removed ${deletedNode.value} from the list`);

    }

    print() {
        if(this.isEmpty()) {
            console.log('List is empty');
            return;
        }
        let current = this.head;
        let listString = '';
        while(current) {
            listString = `${listString} ${current.value}`;
            current = current.next;
        }
        console.log(listString);
    }
}

const list = new LinkedList();
console.log(list.isEmpty());
console.log(list.getSize());
list.print();
list.append(10);
list.append(20);
list.append(30);
list.append(40);
list.removeFromEnd();
list.removeFromEnd();
list.removeFromEnd();
list.removeFromEnd();
list.removeFromEnd();



// list.removeFromFront();
// list.removeFromFront();
// list.removeFromFront();
// list.removeFromFront();
// list.removeFromFront();
// list.prepend(10);
// list.prepend(20);
// list.prepend(30);
// list.prepend(40);
// list.removeFromFront();
// list.removeFromFront();
// list.removeFromFront();
// list.removeFromFront();
// list.removeFromFront();
list.print();