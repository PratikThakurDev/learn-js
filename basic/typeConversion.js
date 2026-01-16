let score = 33 
console.log(typeof score) 

score = "33"
console.log(typeof score ) 

let scoreInNum = Number(score)
console.log(typeof scoreInNum) 

/*
"33" => 33 ; "33abc" => Nan ; null => 0 ; undefined => Nan
*/

let isLoggedIn = 1 
let booleanIsLoggedIn = Boolean(isLoggedIn)

console.log(booleanIsLoggedIn) 
/*
1 => true ; 0 => false ; "" => false ; "pratik" => true
*/

let number = 33 
let stringNum = String(number) 
console.log(typeof stringNum)