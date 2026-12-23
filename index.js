// let factorial=1;
// let num=Number(prompt("enter a number"))
// for(let i=1;i<=num;i++){
//     factorial=factorial*i;
// }
// console.log(factorial)

let n1=Number(prompt("enter number1"))
let n2=Number(prompt("enter number2"))
let op=prompt("enter an operator")
switch(op){
    case"+":
    console.log("sum:",n1+n2)
    break;
    case"-":
    console.log("difference:",n1-n2)
    break;
    case"*":
    console.log("product:",n1*n2)
    break;
    case"/":
    console.log("quotient:",n1/n2)
    break;
    case"%":
    console.log("remainder:",n1%n2)
    break;
    default:
        console.log("Invalid operator or input")
}