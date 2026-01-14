//HoF
//Higher Order Function
let sum=(a,b)=>a+b
function abc()
{
    return "abc working"
}
let xyz=(test)=>
{
    console.log(test());
}    
xyz(abc)