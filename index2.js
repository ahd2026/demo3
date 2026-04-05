let icon =document.getElementById("icon");
let nav =document.getElementById("nav");
let add =document.getElementById("add");
let done2 =document.getElementById("ahd");
let save =document.getElementById("save");
let tbody1 =document.getElementById("tbody1");
let table =document.getElementById("table");
let delete2026 =document.getElementById("delete2026")
let update2026 =document.getElementById("update2026")
let avalibalitem_new =document.getElementById("avalibal_item")
let printall = document.getElementById("printall");
let print2 = document.querySelector(".print");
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
let mood2 = "اضافة" ;
let element2 ;

let safe2_item = document.getElementById("safe2_item")
let safe2_itemll = document.querySelector(".safe2_item")
let done5 = document.getElementById("done5");
let alert5 = document.querySelector(".alert5");



// ------------------- navbar + table(css) ------------------- //

// icon.onclick=function()
//     {
//     let active= nav.classList.toggle("active")
// }



// ------------------- btn add ------------------- //

add.onclick = function() {
    let row = document.createElement("tr");
    row.classList.add("table-row");
    row.innerHTML = `
        <td><button id="print"><i class="fa-solid fa-print" style="color: rgb(252, 252, 252);"></i></button></td>
        <td><button id="update"><i class="fa-solid fa-pen"></i></button></td>
        <td><button id="delete"><i class="fa-solid fa-trash"></i></button></td>
        <td><input type="text" placeholder="اجمالي الربح" class="profet_item" readonly></td>
        <td><input type="text" placeholder="اجمالي البيع" class="sell_item" oninput="total_profet(this.closest('tr'))"></td>
        <td><input type="text" placeholder="الحالة" class="stutes_item"></td>
        <td><input type="number" placeholder="المخزون الصافي"  class="safe2_item" readonly></td>
        <td><input type="number" placeholder="المخزون المتوفر" class="avalibal_item" readonly></td>
        <td><input type="number" placeholder="المخزون الملغي" class="cansel_item" oninput="total_alsafe(this.closest('tr')) ; "></td>
        <td><input type="number" placeholder="المخزون الاساسي" class="basic_item" oninput="calcAvailable(this.closest('tr')); total_profet(this.closest('tr')) ; "></td>
        <td><input type="number" placeholder="السعر" class="price" oninput="total_profet(this.closest('tr'))"></td>
        <td><input type="text" placeholder="الباركود" class="barcode"></td>
        <td><input type="text" placeholder="المنتج" class="name_item"></td>
        <td><input type="text" placeholder="المورد" class="name_suplier"></td>
        <td id="number"></td>
    `;
    tbody1.appendChild(row);
    fetch("/.netlify/functions/stores", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: "مخزن جديد"
    }),
  })
  .then(res => res.json())
  .then(data => {
    console.log(data);
    alert("تم إضافة مخزن بنجاح");
  });
}


// ------------------- btn save ------------------- //

    let array_item_table  ;
    if(localStorage.Product_item_table1 != null)
    {
        array_item_table=JSON.parse(localStorage.Product_item_table1)
    }
    else
    {
        array_item_table =[];
    }
save.onclick=function()
{
let rows =tbody1.querySelector(".table-row")
    if(rows === null)
        {
            alert.style.display="block"
        }            
    let inputs = rows.querySelectorAll("input");
    
         let barcode = inputs[8].value;
        let nameitem = inputs[9].value;
    if(barcode !== '' ||  nameitem !== '')
    {
        let object_item_table1 =
        {
            profet_item:inputs[0].value ,
            sell_item:inputs[1].value ,
        stutes_item:inputs[2].value ,
        safe2_item:inputs[3].value ,
        avalibal_item:inputs[4].value ,
        cansel_item:inputs[5].value ,
        basic_item:inputs[6].value ,
        price:inputs[7].value ,
        barcode:inputs[8].value ,
        nameitem:inputs[9].value ,
        name_suplier:inputs[10].value ,
    }
    
    if(mood2 === "اضافة")
        {
            array_item_table.unshift(object_item_table1);
            localStorage.setItem("Product_item_table1",JSON.stringify(array_item_table));
        }
        else
            {
        array_item_table[element2]=object_item_table1
        localStorage.setItem("Product_item_table1",JSON.stringify(array_item_table));
        save.innerHTML = "اضافة"
        save.style.backgroundColor="black"        
        mood2 ="اضافة"
    }
    
    read_item();
}
else
{
    alert5.style.display="flex"
    done5.onclick=function()
    {
        alert5.style.display="none"
    }
}
}



// ------------------- btn alert ------------------- //

done.onclick=function()
    {
        alert.style.display="none"
}


// ------------------- read data ------------------- //

function read_item()
    {
        let table = '';
        for (let i = 0; i < array_item_table.length; i++) {
            let sum = array_item_table.length-i       
            table +=
            `
            <tr>
            <td><button onclick="print(${i})" id="print"><i class="fa-solid fa-print" style="color: rgb(252, 252, 252);"></i></button></td>
            <td><button onclick="update_item(${i})" id="update"><i class="fa-solid fa-pen"></i></button></td>
            <td><button onclick="delete_item(${i})" id="delete"><i class="fa-solid fa-trash"></i></button></td>
            <td>${array_item_table[i].profet_item}</td>
            <td>${array_item_table[i].sell_item}</td>
            <td>${array_item_table[i].stutes_item}</td>
            <td>${array_item_table[i].safe2_item}</td>
            <td>${array_item_table[i].avalibal_item}</td>
            <td>${array_item_table[i].cansel_item}</td>
            <td>${array_item_table[i].basic_item}</td>
            <td>${array_item_table[i].price}</td>
            <td>${array_item_table[i].barcode}</td>
            <td>${array_item_table[i].nameitem}</td>
            <td>${array_item_table[i].name_suplier}</td>
            <td  id="number">${sum}</td>
            </tr> 
            `
        }
        tbody1.innerHTML=table
}
read_item();

// -------------------delete date ------------------- //

function delete_item(i)
    {
        array_item_table.splice( i , 1 );
        localStorage.setItem("Product_item_table1", JSON.stringify(array_item_table));
        read_item();
}

// ------------------- update data ------------------- //

function update_item(i) {
        let row = tbody1.rows[i];
        row.classList.add("table-row");
        row.innerHTML = `
    <td><button id="print"><i class="fa-solid fa-print" style="color: rgb(252, 252, 252);"></i></button></td>
    <td><button onclick="update_item(${i})" id="update"><i class="fa-solid fa-pen"></i></button></td>
    <td><button onclick="delete_item(${i})" id="delete"><i class="fa-solid fa-trash"></i></button></td>

    <td><input value="${array_item_table[i].profet_item}" type="text" placeholder="اجمالي الربح" readonly class="profet_item"></td>
    <td><input value="${array_item_table[i].sell_item}" type="text" placeholder="اجمالي البيع" class="sell_item" 
        oninput="total_profet(this.closest('tr'))"></td>
    <td><input value="${array_item_table[i].stutes_item}" type="text" placeholder="الحالة" class="stutes_item"></td>
    
    <td><input type="number" placeholder="المخزون الصافي" id="safe2_item" class="safe2_item" readonly></td>

    <td><input value="${array_item_table[i].avalibal_item}" type="number" placeholder="المخزون المتوفر"  class="avalibal_item" readonly></td>
    
    <td> <input value="${array_item_table[i].cansel_item}" type="number" placeholder="المخزون الملغي" class="cansel_item" 
    oninput="total_alsafe(this.closest('tr'));"> </td>

    <td><input value="${array_item_table[i].basic_item}" type="number" placeholder="المخزون الاساسي" class="basic_item" 
    oninput="calcAvailable(this.closest('tr'));total_profet(this.closest('tr')) ;"></td>
    
    <td><input value="${array_item_table[i].price}" type="number" placeholder="السعر" class="price" 
    oninput="total_profet(this.closest('tr'))"></td>

    <td><input value="${array_item_table[i].barcode}" type="text" placeholder="الباركود" class="barcode"></td>

    <td><input value="${array_item_table[i].nameitem}" type="text" placeholder="المنتج" class="name_item"></td>
    <td><input value="${array_item_table[i].name_suplier}" type="text" placeholder="المورد" class="name_suplier"></td>
    
    <td id="number">${array_item_table.length - i}</td>
    `;

    save.style.background = "green";
    save.innerHTML = "تعديل";
    mood2 = "التعديل";
    element2 = i;
    total_profet(row)
    alertLowStock(row);
}


// ------------------- search ------------------- //

search.oninput=function() {
        let table = '';
        let value2 = search.value.toLowerCase(); 
        
        for (let i = 0; i < array_item_table.length; i++) {
            let item = array_item_table[i];
            
            let name = item.nameitem.toLowerCase();
            let suplier = item.name_suplier.toString().toLowerCase();
            let barcode = item.barcode.toString();

            if (name.includes(value2) || suplier.includes(value2) || barcode.includes(value2)) {
                let sum = array_item_table.length - i;
                table += `
                <tr>
            <td><button id="print"><i class="fa-solid fa-print" style="color: rgb(252, 252, 252);"></i></button></td>
            <td><button onclick="update_item(${i})" id="update"><i class="fa-solid fa-pen"></i></button></td>
            <td><button onclick="delete_item(${i})" id="delete"><i class="fa-solid fa-trash"></i></button></td>
            <td>${array_item_table[i].profet_item}</td>
            <td>${array_item_table[i].sell_item}</td>
            <td>${array_item_table[i].stutes_item}</td>
            <td>${array_item_table[i].safe2_item}</td>
            <td>${array_item_table[i].avalibal_item}</td>
            <td>${array_item_table[i].cansel_item}</td>
            <td>${array_item_table[i].basic_item}</td>
            <td>${array_item_table[i].price}</td>
            <td>${array_item_table[i].barcode}</td>
            <td>${array_item_table[i].nameitem}</td>
            <td>${array_item_table[i].name_suplier}</td>
            <td  id="number">${sum}</td>
            </tr> 
                `
            }
        }

        tbody1.innerHTML = table; 
}




// ------------------- total profet ------------------- //

function total_profet(row) {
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



// ------------------- avalibale and basic ------------------- //

function calcAvailable(row){
    let basic = row.querySelector(".basic_item")
    let available = row.querySelector(".avalibal_item")
    available.value = basic.value;
    alertLowStock(row)
}


// ------------------- total alsafe ------------------- //

function total_alsafe(row) {
let avalibal = Number(row.querySelector(".avalibal_item").value)|| 0 ;
let cansel = Number(row.querySelector(".cansel_item").value) || 0;
let safe2 = row.querySelector(".safe2_item");

let result = cansel + avalibal;
safe2.value = result;

console.log("cansel = ", cansel);
console.log("avalibal =", avalibal);
console.log("result is ", result);

alertLowStock(row);
}


// ------------------- aleart  ------------------- //

function alertLowStock(row) {
    let available = row.querySelector(".avalibal_item");
    if (Number(available.value) < 5 ) {
        available.style.backgroundColor = "red";
    }
    else
    {
        available.style.backgroundColor = "green";
    }

}



// ------------------- print one tr in table ------------------- //

function print(i)
{
    let print_Emp = array_item_table[i];
    let printWindow = window.open('', 'فاتورتي', 'width=2000,height=1500');
    printWindow.document.write(
        `
        <html lang="en">
            <head>
            <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <title>فاتورتي</title>
                <style>
                    body {
                        margin: 0;
                        padding: 0;
                        background: linear-gradient(135deg, #094390, #3DB14A);
                        color: white;
                    }

       

                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-bottom: 40px;
                        table-layout: fixed;
                    }

                    th, td {
                        border: 2px solid white;
                        padding: 15px;
                        text-align: center;
                        font-size: 18px;
                        word-wrap: break-word;
                    }

                    th {
                        background: rgba(0,0,0,0.5);
                        font-weight: bold;
                    }

                    td {
                        background: rgba(0,0,0,0.3);
                    }

                    .footer {
                        text-align: center;
                        font-size: 22px;
                        margin-top: 20px;
                        font-weight: bold;
                        bottom:10%;
                        left:50%;
                        position: absolute;
                        transform: translateX(-50%);
                        font-family: 'Courier New', Courier, monospace;
                        background:black;
                        padding:8px 25px ;
                        border:3px solid white;
                        border-radius: 5px;
                    }

                    h1
                    {
                    text-align : center ;
                        font-family: 'Courier New', Courier, monospace;
                        background:black;
                        padding:8px 25px ;
                        border:3px solid white;
                        border-radius: 5px;
                        margin : 20px 100px;
                    }
                </style>
            </head>
            <body>
                <h1>فاتورتي</h1>
             <div class="table1">
        
        <table id="table">
                <thead>
                    <tr>
                        <th>اجمالي الربح</th>
                        <th>اجمالي البيع</th>
                        <th>الحالة</th>
                        <th> المتوفر</th>
                        <th> الملغي</th>
                        <th> الاساسي</th>
                        <th>السعر</th>
                        <th>الباركود</th>
                        <th>اسم المنتج</th>
                        <th>المورد</th>
                        <th>#</th>
    </tr>
    </thead>
    <tbody id="tbody1">
    <tr>
    <td>${print_Emp.profet_item}</td>
    <td>${print_Emp.sell_item}</td>
    <td>${print_Emp.stutes_item}</td>
    <td>${print_Emp.avalibal_item}</td>
    <td>${print_Emp.cansel_item}</td>
    <td>${print_Emp.basic_item}</td>
    <td>${print_Emp.price}</td>
    <td>${print_Emp.barcode}</td>
    <td>${print_Emp.nameitem}</td>
    <td>${print_Emp.name_suplier}</td>
    <td></td>
        </tr>
        
</tbody>
</table>

<div class="footer">
<footer>شكراً لاستخدامكم نظام فاتورتي  </footer>
</div>  
`
);
printWindow.document.close();
    printWindow.print()
}


// ------------------- print all table ------------------- //

printall.onclick=function printFullTable() {
    let table = document.getElementById("table");
        
        let tableHTML = table.outerHTML;
        let printWindow = window.open('', '', 'width=2000,height=1500');
            printWindow.document.write(`
                <html>
                <head>
                <title>فاتورتي</title>
                <style>
                    body { font-family: Arial, sans-serif; direction: rtl; text-align: center; background: linear-gradient(135deg, #094390, #3DB14A); }
                    table { width: 100%; border-collapse: collapse; margin-bottom: 20px; table-layout: fixed; font-size:18px; }
                    th, td { padding: 8px; text-align: center; font-size:18px; }
                    th { background:white; color:black; border: 1px solid black; }
                    td { border: 1px solid white; color:white; background:black; }
                    /* اخفاء أول 3 أعمدة */
                    th:nth-child(-n+3), td:nth-child(-n+3) { display: none; }
                    .footer { text-align: center; font-size: 22px; margin-top: 20px; font-weight: bold; bottom:10%; left:50%; position: absolute; transform: translateX(-50%); font-family: 'Courier New', Courier, monospace; background:black; padding:8px 25px; border:3px solid white; border-radius: 5px; color:white; }
                    h1 { text-align: center; color:white; font-family: 'Courier New', Courier, monospace; background:black; padding:8px 25px; border:3px solid white; border-radius: 5px; margin: 20px 100px; }
                </style>
                </head>
                <body>
            <h1>فاتورتي</h1>
            ${tableHTML}
            <div class="footer">
            <footer>شكراً لاستخدامكم نظام فاتورتي</footer>
            </div>
            </body>
            </html>
            `);
            printWindow.document.close();
            printWindow.print();
    }
