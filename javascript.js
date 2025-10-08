console.log("Hi")

class LinkedList {

    static nodeNum = 0;

    constructor(name) {
        this.name = name;
        this.head = null;
        this.tail = null;
    }

    append(nodeName) {
        LinkedList.nodeNum++;
        const newNode = new Node(nodeName);
        if (this.head === null) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            const tailNode = new Node(nodeName);
            this.tail.nextNode = tailNode;
            this.tail = tailNode;
        }
    }

    prepend(nodeName) {
        LinkedList.nodeNum++;
        const newNode = new Node(nodeName);
        if (this.head === null) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
        newNode.nextNode = this.head;
        this.head = newNode;
        }
    }

    size() {
        console.log(`Node count: ${LinkedList.nodeNum}`);
    }

    getHead() {
        console.log("Head Node:")
        console.log(this.head);
    }

    getTail() {
        console.log("Tail Node:")
        console.log(this.tail);
    }
    
    at(index) {
        let i = 0;
        let currentNode = this.head;
        if (index > LinkedList.nodeNum - 1 || index < 0) {
            console.error("Index does not exist");
        }
        console.log("Index found:");
        if (index === 0) {
            console.log(currentNode);
            return currentNode;
        }
        while (i < index) {
            currentNode = currentNode.nextNode;
            i++;
        }
        console.log(currentNode);
        return currentNode;
    }

    pop() {
        LinkedList.nodeNum--;
        if (LinkedList.nodeNum > 0) {
        let newTail = this.at(LinkedList.nodeNum - 1);
        this.tail = newTail;
        console.log("Last node popped, new tail set:")
        console.log(this.tail);
        }
        else {
            console.error("Only the head remains. Nothing left to pop. Create new list instead.")
            LinkedList.nodeNum++;
        }
    }

    contains(value) {
        let i = 0;
        let currentNode = this.head;
        let valuePresent = false;
        while (i <= LinkedList.nodeNum - 1) {
            if (currentNode.value === value) {
                valuePresent = true;
            }
            currentNode = currentNode.nextNode;
            i++;
        }
        console.log("Value present?");
        console.log(valuePresent);
        return valuePresent;
    }

    find(value) {
        if (this.contains(value) === false) {
            console.log("No value present on list.");
            return null
        }
        else {
            let i = 0;
            let currentNode = this.head;
            while (i <= LinkedList.nodeNum) {
                if (currentNode.value === value) {
                    console.log(`${value} found at index ${i}`);
                    return i;
                }
                currentNode = currentNode.nextNode;
                i++
            }
        }
    }

    toString() {
        let i = 1;
        let currentNode = this.head;
        let totalString = "";
        let arrow = "--> ";
        while (i <= LinkedList.nodeNum) {
            totalString += `(${JSON.stringify(currentNode.value)}) ${arrow}`;
            currentNode = currentNode.nextNode;
            i++;
        }
        totalString += `null`
        console.log(totalString);
        return totalString;
    }

    insertAt(index, value) {
        LinkedList.nodeNum++;
        if (index >= LinkedList.nodeNum || index < 0) {
            LinkedList.nodeNum--;
            return console.error("Not a valid index for insertion");
        }
        if (index === 0 || this.head === null) {
            LinkedList.nodeNum--;
            return this.prepend(value);
        }

        let i = 0;
        const newNode = new Node(value);
        let currentNode = this.head;

        while (i != index - 1) {
            currentNode = currentNode.nextNode;
            i++;
        }

        const attachedNode = currentNode.nextNode;

        currentNode.nextNode = newNode;
        newNode.nextNode = attachedNode;

        console.log(currentNode);
        console.log(attachedNode);

    }

    removeAt(index) {
        let i = 0;
        let currentNode = this.head;
        if (index === 0) {
            this.head = this.head.nextNode;
            currentNode = null;
            LinkedList.nodeNum--;
            return;
        }
        while (i != index - 1) {
            currentNode = currentNode.nextNode; //0
            i++;
        }

        console.log(currentNode);
        console.log(currentNode.nextNode);
        console.log(currentNode.nextNode.nextNode);
        currentNode.nextNode = currentNode.nextNode.nextNode;
        console.log(currentNode.nextNode);
        LinkedList.nodeNum--;


    }

}

class Node {
    constructor(value, nextNode) {
        this.value = value;
        this.nextNode = null;
    }
}

class HashMap {

    constructor(loadFactor, capacity) {
        this.loadFactor = loadFactor;
        this.capacity = capacity;
        this.buckets = [];
        this.numItems = 0;
        this.capacityLimit = Math.floor(this.capacity * this.loadFactor);
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        if (this.buckets[hashCode] === undefined){
            this.numItems++;
            this.buckets[hashCode] = key;
        }
        // else if (this.buckets[hashCode] === key) {
        //     this.bucket[hashCode] = key;
        //     return;
        // }
        else {
            const newList = new LinkedList(hashCode);
            const newNode = new Node(key);
            const oldNode = new Node(this.buckets[hashCode]);
            
            newList.head = newNode;
            newNode.nextNode = oldNode;
            console.log(newList);
        }

        // if (this.numItems >= this.capacityLimit) {
            // Rehash now
        // }

        return hashCode;
    }

    set(key, value) {
        this.buckets.map((item) => {
            if (item === key) {
                let index = this.buckets.indexOf(item);
                this.buckets[index] = value;
                return;
            }
        })
    }

    report() {
        console.table(this.buckets);
        console.log(`Item count: ${this.numItems}`);
        console.log(`Limit: ${this.capacityLimit}`);
    }
}

const hashMap = new HashMap(.75, 16);
hashMap.hash("Carlo");
hashMap.hash("Carlo");
hashMap.hash("Smitty");
// hashMap.hash("olraC");

// hashMap.set("Carlo", "New guy");

hashMap.report();