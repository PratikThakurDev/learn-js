const accountId = 14444 
let accountName = "John Snow"
var accountPassword = "123344"
accountCity = "Jaipur" 
let accountState ;

// accountId = 123 // Not allowed

accountName = "Not John Snow"
accountPassword = "123"
accountCity = "Not jaipur"

/*
Prefer not to use var
Becoz of issue in block scope and functional scope
*/

console.log(accountId);
console.table([accountId,accountName,accountPassword,accountCity,accountState])
