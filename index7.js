let save_demo = document.getElementById("save-demo");
let add_demo = document.getElementById("add-demo");
let tbody1 =document.getElementById("tbody1");
let table =document.getElementById("table");
let avalibalitem_new =document.getElementById("avalibal_item")
let printall = document.getElementById("printall");
let print2 = document.getElementById("print");
let update = document.getElementById("update");
let barcode = document.querySelector(".barcode");
let nameitem = document.querySelector(".name_item");
let name_suplier = document.querySelector(".name_suplier");
let price = document.querySelector(".price");
let basic_item = document.querySelector(".basic_item");
let cansel_item = document.querySelector(".cansel_item");
let avalibal_item = document.querySelector(".avalibal_item");
let stutes_item = document.querySelector(".stutes_item");
let sell_item = document.querySelector(".sell_item");
let profet_item = document.querySelector(".profet_item");
let alert = document.querySelector(".alert")
let done = document.getElementById("done")
let search = document.getElementById("search")

let deletedemo = document.getElementById("delete")
let printall_demo = document.getElementById("printall-demo")
let ok_demo = document.getElementById("ok_demo")
let ok_demo2  = document.getElementById("ok_demo2")
let ok_demo3  = document.getElementById("ok_demo3")
let ok_demo4  = document.getElementById("ok_demo4")
let ok_demo5  = document.getElementById("ok_demo5")
let ok_demo6  = document.getElementById("ok_demo6")
let safe2_item = document.getElementById("safe2_item")
let safe2_itemll = document.querySelector(".safe2_item")
let done5 = document.getElementById("done5");
let alert_demo = document.querySelector(".alert_demo");
let alert_demo2 = document.querySelector(".alert_demo2");
let alert_demo3 = document.querySelector(".alert_demo3");
let alert_demo4 = document.querySelector(".alert_demo4");
let alert_demo5 = document.querySelector(".alert_demo5");
let alert_demo6 = document.querySelector(".alert_demo6");
let contact_demo = document.querySelector(".contact-demo");
let close_Demo = document.getElementById("close_Demo");

add_demo.onclick=function()
{
    let row_demo = document.createElement("tr")
    row_demo.classList.add("table-row-demo");
    row_demo.innerHTML = 
    `
    
    <td><button id="print"><i class="fa-solid fa-print" style="color: rgb(252, 252, 252);"></i></button></td>
        <td><button id="update"><i class="fa-solid fa-pen"></i></button></td>
        <td><button id="delete"><i class="fa-solid fa-trash"></i></button></td>
        <td><input type="text" placeholder="اجمالي الربح" class="profet_item" readonly></td>
        <td><input type="text" placeholder="اجمالي البيع" class="sell_item" oninput="total_profet_demo(this.closest('tr'))"></td>
        <td><input type="text" placeholder="الحالة" class="stutes_item"></td>
        <td><input type="number" placeholder="المخزون الصافي"  class="safe2_item" readonly></td>
        <td><input type="number" placeholder="المخزون المتوفر" class="avalibal_item" readonly></td>
        <td><input type="number" placeholder="المخزون الملغي" class="cansel_item" oninput="total_alsafe_demo(this.closest('tr')) ; "></td>
        <td><input type="number" placeholder="المخزون الاساسي" class="basic_item" oninput="calcAvailable_demo(this.closest('tr')); total_profet_demo(this.closest('tr')) ; "></td>
        <td><input type="number" placeholder="السعر" class="price" oninput="total_profet_demo(this.closest('tr'))"></td>
        <td><input type="text" placeholder="الباركود" class="barcode"></td>
        <td><input type="text" placeholder="المنتج" class="name_item"></td>
        <td><input type="text" placeholder="المورد" class="name_suplier"></td>
        <td id="number"></td>
    
    
    `
    tbody1.appendChild(row_demo)   
}

save_demo.onclick=function()
{

    alert_demo.style.display="flex"
    ok_demo.onclick=function()
    {
        alert_demo.style.display="none"
    }
    
}

printall_demo.onclick=function()
{
    alert_demo2.style.display="flex"
    ok_demo2.onclick=function()
    {
        alert_demo2.style.display="none"
    }

}

print2.onclick=function()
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
function readDemo(){
    let table = '';

    for(let i=0; i<demoData.length; i++){
        let item = demoData[i];

        table += `
        <tr>
            <td><button class="print-btn"><i class="fa-solid fa-print"></i></button></td>
            <td><button class="update-btn"><i class="fa-solid fa-pen"></i></button></td>
            <td><button class="delete-btn"><i class="fa-solid fa-trash"></i></button></td>
            <td>${item.profet_item}</td>
            <td>${item.sell_item}</td>
            <td>${item.stutes_item}</td>
            <td>${item.safe2_item}</td>
            <td>${item.avalibal_item}</td>
            <td>${item.cansel_item}</td>
            <td>${item.basic_item}</td>
            <td>${item.price}</td>
            <td>${item.barcode}</td>
            <td>${item.nameitem}</td>
            <td>${item.name_suplier}</td>
            <td>${item.number}</td>
        </tr>
        `;
    }

    tbody1.innerHTML = table;
}

deletedemo.onclick=function()
{
    alert_demo5.style.display="flex"
     ok_demo5.onclick=function()
    {
        alert_demo5.style.display="none"
    }
}

search.onkeyup=function()
{
     alert_demo6.style.display="flex"
     ok_demo6.onclick=function()
    {
        alert_demo6.style.display="none"
    }
}

function calcAvailable_demo(row){
    let basic = row.querySelector(".basic_item")
    let available = row.querySelector(".avalibal_item")
    available.value = basic.value;
    alertLowStock(row)
}

function total_profet_demo(row) {
        let priceInput = row.querySelector(".price");
        let basicInput = row.querySelector(".basic_item");
        let sellInput = row.querySelector(".sell_item");
        let profetInput = row.querySelector(".profet_item");

        if(priceInput && basicInput && sellInput && profetInput) {
            let pricE = Number(priceInput.value) || 0;
            let basic = Number(basicInput.value) || 0;
            let sell = Number(sellInput.value) || 0;

            let sum1 = sell - (pricE * basic);
            profetInput.value = sum1;
        }
}

function calcAvailable_demo(row){
    let basic = row.querySelector(".basic_item")
    let available = row.querySelector(".avalibal_item")
    available.value = basic.value;
    alertLowStock_demo(row)
}

function total_alsafe_demo(row) {
let avalibal = Number(row.querySelector(".avalibal_item").value)|| 0 ;
let cansel = Number(row.querySelector(".cansel_item").value) || 0;
let safe2 = row.querySelector(".safe2_item");

let result = cansel + avalibal;
safe2.value = result;

console.log("cansel = ", cansel);
console.log("avalibal =", avalibal);
console.log("result is ", result);

alertLowStock_demo(row);
}


function alertLowStock_demo(row) {
    let available = row.querySelector(".avalibal_item");
    if (Number(available.value) < 5 ) {
        available.style.backgroundColor = "red";
    }
    else
    {
        available.style.backgroundColor = "green";
    }

}

window.onload=function()
{
    contact_demo.style.display="flex"
    close_Demo.onclick=function()
    {
        contact_demo.style.display="none"
    }
}