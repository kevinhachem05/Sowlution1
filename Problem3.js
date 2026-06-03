class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
  }

  addNode(value) {
    const newNode = new Node(value);
    
    if (this.head === null) {
      this.head = newNode;
      return;
    }
    
    let current = this.head;
    while (current.next !== null) {
      current = current.next;
    }
    current.next = newNode;
  }


  removeNode(x) {
    while (this.head !== null && this.head.value > x) {
      this.head = this.head.next;
    }
    

    let current = this.head;
    while (current !== null && current.next !== null) {
      if (current.next.value > x) {
        current.next = current.next.next;
      } else {
        current = current.next;
      }
    }
  }


  display() {
    let current = this.head;
    let result = [];
    while (current !== null) {
      result.push(current.value);
      current = current.next;
    }
    console.log(result.join(' -> '));
  }
}


function removeNodesGreaterThan(head, x) {
  while (head !== null && head.value > x) {
    head = head.next;
  }
  let current = head;
  while (current !== null && current.next !== null) {
    if (current.next.value > x) {
      current.next = current.next.next;
    } else {
      current = current.next;
    }
  }
  
  return head;
}


const list = new LinkedList();
list.addNode(10);
list.addNode(5);
list.addNode(-12);
list.addNode(7);
list.addNode(3);
list.addNode(9);
list.addNode(10);

console.log("Before Remove:");
list.display();

let list_head = list.head;

const modifiedHead = removeNodesGreaterThan(list_head, -6);
console.log("After remove: ");
temp = modifiedHead;
result = [];
while (temp !== null) {
  result.push(temp.value);
  temp = temp.next;
}
console.log(result.join(' -> '));