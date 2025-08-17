import Tree from "./Tree.js";
import prettyPrint from "./prettyPrint.js";

function driver() {
  const randArray = Array.from({ length: 15 }, () =>
    Math.floor(Math.random() * 100)
  );
  const tree = new Tree(randArray);

  console.log("Initial tree:");
  prettyPrint(tree.root);
  console.log("Balanced?", tree.isBalanced());

  // console.log("Level Order:");
  // tree.levelOrderForEach((node) => console.log(node.data));
  // console.log("Pre Order:");
  // tree.preOrderForEach((node) => console.log(node.data));
  // console.log("In Order:");
  // tree.inOrderForEach((node) => console.log(node.data));
  // console.log("Post Order:");
  // tree.postOrderForEach((node) => console.log(node.data));

  // Unbalance the tree
  [101, 150, 200, 300, 400].forEach((num) => tree.insert(num));
  console.log("After unbalancing:");
  prettyPrint(tree.root);
  console.log("Balanced?", tree.isBalanced());

  // Rebalance the tree
  tree.rebalance();
  console.log("After rebalancing:");
  prettyPrint(tree.root);
  console.log("Balanced?", tree.isBalanced());

  console.log("Level Order:");
  tree.levelOrderForEach((node) => console.log(node.data));
  console.log("Pre Order:");
  tree.preOrderForEach((node) => console.log(node.data));
  console.log("In Order:");
  tree.inOrderForEach((node) => console.log(node.data));
  console.log("Post Order:");
  tree.postOrderForEach((node) => console.log(node.data));
}

driver();
