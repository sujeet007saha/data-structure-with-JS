const LinkedList = require('./LinkListHelper.js');

class LinkedListQueue {
    constructor() {
        this.list = new LinkedList();
    }

    enqueue(value) {
        this.list.append(value);
    }

    dequeue() {
        this.list.removeFromFront();
    }

    isEmpty() {
        return this.list.isEmpty();
    }

    peek() {
        return this.list.head?.value && this.list.head.value;
    }

    getSize() {
        return this.list.getSize();
    }

    print() {
        this.list.print();
    }
}

const queue = new LinkedListQueue();
console.log(queue.isEmpty());
queue.print();
console.log(queue.peek());
queue.dequeue();
queue.enqueue(1);
queue.dequeue();
queue.enqueue(2);
queue.enqueue(3);
queue.enqueue(4);
console.log(queue.getSize());
queue.dequeue();
queue.dequeue();
queue.dequeue();
queue.dequeue();
console.log(queue.peek());
queue.print();

