// Primitive Data types
    // let a="Usama Qureshi"
    // let b=25
    // let c=undefined
    // let d=Symbol("_Usama")
    // let e= BigInt("125") - BigInt("5")
    // let f=true
    // let g=null
    // console.log(typeof f,a,b,c,d,e,g);
// ..........................................................
// Non-Primitive Data types

// Objects

// const items={
//     "Orange":true,
//     "Spanish":false,
//     "Zeeshan":35,
//     "Mujeeb":undefined
// }
// console.log(items["Zeehan"]);
// .........................................................
// Immutable/Immutable Data type
// Here we can re-assign data in Immutable

// let a="zeeshan";
// let b="Sadaqat";
// b="Usama";
// b="mujeeb";
// b="Addu";
// a="ahmed";
// console.log(a);
// console.log(b);

// ......................................................
// Mutable/Mutable Data type

// let object={
//     name:'Usama',
//     age:27,
//     passion:'Web developer',
// }
// console.log(object);

// ...........................................................
// let array=[0,1,2,3,4]
// array.push(5);
// console.log(array);
// ............................................................
// Equal too(==)in this sign don't have restrictions
// let a="3";
// let b=3;
// console.log(a==b);
// ........................................................
// Equal too(restricted ===) in this sign have restrictions 
// let c='4';
// let d='4';
// console.log(c===d);

// let e=100;
// let f=20;
// let sub=e-f;
// console.log(sub+=5);
// .........................................................
// let v=prompt("Enter name");
// v=alert("Hello");
// console.log(v);

// confirm("Do you want to delete this file")
// alert("File not deleted")
// ................................................................



let Num1= prompt("Enter first number");

let Num2 = prompt("Enter second number");

let operation = prompt("Choose an operation (+,-,*,/):");

let result;

if (operation === "+") {
    result = Num1+Num2;
}else if (operation ==="-"){
    result = Num1-Num2;
}else if (operation==="*"){
    result = Num1*Num2;
}else if(operation==="/"){
    if(Num2!==0)
        result=Num1/Num2;
}else{result="Invalid Operation";

}
alert(result)