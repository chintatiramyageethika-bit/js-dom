var text1=document.querySelector("#text1")
var btn1=document.querySelector("#btn1")
var text2=document.querySelector("#text2")
var btn2=document.querySelector("#btn2")
btn1.addEventListener('click',()=>
{
    text1.innerHTML=" Something is better than nothing "
    text1.style.background="crimson"
    text1.style.color="white"
})
btn2.addEventListener('click',()=>
{
    text2.innerHTML=" Hardwork never fails "
    text2.style.background="orange"
    text2.style.color="white"
})