/*
1. Variables -> 
Are used to store data.
declared variables using ->
    i. var
    ii. let
    iii. const

2. datatypes ->
number, String, Boolean, Array

3. operators ->
Arthimatic operator
comparison operator
Logical operator

4. Function ->
used tto grp logic together
*/

//variables
let name ="John"; //A variable cannot be redeclared, but can be updated. A block scope variable.
const age =30; //A variable cannot be redeclared or updated. A block scope variable.
var isStudent =true; //Variables can be redeclared and updated. A global scope variable.

//datatypes ->
let num =23                  //number
let string ="hello world"   //string
let isActive ="True"        //boolean
let numbers_Array =[1,2,3]  //array

//operators ->
let sum =10+5;                   //  Arithmetic operator             
let isEqual =(10==10);          //  Comparison Operator
let isTrue = (true && false);   // Logical Operator

//Function ->
//func declaration
function greet(name){
    return "hello, "+name;
}
//func call
let msg =greet("John"); //output -> hello, John

/*
Assignment #1 ->
Write a function sum that finds the sum of two numbers. 
Side quest - Try passing in a string instead of a number and see what happens?
*/

//solution Assignment #1 ->
function add(a,b){
    return a+b;
}
let sum_of_Two_digit_p1 =add(2,4); //6
let sum_of_Two_digit_p2 =add("2","4");//24

console.log(sum_of_Two_digit_p1)
console.log(sum_of_Two_digit_p2)

/*
Assignment #2 ->
Write a function called canVote that returns true or false if the age of a user is > 18
*/

function canVote(age){
    if (age>18){
        return true;
    }
    return false;
}

let age2 = 24;
res =canVote(age2)
console.log(res)