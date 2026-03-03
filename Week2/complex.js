/* 
Complex Types -> 

1. Objects -> 
    An object in JavaScript is a collection of key-value pairs
    where each key is a string and 
    each value can be any valid JavaScript data type, including another object.

2. Array ->
    Arrays let you group data together

3. Arrays of objects ->
    Syntax -> const arr = [{key1:val1,key2:val2}, {key1:val1,key2:val2}]

4. obj of obj ->
    syntax ->
    object = {
    key1:{
    key1.i :value;
    key1.ii :value;
    }}
*/

//OBJECTS->
//method 1
function isLegal (name, age){
    if(age>=18){
        console.log(name +" is allowed to vote")
    }else{
        console.log(name +" is not allowed to vote")
    }
}

var user1 ={
    Name :"Harkirat",
    passwd : "123ydge",
    age:16
}

isLegal(user1.Name, user1.age)

//------------------------------------------------------
//method 2 ->

function isLegal2 (user){
    if(user.age>=18){
        console.log(user.Name +" is allowed to vote")
    }else{
        console.log(user.Name +" is not allowed to vote")
    }
}

var user2 ={
    Name :"ABc",
    passwd : "123ydge",
    age:16
}

isLegal2(user2)

//------------------------------------------------------
//obj of obj ->
let user3 ={
    Name :"ABc",
    passwd : "123ydge",
    age:16,
    address :{//obj into obj
        city :"efwr",
        district:"sfreg"
    }
}

console.log(user3.address.city)

//ARRAYS ->
var users = ["harkirat" ,"Raman","Kirat"];
console.log(users[1]);
console.log(users);

//print all my user ->
for(let i =0;i<3;i++){
    console.log(users[i]);
}

//------------------------------------------------------
//Arrays of objects ->

function isLegal3 (user){
    if(user.age>=18){
        console.log(user.name +" is allowed to vote")
    }else{
        console.log(user.name +" is not allowed to vote")
    }
}

var user =[{//obj 1
    name :"aleema", 
    age:22,
    passwd:"fvet"
},{//obj 2
    name:"hasan",
    age:25,
    passwd:"xhxaidi"
},{//obj 3
    name:"kirat",
    age:33,
    passwd:"kirat"
}];

for(var i =0;i<3;i++){
    isLegal3(user[i])
}
//------------------------------------------------------
//major array
let user4 =[{//major obj
    Name :"ABc",
    passwd : "123ydge",
    age:16,
    address :[//array of key
        {//sub obj 1
            city: "vsdfvbe",
            building:45,
            pincode:43553
        },{//sub obj 2
            city: "delhi",
            building:42,
            pincode:4366653
        }
    ]
}]

console.log(user4[0].address[0].city);

//------------------------------------------------------
/*
Assignment #1 -> Object of Objects
Create a function that takes an array of objects as input,
and returns the users whose age > 18 and are male
*/

//solution Assign #1
function isLegal4(users){
    let legalUser =[];
    for(let i=0;i<users.length;i++){
        if(users[i].age>=18 && users[i].gender =="male"){
            legalUser.push(users[i]);
        }
    }
    return legalUser;
}

const user5 =[{
    name: "harkirat",
    age :22,
    gender :"male"
},{
    name:"raman",
    age:23,
    gender :"male"
},{
    name:"kirat",
    age:12,
    gender :"male"
}]

let legalAllowedUser = isLegal4(user5);
console.log(legalAllowedUser);
//------------------------------------------------------
/*
Assignment #1 -> Objects
Write a function that takes a user as an input and greets them with their name and age
*/

//solution Assign #1
let user6 ={
    name:"Aleema",
    age:22
};

function greet(user){
    console.log("hello "+user.name+", Age: "+user.age)
}

greet(user6)

/*
Assignment #2 -> Objects
Write a function that takes a new object as input which has name ,
age  and gender and greets the user with their gender 
(Hi Mr/Mrs/Others harkirat, your age is 21)
*/

//solution Assign #2
let user7 ={
    name:"Aleema",
    age:22,
    gender:"female"
}
let user8 ={
    name:"hasan",
    age:24,
    gender:"Male"
}
let user9 ={
    name:"asd",
    age:23,
    gender:"other"
}

function greet2(user){
    if(user.gender == "female"){
        console.log("hello Mrs. "+user.name+" and you are "+user.age)
    }else if(user.gender == "Male"){
        console.log("hello Mr. "+user.name+" and you are "+user.age)
    }else{
        console.log("hello other "+user.name+" and you are "+user.age)
    }
}

greet2(user7);
greet2(user8);
greet2(user9);

/*
Assignment #3 -> Objects
Also tell the user if they are legal to vote or not
*/

//solution Assign #2
function greet3(user){
    if(user.gender == "female"){
        if(user.age>=18){
        console.log("hello Mrs. "+user.name+" and you age is "+user.age+" year old and yes you can vote")
        }else{
            console.log("hello Mrs. "+user.name+" and you age is "+user.age+" year old and no you can't vote")
        }
    }else if(user.gender == "Male"){
        if(user.age>=18){
            console.log("hello Mr. "+user.name+" and you age is "+user.age+" year old and yes you can vote")
            }else{
                console.log("hello Mr. "+user.name+" and you age is "+user.age+" year old and no you can't vote")
            }
    }else{
        if(user.age>=18){
            console.log("hello other. "+user.name+" and you age is "+user.age+" year old and yes you can vote")
            }else{
                console.log("hello other. "+user.name+" and you age is "+user.age+" year old and no you can't vote")
            }
    }
}
greet3(user7)
greet3(user8)
greet3(user9)
//------------------------------------------------------
/*
Assignment #1 -> Arrays
Write a function that takes an array of numbers as input,
and returns a new array with only even values. Read about filter in JS
*/

//solution Assign #2
let num = [1,2,3,4,5,6,7,8,9,10];
let even_arr = num.filter(function(el){
    return el%2==0
})
console.log(even_arr) //[ 2, 4, 6, 8, 10 ]

//------------------------------------------------------
/*
Assignment #1 -> Array of Objects
Write a function that takes an array of users as inputs and 
returns only the users who are more than 18 years old
*/

let user_arr =[{
    name:"Aleema",
    age:22
},{
    name:"hasan",
    age:14
},{
    name:"hina",
    age:24
},{
    name:"talib",
    age:"17"
}]

function returnValue(user){
    for(let i= 0;i<user.length;i++){
        if(user[i].age>=18){
            console.log(user[i].name)
        }
    }
}
returnValue(user_arr)

//------------------------------------------------------