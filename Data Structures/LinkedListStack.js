const LinkedList = require('./LinkListHelper.js');

class LinkedListStack {
    constructor() {
        this.list = new LinkedList();
    }

    push(value) {
        this.list.prepend(value);
    }

    pop() {
        this.list.removeFromFront();
    }

    isEmpty() {
        return this.list.isEmpty();
    }

    peek() {
        return this.list.head.value;
    }

    getSize() {
        return this.list.getSize();
    }

    print() {
        this.list.print();
    }
}

const stack = new LinkedListStack();

console.log(stack.isEmpty());
stack.print();
stack.pop()
stack.push(1);
stack.push(2);
stack.push(3);
stack.push(4);
console.log(stack.peek());
stack.pop();
stack.pop();
stack.pop();
stack.pop();
stack.print();
