// function sayhello(){
//     console.log("hello world")
// }
// sayhello()


// function greet(name){
//    console.log("hello"+" "+ name)
// }
// greet("amit")


// function add(v1,v2){
//     return v1+ v2;
// }
// console.log(add(2,4))


// function double(num){
//     return num*2
// }
// console.log(double(10))

// function add(a,b){
//     return a+b
// }
// console.log(add(10,2))

// function subs(b,a){
// return b-a;
// }
// console.log(subs(3,1))

// function multi(a,b){
//     return a*b;
// }
// console.log(multi(2,3))


// function div (a,b){
//     if(b===0){
//         return "Error"
//     }
//     return a/b
// }
// console.log(div(10,5))
// console.log(div(7,0))
// console.log(div(10,2))

// function greetuser(name ="Guest"){
//     return `Hello ${name}`
// }
// console.log(greetuser("Ashutosh"))
// console.log(greetuser())


// function power(base,exponent =2){
//     return base **exponent
// }
// console.log(power(10,4))




// function findmax (a,b,c){
//    return Math.max(a,b,c)
// }
// console.log(findmax(3,5,10))

    

function fact (n){
   if(n%2===0){
      return undefined;
   }
   if((n === 0 || n === 1)){
      return 1
   }
   return n * fact(n - 1)
}
