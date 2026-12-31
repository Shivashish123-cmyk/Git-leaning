const button=document.getElementById("addBtn").addEventListener('click',()=>{
    const n1=document.getElementById("num1");
    const num1=Number(n1.value);
    const n2=document.getElementById("num2");
    const num2=Number(n2.value);
    const sum=num1+num2;
    console.log(sum);
    const r=document.getElementById("result");

    r.innerText=`Result:${sum}`;
    n1.value="";
    n2.value="";
})
console.log("shiv")
console.log("Bug fixed");