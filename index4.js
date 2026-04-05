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
    let mood44 = "حفظ" ;
    let element44 ;



    let array ;
    if(localStorage.product4 != null)
    {
        array=JSON.parse(localStorage.product4);
    }
    else
    {
    array = [];
    }

    add_invoice.onclick=function()
    {
        let object = 
        {
            date_invoice:date_invoice.value,
            name_invoice:name_invoice.value,
            id_invoice:id_invoice.value,
            payment:payment.value,
            payment2:payment2.value,
            note_invoice:note_invoice.value,
            totalprice_curd1:totalprice_curd1.value,
        }   
        if(mood4 === "حفظ")
        {
            array.unshift(object);
            localStorage.setItem('product4', JSON.stringify(array));
        }
        else
            {
            array[element4]=object;
            localStorage.setItem('product4', JSON.stringify(array));
            add_invoice.innerHTML="حفظ";
            add_invoice.style.backgroundColor="black";
            add_invoice.style.color="white";
            add_invoice.style.border="2px solid white";
            mood4 ="حفظ"
        }
        read();
        clean();
    }



    function clean()
    {
        date_invoice.value='';
        name_invoice.value='';
        id_invoice.value='';
        note_invoice.value='';
        payment.value='';
        payment2.value='';
        totalprice_curd1.value='';
    }



    cansel_invoice.onclick=function()
    {
    date_invoice.value='';
    name_invoice.value='';
    id_invoice.value='';
    note_invoice.value='';
    payment.value='';
    payment2.value='';
    totalprice_curd1.value='';
    }



    function read()
    {
        let table4 = '' ;
        for (let x = 0; x < array.length; x++) {
            let sum4 = array.length - x
            table4 +=
            `
            <tr>
                        <td><button onclick="printInvoice(${x})" id="print"><i class="fa-solid fa-print" style="color: rgb(252, 252, 252);"></i></button></td>
                        <td><button onclick="updatedata(${x})" id="update"><i class="fa-solid fa-pen"></i></button></td>
                        <td><button onclick="deletedata(${x})" id="delete"><i class="fa-solid fa-trash"></button></td>
                        <td class="total-price">${array[x].totalprice_curd1}</td>
                        <td>${array[x].note_invoice}</td>
                        <td>${array[x].payment2}</td>
                        <td>${array[x].payment}</td>
                        <td>${array[x].date_invoice}</td>
                        <td>${array[x].name_invoice}</td>
                        <td>${array[x].id_invoice}</td>
                        <td>${sum4}</td>
                    </tr> 
            `
        }
        tbody4.innerHTML=table4;
    }
    read();



    yes.onclick=function(x)
    {
        array.splice(x,1);
        localStorage.setItem('product4', JSON.stringify(array));
        read();
        alert4.style.display="none"  
    }



    no.onclick=function()
    {
        alert4.style.display="none"  
        
    }




    function deletedata()
    {
        alert4.style.display="block"  
    }




    function updatedata(x)
    {
        id_invoice.value=array[x].id_invoice;
        totalprice_curd1.value=array[x].totalprice_curd1;
        name_invoice.value=array[x].name_invoice;
        date_invoice.value=array[x].date_invoice;
        payment.value=array[x].payment;
        payment2.value=array[x].payment2;
        note_invoice.value=array[x].note_invoice;
        add_invoice.innerHTML="التحديث"
        add_invoice.style.backgroundColor="green";
        add_invoice.style.color="black";
        add_invoice.style.border="2px solid black";
        mood4 = "التحديث"
        element4 = x ;
        
    }

    function printInvoice(x) {
        let invoice = array[x];
        let printWindow = window.open('', 'فاتورتي', 'width=900,height=700');
        printWindow.document.write(`
            <html lang="ar">
            <head>
                <meta charset="UTF-8">
                <title>فاتورتي</title>
                <style>
                    body {
                        font-family: 'Courier New', Courier, monospace;
                        direction: rtl;
                        margin: 0;
                        padding: 0;
                        background: linear-gradient(135deg, #094390, #3DB14A);
                        color: white;
                    }
                    .invoice-container {
                        max-width: 900px;
                        margin: 20px auto;
                        background: #222;
                        padding: 20px;
                        border-radius: 10px;
                        box-shadow: 0 0 10px rgba(0,0,0,0.5);
                    }
                    h1 {
                        text-align: center;
                        background: black;
                        padding: 15px 0;
                        border-radius: 5px;
                        font-size: 28px;
                        margin-bottom: 30px;
                    }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-bottom: 20px;
                        table-layout: fixed;
                        text-align: center;
                    }
                    th, td {
                        border: 2px solid white;
                        padding: 10px;
                        font-size: 16px;
                        word-wrap: break-word;
                    }
                    th {
                        background: rgba(0,0,0,0.7);
                        font-weight: bold;
                    }
                    td {
                        background: rgba(255,255,255,0.05);
                    }
                    .footer {
                        text-align: center;
                        font-size: 20px;
                        margin-top: 20px;
                        font-weight: bold;
                    }
                </style>
            </head>
            <body>
                <div class="invoice-container">
                    <h1>الفاتورة</h1>
                    <table>
                        <tr>
                            <th>رقم الفاتورة</th>
                            <th>اسم العميل</th>
                            <th>التاريخ</th>
                            <th>طريقة الدفع</th>
                            <th>حالة الدفع</th>
                            <th>ملاحظات</th>
                            <th>الحساب</th>
                        </tr>
                        <tr>
                            <td>${invoice.id_invoice}</td>
                            <td>${invoice.name_invoice}</td>
                            <td>${invoice.date_invoice}</td>
                            <td>${invoice.payment}</td>
                            <td>${invoice.payment2}</td>
                            <td>${invoice.note_invoice}</td>
                            <td>${invoice.totalprice_curd1}</td>
                        </tr>
                    </table>
                    <div class="footer">
                        شكراً لاستخدامكم نظام فاتورتي ❤️
                    </div>
                </div>
            </body>
            </html>
        `);
        printWindow.document.close();
        printWindow.print();
    }

    function searchdata() {
        let table4 = '';
        let search4 = search_invouce.value.toLowerCase(); // تحويل البحث إلى صغير
        for (let x = 0; x < array.length; x++) {
            let id = array[x].id_invoice.toLowerCase();
            let name4 = array[x].name_invoice.toLowerCase();
            let sum4 = array.length - x
            if (id.includes(search4) || name4.includes(search4)) {
                table4 += `
                <tr>
                    <td><button onclick="printInvoice(${x})"><i class="fa-solid fa-print" style="color: rgb(252, 252, 252);"></i></button></td>
                    <td><button onclick="updatedata(${x})"><i class="fa-solid fa-pen"></i></button></td>
                    <td><button onclick="deletedata(${x})"><i class="fa-solid fa-trash"></i></button></td>
                    <td>${array[x].note_invoice}</td>
                    <td>${array[x].payment2}</td>
                    <td>${array[x].payment}</td>
                    <td>${array[x].date_invoice}</td>
                    <td>${array[x].name_invoice}</td>
                    <td>${array[x].id_invoice}</td>
                    <td>${sum4}</td>
                </tr>`;
            }
        }
        tbody4.innerHTML = table4;
    }


    // -------------------------- Curd 2 -------------------------- //

    let array4 ;
    if(localStorage.pro4 != null)
                {
                    array4=JSON.parse(localStorage.pro4)
    }
    else
    {
    array4 = [];
    }
    add2_invoice.onclick=function()
    {
            let rows = document.querySelectorAll(".product-row")
            rows.forEach(row => {  
                if(row.classList.contains("activee")) { 
        let object4 = 
        {
        discount_invoice: row.querySelector(".discount-invoice") ? row.querySelector(".discount-invoice").value : 0,
        count_invoice: row.querySelector(".count-invoice") ? row.querySelector(".count-invoice").value : 0,
        price_invoice: row.querySelector(".price-invoice") ? row.querySelector(".price-invoice").value : 0,
        namee_invoice: row.querySelector(".namee-invoice") ? row.querySelector(".namee-invoice").value : '',
        totalprice_curd2: row.querySelector(".totalprice-curd2") ? row.querySelector(".totalprice-curd2").value : 0,
    };
    let currentMode = mood44;
    if(mood44 === "حفظ")
        {
            array4.unshift(object4);
            localStorage.setItem('pro4', JSON.stringify(array4));
        }
        else
            {
                array4[element44]=object4;
                localStorage.setItem('pro4', JSON.stringify(array4));
                add2_invoice.innerHTML="حفظ";
                add2_invoice.style.backgroundColor="black";
                add2_invoice.style.color="white";
                add2_invoice.style.border="2px solid white";
                mood44 ="حفظ"
            }
            showdata();
            let name_product = row.querySelector(".namee-invoice").value.trim();
            let count_product = Number(row.querySelector(".count-invoice").value);
            if(name_product !== "" && !isNaN(count_product) && count_product > 0) 
                {
                    updateStockInStore(name_product, count_product, currentMode);
                }
            }
        })
        sumcurd2();
        clean4();
    }


    function showdata()
    {
        let tablee = '';
        for (let z = 0; z < array4.length; z++) {
            let total4 =array4.length-z
            tablee += 
            `
            <tr>
                <td><button onclick="updatedata4(${z})" id="update"><i class="fa-solid fa-pen"></i></button></td>
                <td><button onclick="deletedata4(${z})" id="delete"><i class="fa-solid fa-trash"></i></button></td>
                <td class="total-price">${array4[z].totalprice_curd2}</td>
                <td>${array4[z].discount_invoice}</td>
                <td>${array4[z].count_invoice}</td>
                <td>${array4[z].price_invoice}</td>
                <td>${array4[z].namee_invoice}</td>
                <td>${total4}</td>
            </tr>
            `
        }
        tb4.innerHTML=tablee
    }
    showdata();



    function clean4()
    {
    let rows = document.querySelectorAll(".product-row")
        rows.forEach(row => {
    row.querySelector(".price-invoice").value = '';
    row.querySelector(".count-invoice").value = '';
    row.querySelector(".discount-invoice").value = '';
    row.querySelector(".namee-invoice").value = '';
    row.querySelector(".totalprice-curd2").value = '';
    });
    }



    cansel2_invoice.onclick=function()
    {
    let rows = document.querySelectorAll(".product-row")
        rows.forEach(row => {
    row.querySelector(".price-invoice").value = '';
    row.querySelector(".count-invoice").value = '';
    row.querySelector(".discount-invoice").value = '';
    row.querySelector(".namee-invoice").value = '';
    row.querySelector(".totalprice-curd2").value = '';
    });
    }



    function deletedata4(z)
    {
        array4.splice(z,1);
        localStorage.setItem("pro4", JSON.stringify(array4));
        showdata();
    }



    function sumcurd2() {

        let rows = document.querySelectorAll(".product-row");

        let finalTotal = 0; // مجموع الفاتورة

        rows.forEach(row => {

            let price = parseFloat(row.querySelector(".price-invoice")?.value) || 0;
            let count = parseFloat(row.querySelector(".count-invoice")?.value) || 0;
            let discount = parseFloat(row.querySelector(".discount-invoice")?.value) || 0;

            let result = (price * count) - discount;

            // حفظ مجموع الصف
            let totalInput = row.querySelector(".totalprice-curd2");
                totalInput.value = result;

            // جمع كل الصفوف
            finalTotal += result;

        });

        // مجموع الفاتورة كامل
        totalprice_curd1.value = finalTotal;
    }



    function updateStockInStore(name_product, count_product, mood44) {
                let storeData = JSON.parse(localStorage.getItem("Product_item_table1")) || [];

                storeData.forEach(item => {
                    if((item.nameitem === name_product || item.barcode === name_product) && mood44 === "حفظ") {
                        let available = Number(item.avalibal_item) - Number(count_product);
                        if(available <= 0)
                        {
                            item.avalibal_item = 0 
                        }
                        else
                            {
                            item.avalibal_item = available 

                        }
                    }
                });

                localStorage.setItem("Product_item_table1", JSON.stringify(storeData));

                if(typeof read_item === "function") read_item();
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
        sumcurd2();
    }



    function updatedata4(z) {
        let container = document.querySelector(".products-container");
        container.style.display = "block";

        let rows = document.querySelectorAll(".product-row");

        let row;

        if(rows.length === 0) {
            row = document.createElement("div");
            row.className = "product-row";
            container.appendChild(row);
        } 
        else {
            // إذا الصفوف موجودة، استخدم الصف المطلوب
            row = rows[z] || rows[0]; // الصف z إذا موجود، أو الصف الأول كخطة بديلة
        }

        // ضع القيم في الـ inputs
        row.innerHTML = `
            <input class="discount-invoice" value="${array4[z].discount_invoice}" type="number" placeholder="الخصم" oninput="sumcurd2()">
            <input class="count-invoice" value="${array4[z].count_invoice}" type="number" placeholder="الكمية" oninput="sumcurd2()">
            <input class="price-invoice" value="${array4[z].price_invoice}" type="number" placeholder="السعر" oninput="sumcurd2()">
            <input class="namee-invoice" value="${array4[z].namee_invoice}" type="text" placeholder="اسم / باركود">
            <input class="totalprice-curd2" type="hidden" value="${array4[z].totalprice_curd2}">
        `;

        row.style.display = "block";
        row.classList.add("activee");

        add2_invoice.innerHTML = "التحديث";
        add2_invoice.style.backgroundColor = "green";
        add2_invoice.style.color = "black";
        add2_invoice.style.border = "2px solid black";
        mood44 = "التحديث";
        element44 = z;

        sumcurd2();
    }