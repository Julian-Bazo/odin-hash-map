// console.log("Hi")

class LinkedList {

    constructor(name) {
        this.name = name;
        this.head = null;
        this.tail = null;
        this.nodeNum = 0;
    }

    append(nodeName, value) {
        this.nodeNum++;
        const newNode = new Node(nodeName, value);
        if (this.head === null) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            const tailNode = new Node(nodeName, value);
            this.tail.nextNode = tailNode;
            this.tail = tailNode;
        }
    }

    prepend(nodeName, value) {
        this.nodeNum++;
        const newNode = new Node(nodeName, value);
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
        console.log(`Node count: ${this.nodeNum}`);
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
        if (index > this.nodeNum - 1 || index < 0) {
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
        this.nodeNum--;
        if (this.nodeNum > 0) {
        let newTail = this.at(this.nodeNum - 1);
        this.tail = newTail;
        console.log("Last node popped, new tail set:")
        console.log(this.tail);
        }
        else {
            console.error("Only the head remains. Nothing left to pop. Create new list instead.")
            this.nodeNum++;
        }
    }

    contains(value) {
        let i = 0;
        let currentNode = this.head;
        let valuePresent = false;
        while (i <= this.nodeNum - 1) {
            if (currentNode.key === value) {
                valuePresent = true;
            }
            currentNode = currentNode.nextNode;
            i++;
        }
        // console.log("Value present?");
        // console.log(valuePresent);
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
            while (i <= this.nodeNum) {
                if (currentNode.key === value) {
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
        while (i <= this.nodeNum) {
            totalString += `(${JSON.stringify(currentNode.value)}) ${arrow}`;
            currentNode = currentNode.nextNode;
            i++;
        }
        totalString += `null`
        console.log(totalString);
        return totalString;
    }

    insertAt(index, nodeName,value) {
        this.nodeNum++;
        if (index >= this.nodeNum || index < 0) {
            this.nodeNum--;
            return console.error("Not a valid index for insertion");
        }
        if (index === 0 || this.head === null) {
            this.nodeNum--;
            return this.prepend(value);
        }

        let i = 0;
        const newNode = new Node(nodeName, value);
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
        if (this.nodeNum >= 0) {
        this.nodeNum--;

        if (this.nodeNum === 0) {
            this.head = null;
            this.tail = null;
            return;
        }

        let i = 0;
        let currentNode = this.head;
        if (index === 0) {
            this.head = this.head.nextNode;
            currentNode = null;
            return;
        }
        while (i != index - 1) {
            currentNode = currentNode.nextNode; //0
            i++;
        }

        currentNode.nextNode = currentNode.nextNode.nextNode;

        }
        else {
            console.error("List already empty!");
        }
    }

}

class Node {
    constructor(key, value,nextNode) {
        this.key = key;
        this.value = value;
        this.nextNode = null;
    }
}

class HashMap {

    constructor(loadFactor, capacity) {
        this.loadFactor = loadFactor;
        this.originalCapacity = capacity;
        this.capacity = capacity;
        this.buckets = [];
        this.buckets.length = this.capacity;
        this.numItems = 0;
        this.capacityLimit = Math.floor(this.capacity * this.loadFactor);
    }

    hash(key, value) {
        
        this.numItems++;
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = (primeNumber * hashCode + key.charCodeAt(i)) % this.capacity;
        }

        if (this.buckets[hashCode] === undefined){
            const newList = new LinkedList(hashCode);
            newList.append(key, value);
            this.buckets[hashCode] = newList;
        }
        else {
            this.buckets[hashCode].prepend(key, value);

        }

        this.rehash();

        return hashCode;
    }

    rehash() {
            if (this.numItems > this.capacityLimit) {
            
            let rehashArray = this.entries();
            this.capacity = this.capacity * 2;
            this.capacityLimit = Math.floor(this.capacity * this.loadFactor);
            
            this.buckets = [];
            this.numItems = 0;
            this.buckets.length = this.capacity;

            console.log(this.capacity);
            console.log(this.capacityLimit);


            rehashArray.map((item) => {
                this.hash(item[0], item[1]);
            })

        }
    }

    set(key, value) {

        let keyFound = false;

        this.buckets.map((list) => {
            if (list.contains(key) === true) {
                list.at(list.find(key)).value = value;
                keyFound = true;
                return;
            }
        })

        if (keyFound != true) {
            return console.error("No key on hash map!");
        }
    }

    report() {
        console.log("Full Report:")
        console.table(this.buckets);
        console.log(`Item count: ${this.numItems}`);
        console.log(`Limit: ${this.capacityLimit}`);
        console.log(`Capacity: ${this.buckets.length}`);
    }

    get(key) {

        let keyFound = false;
        let report = null;

        this.buckets.map((list) => {
            if (list.contains(key) === true) {
                keyFound = true;
                report = list.at(list.find(key)).value;
                console.log("Key found!");
                console.log(`Key: ${key} | Value: ${report}`);
                return report;
            }
        })

        if (keyFound != true) {
            return console.error("No key found on hash map!");
        }
    }

    has(key) {

        let keyFound = false;

        this.buckets.map((list) => {
            if (list.contains(key) === true) {
                keyFound = true;
                console.log(`${key} found on hash map!`);
            }
        })

        if (keyFound != true) {
            console.error("No key found on hash map!");
        }

        return keyFound;
    }

    remove(key) {
        if (this.has(key) === true) {
            this.buckets.map((list) => {
                list.size();
                if(list.contains(key) === true) {
                    list.removeAt(list.find(key));
                    this.numItems--;
                }
            })
        }
    }

    length() {
        console.log(`The hash map contains ${this.numItems} items.`);
        return this.numItems;
    }

    clear() {
        this.buckets = [];
        this.numItems = 0;
        this.capacityLimit = Math.floor(this.capacity * this.loadFactor);
        this.buckets.length = this.capacity;
    }

    keys() {
        let reportArray = [];
        
        this.buckets.map((list) => {
            if (list) {
                let index = 0;
                let currentNode = list.head;
                while (index < list.nodeNum) {
                    reportArray.push(currentNode.key);
                    currentNode = currentNode.nextNode;
                    index++;
                }
            }
        })

        console.log(reportArray);
        return reportArray;

    }

    values() {
        let reportArray = [];
        
        this.buckets.map((list) => {
            if (list) {
                let index = 0;
                let currentNode = list.head;
                while (index < list.nodeNum) {
                    reportArray.push(currentNode.value);
                    currentNode = currentNode.nextNode;
                    index++;
                }
            }
        })

        console.log(reportArray);
        return reportArray;

    }

    entries() {
        let reportArray = [];
        
        this.buckets.map((list) => {
            if (list) {
                let index = 0;
                let currentNode = list.head;
                while (index < list.nodeNum) {
                    let entryArray = [];
                    entryArray.push(currentNode.key);
                    entryArray.push(currentNode.value);
                    reportArray.push(entryArray);
                    currentNode = currentNode.nextNode;
                    index++;
                }
            }
        })

        console.table(reportArray);
        return reportArray;

    }
}

const hashMap = new HashMap(.75, 16);

 hashMap.hash('apple', 'red')
 hashMap.hash('banana', 'yellow')
 hashMap.hash('carrot', 'orange')
 hashMap.hash('dog', 'brown')
 hashMap.hash('elephant', 'gray')
 hashMap.hash('frog', 'green')
 hashMap.hash('grape', 'purple')
 hashMap.hash('hat', 'black')
 hashMap.hash('ice cream', 'white')
 hashMap.hash('jacket', 'blue')
 hashMap.hash('kite', 'pink')
 hashMap.hash('lion', 'golden')

 hashMap.hash("moon", "silver");

 


 hashMap.entries();

hashMap.length();
hashMap.report();