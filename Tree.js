import Node from "./Node.js";

class Tree {
  constructor(array) {
    this.root = this.buildTree([...new Set(array)].sort((a, b) => a - b));
  }

  buildTree(array) {
    if (!array.length) return null;
    const mid = Math.floor(array.length / 2);
    const node = new Node(array[mid]);
    node.left = this.buildTree(array.slice(0, mid));
    node.right = this.buildTree(array.slice(mid + 1));
    return node;
  }

  // value 跟 node.data 比，一直往下直到平手或沒有分支。
  insert(value, node = this.root) {
    if (!node) return new Node(value);
    if (value === node.data) return node;
    if (value < node.data) {
      node.left = this.insert(value, node.left);
    } else {
      node.right = this.insert(value, node.right);
    }
    return node;
  }

  // value 往下找，如果不符合就放回原始node、再往下找，
  // 直到符合，就放入要取代目標node的node，
  // 如果目標node有左右分支，就要找右分支下的最小node，拉上來取代目標node。
  deleteItem(value, node = this.root) {
    if (!node) return null;
    if (value < node.data) {
      node.left = this.deleteItem(value, node.left);
    } else if (value > node.data) {
      node.right = this.deleteItem(value, node.right);
    } else if (value === node.data) {
      if (!node.left) return node.right;
      if (!node.right) return node.left;
      if (node.left && node.right) {
        const successor = this.findMin(node.right);
        node.data = successor.data;
        node.right = this.deleteItem(successor.data, node.right);
      }
    }
    return node;
  }

  findMin(node) {
    while (node.left) node = node.left;
    return node;
  }

  find(value, node = this.root) {
    if (!node) return null;
    if (value < node.data) return this.find(value, node.left);
    if (value > node.data) return this.find(value, node.right);
    if (value === node.data) return node;
  }

  levelOrderForEach(callback) {
    if (!callback) throw new Error("Callback is required");
    const queue = [this.root];
    while (queue.length) {
      const node = queue.shift();
      callback(node);
      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }
  }

  inOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback is required");
    if (!node) return;
    this.inOrderForEach(callback, node.left);
    callback(node);
    this.inOrderForEach(callback, node.right);
  }

  preOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback is required");
    if (!node) return;
    callback(node);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }

  postOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback is required");
    if (!node) return;
    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node);
  }

  // calculate from 0
  height(value) {
    const node = this.find(value);
    if (!node) return null;
    return this.#nodeHeight(node);
  }

  #nodeHeight(node) {
    if (!node) return -1;
    return (
      1 + Math.max(this.#nodeHeight(node.left), this.#nodeHeight(node.right))
    );
  }

  // calculate from 0
  depth(value, node = this.root, depth = 0) {
    if (!node) return null;
    if (value === node.data) return depth;
    if (value < node.data) return this.depth(value, node.left, depth + 1);
    return this.depth(value, node.right, depth + 1);
  }

  // 平衡二元樹（例如 AVL 樹）的定義：
  // 對於任意節點，左右子樹高度差不能超過 1。
  // 差 0 或 1 → 視為平衡
  isBalanced(node = this.root) {
    if (!node) return true;
    const leftHeight = this.#nodeHeight(node.left);
    const rightHeight = this.#nodeHeight(node.right);
    if (Math.abs(leftHeight - rightHeight) > 1) return false;
    return this.isBalanced(node.left) && this.isBalanced(node.right);
  }

  rebalance() {
    const values = [];
    this.inOrderForEach((node) => values.push(node.data));
    this.root = this.buildTree(values);
  }
}

export default Tree;
