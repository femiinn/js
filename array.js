let user1="Ann";
let user2="John";

let users = ['john','alice','ann'];
document.write(users)

document.write("<br>")

document.write(users[2]);
document.write("<br>")

users[1] = "Amal";
document.write(users);

document.write("<br>")



users.push('anu');
document.write(users)

document.write("<br>")

//pop : remove element from last index

users.pop()

document.write(users)
document.write("<br>")

//unshift : add element to the first index

users.unshift("Jery");
document.write(users)

document.write("<br>")

//shift : remove lement from first index

users.shift();
document.write(users)

document.write("<br>")


const index = users.indexOf('Amal');
document.write(index)

document.write("<br>")

document.write(users.includes("annn"))

document.write("<br>")

let extract = users.slice(-2)

document.write(extract)

document.write("br")


users.splice(1,2,"tom","abc");

document.write(users)

document.write("<br>")



let numbers = [1,2,3,4,5]

//output : [2,4,6,8,10]

const doubled = numbers.map((n)=> n*2)

document.write(doubled);


const even = numbers.filter((n)=>n%2==0)
document.write(even)
document.write("<br>")

numbers.forEach((n,index)=>{
    document.write(index , ":" , n)
    document.write("<br>")
})

let findelement = numbers.find(n=>n>3);
document.write(findelement)
    document.write("<br>")



    // arrayName.reduce((accumulator,currentValue,index) => {
//     return updateAccumulator
// },initialValue)

// acc -> initailVal 0
// cuur -> 1

// acc+curr -> 1

// acc -> 1
// curr -> 2
// acc+curr => 3

// acc->3
// cuur->3

document.write("<br>")

const sum = numbers.reduce((acc,curr)=>{
    return acc+curr
},0)

document.write(sum)

document.write("<br>")

