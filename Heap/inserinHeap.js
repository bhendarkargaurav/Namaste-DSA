
class minHeap{
    constructor() {
        this.heap = [5, 10, 20, 30];
    }

    getLeftChildIndex(i) {
        return (2 * i) + 1;
    }

    getRightChildIndex(i) {
        return (2 * i) + 1;
    }

    getParentIndex(i) {
        return Math.floor((i - 1) / 2);
    }

    insert(val) {
        this.heap.push(val);
        let lastIndex = this.heap.length - 1;
        this.heapify(lastIndex);
    }

    heapify(i) {
        while (i > 0) {
            let parentIndex = this.getParentIndex(i);
            if (this.heap[i] < this.heap[parentIndex]) {
                [this.heap[i], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[i]];

                i = parentIndex;
            }
            else {
                break;
            }
        }
    }
}

let heap = new minHeap();
// console.log(heap.heap);
heap.insert(1);
console.log(heap);