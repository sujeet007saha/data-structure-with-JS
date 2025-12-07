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
            return;
        }
        const deletedNode = this.head.value;
        this.head = this.head.next;
        this.size--;
        return;

    }

    removeFromEnd() {
        if(this.isEmpty()) {
            return;
        }
        let deletedNode;
        if(this.size === 1) {
            deletedNode  = this.head.value
            this.head = null;
            this.tail = null;
            this.size--;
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
        return;
    }

    print() {
        if(this.isEmpty()) {
            console.log('Stack is empty');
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
module.exports = LinkedList;