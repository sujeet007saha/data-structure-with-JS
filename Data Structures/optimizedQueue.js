class Queue {
    constructor() {
        this.items = {};
        this.front = 0;
        this.rear = 0; 
    }
    enqueue(item) {
        this.items[this.rear] = item;
        this.rear++;
    }

    dequeue() {
        const item = this.items[this.front];
        delete this.items[this.front];
        this.front++;
        return item;
    // Big O Notation O(1)
    }

    isEmpty () {
        return this.rear - this.front === 0;
    }

    peek() {
        return this.items[this.front]
    }

    size() {
        return this.rear - this.front;
    }

    print() {
        console.log(this.items);
    }
}

const queue = new Queue();
console.log(queue.isEmpty());
queue.print();
queue.enqueue(1);
queue.enqueue(2);
queue.enqueue(3);
queue.print();
queue.dequeue();
queue.print();
queue.dequeue();
queue.print();
console.log(queue.peek());
console.log(queue.size());