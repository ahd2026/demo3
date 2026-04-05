    let nav = document.getElementById("nav");
    let icon =document.getElementById("icon");
    let alert4 =document.getElementById("alert4");
    let yes =document.getElementById("yes");
    let no =document.getElementById("no");
    let totalprice_curd2=document.getElementById("totalprice");
    let totalprice_curd1=document.getElementById("totalprice1");
    let create_tr =document.getElementById("create")
    let product_row = document.querySelector(".products-container")
    let date_invoice =document.getElementById("date-invoice");
    let name_invoice =document.getElementById("name-invoice");
    let id_invoice =document.getElementById("id-invoice");
    let payment =document.getElementById("payment");
    let payment2 =document.getElementById("payment2");
    let note_invoice =document.getElementById("note-invoice");
    let cansel_invoice =document.getElementById("cansel-invoice");
    let add_invoice =document.getElementById("add-invoice");
    let search_invouce =document.getElementById("search-invouce");
    let tbody4 =document.getElementById("tbody4");
    let mood4 = "حفظ" ;
    let element4 ;
    let index ;
    let discount_invoice =document.getElementById("discount-invoice");
    let count_invoice =document.getElementById("count-invoice");
    let price_invoice =document.getElementById("price-invoice");
    let namee_invoice =document.getElementById("namee-invoice");
    let cansel2_invoice =document.getElementById("cansel2-invoice");
    let add2_invoice =document.getElementById("add2-invoice");
    let tb4 = document.getElementById("tb4");


    let ok_demo6  = document.getElementById("ok_demo6");
    let ok_demo5  = document.getElementById("ok_demo5");
    let ok_demo4  = document.getElementById("ok_demo4");
    let ok_demo3  = document.getElementById("ok_demo3");
    let ok_demo  = document.getElementById("ok_demo");
    let alert_demo = document.querySelector(".alert_demo");
    let alert_demo3 = document.querySelector(".alert_demo3");
    let alert_demo4 = document.querySelector(".alert_demo4");
    let alert_demo5 = document.querySelector(".alert_demo5");
    let alert_demo6 = document.querySelector(".alert_demo6");
    let print1 = document.getElementById("print") 
    let update = document.getElementById("update") ;
    let deletee = document.getElementById("delete") ;
    let contact_demo4 = document.getElementById("contact-demo4") ;
    let close_Demo = document.getElementById("close_Demo") ;
    
deletee.onclick=function()
{
    alert_demo5.style.display="flex"
     ok_demo5.onclick=function()
    {
        alert_demo5.style.display="none"
    }
}

add_invoice.onclick=function()
{

    alert_demo.style.display="flex"
    ok_demo.onclick=function()
    {
        alert_demo.style.display="none"
    }
    
}


print1.onclick=function()
{
    alert_demo3.style.display="flex"
    ok_demo3.onclick=function()
    {
        alert_demo3.style.display="none"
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



add2_invoice.onclick=function()
{

    alert_demo.style.display="flex"
    ok_demo.onclick=function()
    {
        alert_demo.style.display="none"
    }
    
}

search_invouce.onkeyup=function()
{
     alert_demo6.style.display="flex"
     ok_demo6.onclick=function()
    {
        alert_demo6.style.display="none"
    }
}


        create_tr.onclick = function() {

        // أولًا أظهر الحاوية إذا كانت مخفية
        let container = document.querySelector(".products-container");
        container.style.display = "block";

        // إنشاء صف جديد
        let new_row = document.createElement("div");
        new_row.className = "product-row activee"; // الصف جديد + نشط
        new_row.style.display = "block";           // إظهاره

        // محتوى الصف
        new_row.innerHTML = `
            <input type="number" class="discount-invoice" placeholder="الخصم" oninput="sumcurd2()">
            <input type="number" class="count-invoice" placeholder="الكمية" oninput="sumcurd2()">
            <input type="number" class="price-invoice" placeholder="السعر" oninput="sumcurd2()">
            <input type="text" class="namee-invoice" placeholder="المنتج او باركود">
            <input type="hidden" class="totalprice-curd2">
        `;

        // أضف الصف للحاوية
        container.appendChild(new_row);
    }

    window.onload=function()
{
    contact_demo4.style.display="flex"
    close_Demo.onclick=function()
    {
        contact_demo4.style.display="none"
    }
}