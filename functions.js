function sum(a,b,c){
    let result = a+b+c;
    document.write(result, "<br>")
    return result;
}

const output=sum(3,4,7)
document.write("The result:", output)
document.write("<br>")


let msg = function(){
    document.write("Hii")
}

msg()

document.write("<br>")

//arrow function

//print sum of n numbers

let SumofNumbers = (n) => {

    let total=0;
    for(let i = 1; i<=n ; i++){
        total = total + i
    }
    return total;

}

let sum1 = SumofNumbers(10)
document.write(sum1)


setTimeout(function(){
    document.write("The func executed after 2s")
},2000)

//callback function : A callback function is a function 
//                   as an argument to another functi

function main(a,b,callback){
    let multiplication = a*b;

    callback(multiplication)
}

// function display(multiplication){
//     document.write(multiplication)
main(5,6,(multiplication)=>{
    document.write(multiplication)
})
