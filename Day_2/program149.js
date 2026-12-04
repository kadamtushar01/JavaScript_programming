function SumFactors(iNo)
{   
    let iCnt = 0;
    let isum = 0; 
    
    for(let iCnt = 1 ; iCnt<=iNo/2 ;iCnt++)
    {
        if(iNo % iCnt == 0)
        {   
            isum = isum + iCnt
        }
    }
    return isum
}
function main()
{
    let iRet = 0;
 iRet = SumFactors(12)

 console.log("Summation of factors :",iRet);
}

main()