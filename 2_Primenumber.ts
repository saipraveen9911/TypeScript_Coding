function isPrime(integer:number):string{
    if (integer<=0)
    {
        return `Please check the given number ${integer} should be greater than zero`
    }
    else
    {let count=0
        for(let i=0;i<integer/2;i++)
        {
            if(integer%2==0)
            {
                count++
            }
        }
        if(count>1)
        {
            return `the given number ${integer} is not Prime`
        }
        else
        {
            return `the given number ${integer} is Prime`
        }
    }

    
}

console.log(isPrime(7))
console.log(isPrime(199))
console.log(isPrime(500))