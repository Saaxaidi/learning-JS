console.log("hi there");
console.log("hello");

/*
properties of js ->
1. Interpreted languag ->
js is interpreted language ->compile code line by line at runtime
pros->
    there is one less step to do before running your code.
cons->
    Performance overhead

2. Dynamically typed -> 
not bound to any specidic type, 
Types are detrmined at runtime and can change as the program execute

3. Single threaded ->
js executes code in a single threaded environment, meaning it processes one task at a time

4.garbage collector ->

*/

//dynamically type ->
let a =1
console.log(typeof(a))
a ="hello"
console.log(typeof(a))
a=true
console.log(typeof(a))