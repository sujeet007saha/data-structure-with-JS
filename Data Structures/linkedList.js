class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    isEmpty() {
        return this.size === 0;
    }

    getSize() {
        return this.size;
    }

    // O(1)
    // Add a new node to the beginning of the list
    prepend(value) {
        const node = new Node(value);
        if(!this.isEmpty()) {
            node.next = this.head;
        }
        this.head = node;

        this.size++;
    }

    // O(n)
    // Append a new node to the end of the list
    append(value) {
        const node = new Node(value);
        if(this.isEmpty()) {
            this.head = node;
        } else {
            let prev = this.head;
            while(prev.next) {
                prev = prev.next;
            }
            prev.next = node;
        }
        this.size++;
    }

    insert(value, pos) {
        if(pos < 0 || pos >this.size) {
            return;
        }
        if(pos === 0) {
            this.prepend(value);
            return;
        }
        if(pos === this.size) {
            this.append(value);
            return;
        }
        const node = new Node(value);
        let  prev = this.head;
        for(let i = 0; i < pos - 1; i++) {
            prev = prev.next;
        }
        node.next = prev.next;
        prev.next = node
        this.size++;
    }

    removeFrom(pos) {
        if(pos < 0 || pos >= this.size) {
            return;
        }
        let removedNode;
        if(pos === 0) {
            this.head = this.head.next;
            removedNode = this.head;
        } else {
            let prev = this.head;
            for(let i=0; i<pos-1; i++) {
                prev=prev.next
            }
            removedNode = prev.next
            prev.next = prev.next.next;
        }
        this.size--;
        console.log(`Removed node with value ${removedNode.value} position ${pos}`);
    }

    removeValue(value) {
        if(this.isEmpty()) {
            console.log(`lYou are trying to delete value from empty List`);
            return;
        }
        let removedValue;
        let removedNode;
        if(this.head.value == value) {
            removedValue = this.head.value;
            this.head = this.head.next;
        } else {
            let prev = this.head;
            while(prev.next && prev.next.value !== value) {
                prev = prev.next;
            }
            if(prev.next) {
                removedNode = prev.next;
                removedValue = prev.next.value;
                prev.next = removedNode.next;
            }
            
        }
        this.size--;
        if(!removedValue) {
            console.log(`Value ${value} not found`);
            return;
        }
        console.log(`Removed node with value ${removedValue}`);
    }

    searchByValue(value) {
        if(this.isEmpty()) {
            console.log(`You are trying to search value ${value} from empty List`)
            return;
        }
        let curr = this.head;
        let position = 0;
        while(curr) {
            if(curr.value === value) {
                console.log(`Found node with value ${value} at position ${position}`);
                return;
            }
            curr = curr.next;
            position++;
        }
        console.log(`Given value ${value} not found`);
        return;
    }

     searchByPostion(pos) {
        if(this.isEmpty()) {
            console.log(`You are trying to search from an empty List`)
            return;
        }
        if(pos<0 || pos>=this.size) {
            console.log(`You are trying to search from invalid position`);
            return;
        }
        let curr = this.head;

        for (let i=0; i<=pos; i++) {
            if(i === pos) {
                console.log(`Found node with value ${curr.value} at position ${pos}`);
                return;
            }
            curr = curr.next;
        }
    }

    reverse() {
        if(this.isEmpty()) {
            console.log('You are trying to reverse an empty List');
            return;
        }
        let prev = null;
        let curr = this.head;

        while(curr) {
            let next = curr.next;
            curr.next =prev;
            prev = curr;
            curr = next;
        }
        this.head = prev;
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
list.reverse();
// list.removeValue(0)
// list.searchByValue(2);
list.searchByPostion(0);
list.prepend(1);
// list.removeValue(0)
list.prepend(2);
list.prepend(3);
// list.removeValue(4)
list.print();
list.reverse();
// list.searchByPostion(1);
// list.searchByValue(3);
// list.removeFrom(0);
// list.removeFrom(1);
// list.append(4);
// list.append(5);
// list.print();
// list.insert(6, 2);
// list.insert(7, 0);
// list.insert(8, 8);
// list.insert(9, 7);
list.print();
console.log(list.getSize());