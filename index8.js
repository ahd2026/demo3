let save_demo = document.getElementById("save_demo");
let alert_demo = document.querySelector(".alert_demo");
let alert_demo4 = document.querySelector(".alert_demo4");
let alert_demo5 = document.querySelector(".alert_demo5");
let alert_demo6 = document.querySelector(".alert_demo6");
let contact_demo2 = document.querySelector(".contact-demo2");
let ok_demo = document.getElementById("ok_demo");
let ok_demo4 = document.getElementById("ok_demo4");
let ok_demo5 = document.getElementById("ok_demo5");
let ok_demo6 = document.getElementById("ok_demo6");
let close_Demo2 = document.getElementById("close_Demo2");
let delete_demo = document.getElementById("delete");
let update = document.getElementById("update");
let search_product = document.getElementById("search_product");

save_demo.onclick=function()
{
    alert_demo.style.display="flex"
    ok_demo.onclick=function()
    {
        alert_demo.style.display="none"
    }
}


delete_demo.onclick=function()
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
    contact_demo2.style.display="flex"
    close_Demo2.onclick=function()
    {
        contact_demo2.style.display="none"
    }
}