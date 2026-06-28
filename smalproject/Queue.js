// const queue = [];
// queue.push('a');
// queue.push('b');
// console.log(queue);
// queue.shift();
// console.log(queue);
// queue.push('c');
// queue.push('d');
// console.log(queue);
// queue.shift();
// console.log(queue);





class queueNode {
    constructor(value){
        this.value = value;
        this.next = null;
}

}

class myQueue{
    constructor(){
        this.front = null;
        this.back = null;
        this.size = 0;

    }

    enqueue(value) {
        if(this.size === 0){
            const newNode = new queueNode(value);
            this.front = newNode;
            this.back = newNode;
        }else{
            this.back.next = newNode;
            this.back = newNode;
        }
        this.size++;

    }
    dequeue() {
        const removedNode = this.front;


        if (queue.size === 1) {
            this.back = null;
            

        }
        this.front = this.front.next;
        this.size--;
        return removedNode.value;
    }
    
}

const queue = new myQueue();
queue.enqueue('a');
queue.enqueue('b');
queue.enqueue('c');
console.log(queue.size);
console.log(queue.front.value);
console.log(queue.back.value);
console.log(queue.dequeue());
console.log(queue.dequeue());
queue.enqueue('d');
console.log(queue.dequeue());
console.log(queue.dequeue());
console.log(queue.size);


