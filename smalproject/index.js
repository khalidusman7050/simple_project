// const myStack = [];
// myStack.push('a');
// myStack.push('b');
// console.log(myStack);
// myStack.pop();
// myStack.push('c');
// myStack.push('d');
// console.log(myStack);
// // myStack.pop();




class stackNode {
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class myStack {
    constructor() {
        this.top = null;
        this.size = 0;
    }
    push(value) {
        if (this.size === 0) {
            this.top = new stackNode(value);

        }else {
            const pushedNode = new stackNode(value);
            pushedNode.next = this.top;
            this.top = pushedNode;

        }
        this.size++;

    }
    pop() {
        if (this.size === 0) return null;
        const poppedNode = this.top;
        this.top = this.top.next;
        this.size--;
        return poppedNode.value;
    }

    getTop() {
        return this.top ? this.top.value : null;
    }
}

const stack = new myStack();
stack.push('a');
stack.push('b');
console.log(stack.pop());
console.log(stack.size);
console.log(stack.pop());
console.log(stack.pop());


