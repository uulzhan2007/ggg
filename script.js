const a = "hello world";
const b = 7;
// const c = (undef);

console.log(a == b)
console.log(a != b)

console.log(typeof a);     
console.log(typeof b);

console.log(a/"test");
// console.log(undef);


let d = prompt ("Введите сумму","");
let discount = "0%";

if(d <= 100 ){
 discount = prompt ("Скидка 0%");
} 

if(d == 500){
    discount = prompt ("скидка 5%");  
}

if(d == 1000){
    discount = prompt ("скидка 10%");  
}

if(d >= 1000){
    discount = prompt ("скидка 15%");  
}



