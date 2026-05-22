// src/example.js — intentionally violates ESLint rules to demonstrate the workflow

var unusedVariable = "I am never used"
const message = "hello world"

function greet(name) {
    console.log("Greeting: " + name)
    return "Hi, " + name
}

greet("world")
