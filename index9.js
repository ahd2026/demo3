let add_emp_demo = document.getElementById("add-emp_demo");
let ok_demo = document.getElementById("ok_demo");
let delete2 = document.getElementById("delete");
let ok_demo6 = document.getElementById("ok_demo6");
let ok_demo4 = document.getElementById("ok_demo4");
let ok_demo5 = document.getElementById("ok_demo5");
let close_Demo3 = document.getElementById("close_Demo3");
let search_emp = document.getElementById("search-emp");
let alert_demo = document.querySelector(".alert_demo");
let contact_demo3 = document.querySelector(".contact-demo3");
let alert_demo6 = document.querySelector(".alert_demo6");
let alert_demo4 = document.querySelector(".alert_demo4");
let alert_demo5 = document.querySelector(".alert_demo5");





add_emp_demo.onclick=function()
{
     alert_demo.style.display="flex"
     ok_demo.onclick=function()
     {
         alert_demo.style.display="none"
    }
}


delete2.onclick=function()
{
    alert_demo5.style.display="flex"
     ok_demo5.onclick=function()
    {
        alert_demo5.style.display="none"
    }
}

update.onclick=function()
{
    alert_demo4.style.display="flex"
     ok_demo4.onclick=function()
    {
        alert_demo4.style.display="none"
    }

}

window.onload=function()
{
  contact_demo3.style.display="flex"
    close_Demo3.onclick=function()
    {
        contact_demo3.style.display="none"
    }
}