    let icon = document.getElementById("icon");
    let nav = document.getElementById("nav");
    let table3 = document.getElementById("table3");
    let contener3_input = document.querySelector(".contener3-input") ;


    let date_order = document.getElementById("date_order");
    let name_clint = document.getElementById("name_clint");
    let number_phone = document.getElementById("number_phone");
    let id_clint = document.getElementById("id_clint");
    let type_order = document.getElementById("type_order");
    let count_order = document.getElementById("count_order");
    let email_clint = document.getElementById("email_clint");
    let save = document.getElementById("save");
    let search_product = document.getElementById("search_product");
    let tbody3 = document.getElementById("tbody3");
    let done5 = document.getElementById("done5");
    let alert5 = document.querySelector(".alert5");
    let mood3 = "حفظ"
    let element3 ;



    let array_item_table2 ;
    if(localStorage.Product_item_table2 != null)
        {
            array_item_table2=JSON.parse(localStorage.Product_item_table2)
        }
        else
            {
        array_item_table2 = [] ;

    }
    // save.onclick=function()
    // {
    //     if(name_clint.value !== "" && number_phone.value !== "")
    //     {

    //         let object_item_table2 =
    //         {
    //             date_order:date_order.value,
    //         name_clint:name_clint.value,
    //         number_phone:number_phone.value,
    //         id_clint:id_clint.value,
    //         email_clint:email_clint.value,
    //         type_order:type_order.value,
    //         count_order:count_order.value,
    //     }

    //     if(mood3 === "حفظ")
    //     {
    //         array_item_table2.unshift(object_item_table2);
    //         // localStorage.setItem("Product_item_table2",JSON.stringify(array_item_table2));
    //     }
    //     else
    //         {
    //             array_item_table2[element3]=object_item_table2;
    //             // localStorage.setItem('Product_item_table2',JSON.stringify(array_item_table2));
    //             save.innerHTML="حفظ";
    //             save.style.backgroundColor="black";
    //             save.style.color="white";
    //             save.style.border="2px solid white";
    //             mood3 = "حفظ";
    //         }
            
    //         clean_oeder();
    //         read_order();
    //     }
    //     else
    //     {
    //         alert5.style.display="flex"
    //     done5.onclick=function()
    //     {
    //         alert5.style.display="none"
    //     }
    //     }

    // }





save.onclick = function () {
  if (name_clint.value !== "" && number_phone.value !== "") {

    let object_item_table2 = {
      date_order: date_order.value,
      name_clint: name_clint.value,
      number_phone: number_phone.value,
      id_clint: id_clint.value,
      email_clint: email_clint.value,
      type_order: type_order.value,
      count_order: count_order.value,
    };

    // ➕ إضافة
    if (mood3 === "حفظ") {

      fetch('/.netlify/functions/clients', {
        method: "POST",
        body: JSON.stringify(object_item_table2)
      })
      .then(res => res.json())
      .then(data => {
        array_item_table2 = data;
        read_order();
        clean_oeder();
      });

    } 
    
    // ✏️ تعديل
    else {

      fetch('/.netlify/functions/clients', {
        method: "PUT",
        body: JSON.stringify({
          index: element3,
          newData: object_item_table2
        })
      })
      .then(res => res.json())
      .then(data => {
        array_item_table2 = data;
        read_order();
        clean_oeder();

        save.innerHTML = "حفظ";
        save.style.backgroundColor = "black";
        save.style.color = "white";
        save.style.border = "2px solid white";
        mood3 = "حفظ";
      });
    }

  } else {
    alert5.style.display = "flex";
    done5.onclick = function () {
      alert5.style.display = "none";
    };
  }
};









    function clean_oeder()
    {
        date_order.value='';
        name_clint.value='';
        number_phone.value='';
        id_clint.value='';
        email_clint.value='';
        type_order.value='';
        count_order.value='';
    }
    function read_order()
    {
        let table2 = '';
        for (let x = 0; x < array_item_table2.length; x++) {
            let sum = array_item_table2.length-x
            table2 += 
            `
                <tr>
                <td><button onclick="delete_order(${x})" id="delete"><i class="fa-solid fa-trash"></i></button></td>
                    <td><button  onclick=" update_order(${x})" id="update"><i class="fa-solid fa-pen"></i></button></td>
                    <td>${array_item_table2[x].type_order}</td>
                    <td>${array_item_table2[x].count_order}</td>
                    <td>${array_item_table2[x].email_clint}</td>
                    <td>${array_item_table2[x].id_clint}</td>
                    <td>${array_item_table2[x].number_phone}</td>
                    <td>${array_item_table2[x].name_clint}</td>
                    <td>${array_item_table2[x].date_order}</td>
                    <td>${sum}</td>
                </tr>
            `
        }
        tbody3.innerHTML=table2
    }
    read_order();
    function delete_order(x)
    {
        array_item_table2.splice(x , 1);
        localStorage.setItem("Product_item_table2", JSON.stringify(array_item_table2));
        read_order();
    }
    function update_order(x)
    {
        date_order.value=array_item_table2[x].date_order;
        name_clint.value=array_item_table2[x].name_clint;
        number_phone.value=array_item_table2[x].number_phone;
        id_clint.value=array_item_table2[x].id_clint;
        email_clint.value=array_item_table2[x].email_clint;
        type_order.value=array_item_table2[x].type_order;
        count_order.value=array_item_table2[x].count_order;
        mood3 = "التحديث";
        save.innerHTML="تحديث";
        save.style.backgroundColor="green";
        save.style.color="black";
        save.style.border="2px solid black";
        element3 = x ;
    }
    function search() {
        let table2 = '';
        let value2 = search_product.value.toLowerCase(); 
        
        for (let x = 0; x < array_item_table2.length; x++) { 
            let item2 = array_item_table2[x];
            
            let name2 = item2.name_clint.toLowerCase();
            let id = item2.id_clint.toLowerCase();
            let phone = item2.number_phone.toString().toLowerCase(); 

            if (name2.includes(value2) || id.includes(value2) || phone.includes(value2) ) {
                let sum = array_item_table2.length - x;
            table2 += 
            `
                <tr>
                    <td> <button onclick="delete_order(${x})" id="delete">حذف</button></td>
                    <td> <button onclick=" update_order(${x})" id="update">تعديل</button></td>
                    <td>${item2.count_order}</td>
                    <td>${item2.type_order}</td>
                    <td>${item2.email_clint}</td>
                    <td>${item2.id_clint}</td>
                    <td>${item2.number_phone}</td>
                    <td>${item2.name_clint}</td>
                    <td>${item2.date_order}</td>
                    <td>${sum}</td>
                </tr>
            `;
            }
        }

        tbody3.innerHTML = table2; 
    }
