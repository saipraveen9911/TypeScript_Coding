
function isEven(integer:number):string
{
    if(integer%2==0 && integer>0)
    {
        return `The given number ${integer} is Even`
    }
    else if (integer%2!=0 && integer>0)
    {
        return `The given number ${integer} is Even`
    }
    else
    {
        return `Please check the given number ${integer} should be greater than zero`
    }
}

console.log(isEven(500))
console.log(isEven(-1))
console.log(isEven(179))
console.log(isEven(0))