class Node {
    constructor(value) {
        this.value = value;
        this.left = null;
        this.right = null;
    }
}

// Create tree
let root = new Node(1);
root.left = new Node(2);
root.right = new Node(3);
root.left.left = new Node(4);
root.left.right = new Node(5);

function inorder() {
    let result = [];
    function traverse(node) {
        if (node != null) {
            traverse(node.left);
            result.push(node.value);
            traverse(node.right);
        }
    }
    traverse(root);
    document.getElementById("output").innerText = result.join(" → ");
}

function preorder() {
    let result = [];
    function traverse(node) {
        if (node != null) {
            result.push(node.value);
            traverse(node.left);
            traverse(node.right);
        }
    }
    traverse(root);
    document.getElementById("output").innerText = result.join(" → ");
}

function postorder() {
    let result = [];
    function traverse(node) {
        if (node != null) {
            traverse(node.left);
            traverse(node.right);
            result.push(node.value);
        }
    }
    traverse(root);
    document.getElementById("output").innerText = result.join(" → ");
}