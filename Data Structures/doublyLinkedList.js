class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
        this.prev = null;
    }
}

class DoublyLinkedList {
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
            this.tail = node;
            this.size++;
            return;
        }
        node.next = this.head;
        this.head.prev = node;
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
            return
        }
        node.prev = this.tail;
        this.tail.next = node;
        this.tail = node;
        this.size++;
        return;
    }

    removeFromFront() {
        if(this.isEmpty()) {
            console.log('you are trying to delete an empty list')
            return;
        }
        const deletedNode = this.head.value;
        // console.log('mjmj', this.head, this.head.next);
        this.head = this.head.next;
        console.log(`removed ${deletedNode} from the list`);
        this.size--;
        return;
    }
    removeFromEnd() {
        if(this.isEmpty()) {
            console.log('You are trying to delete an empty List')
            return
        }
        const deletedNode = this.tail.value;
        if(this.size ===1) {
            this.head = null;
            this.tail = null;
            this.size--;
            console.log(`removed ${deletedNode} from the end of the list`);
            return;
        }
        this.tail = this.tail.prev;
        this.tail.next = null;
        console.log(`removed ${deletedNode} from the end of the list`);
        this.size--;
        return
    }

    print() {
        if(this.isEmpty()) {
            console.log('The list is empty');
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

const doublyLinkedList = new DoublyLinkedList();
console.log(doublyLinkedList.isEmpty());
console.log(doublyLinkedList.getSize());
doublyLinkedList.print();
// doublyLinkedList.removeFromFront();
doublyLinkedList.removeFromEnd();
doublyLinkedList.append(1);
doublyLinkedList.removeFromEnd();
doublyLinkedList.print();
// doublyLinkedList.append(2);
// doublyLinkedList.append(3);
// doublyLinkedList.append(3);
// doublyLinkedList.removeFromEnd();
// doublyLinkedList.removeFromEnd();
doublyLinkedList.prepend(1);
doublyLinkedList.prepend(2);
doublyLinkedList.prepend(3);    
doublyLinkedList.prepend(4);
doublyLinkedList.print();
doublyLinkedList.removeFromEnd();
doublyLinkedList.removeFromFront();
doublyLinkedList.removeFromFront();
doublyLinkedList.removeFromFront();
doublyLinkedList.removeFromFront();
// doublyLinkedList.removeFromFront();
// doublyLinkedList.removeFromFront();
// doublyLinkedList.removeFromFront();
// doublyLinkedList.removeFromFront();
doublyLinkedList.print();