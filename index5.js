let nav = document.getElementById("nav");
let icon = document.getElementById("icon");
let search_emp = document.getElementById("search-emp");
let span1 = document.getElementById("span1");
let span2 = document.getElementById("span2");
let totalsalaryall = document.getElementById("totalsalaryall");

let dis_count = document.getElementById("dis-count");
let sib_count = document.getElementById("sib-count");
let jop_emp = document.getElementById("jop-emp");
let number_emp = document.getElementById("number-emp");
let id_emp = document.getElementById("id-emp");
let name_emp = document.getElementById("name-emp");
let date_emp = document.getElementById("date-emp");
let vaction_emp = document.getElementById("vaction-emp");
let workhour_emp = document.getElementById("workhour-emp");
let salary_emp = document.getElementById("salary-emp");
let extrahour_emp = document.getElementById("extrahour-emp");
let price_extrahour_emp = document.getElementById("price-extrahour-emp");
let country_emp = document.getElementById("country-emp");
let add_emp = document.getElementById("add-emp");
let tbody5 = document.getElementById("tbody5");
let done5 = document.getElementById("done5");
let alert5 = document.querySelector(".alert5");
let mood5 ="اضافة موظف";
let element5 ;


let array_emp ;
if(localStorage.product_emp != null)
{
    array_emp=JSON.parse(localStorage.product_emp)
}
else
{
    array_emp =[];
}
add_emp.onclick=function()
{
    if(name_emp.value !== "" && id_emp.value !== "")
    {

        let object_emp = 
        {
            jop_emp:jop_emp.value,
            name_emp:name_emp.value,
            id_emp:id_emp.value,
            number_emp:number_emp.value,
            date_emp:date_emp.value,
            vaction_emp:vaction_emp.value,
            workhour_emp:workhour_emp.value,
        salary_emp:salary_emp.value,
        extrahour_emp:extrahour_emp.value,
        country_emp:country_emp.value,
        price_extrahour_emp:price_extrahour_emp.value,
        totalsalaryall:totalsalaryall.value,
        dis_count:dis_count.value,
        sib_count:sib_count.value,
    }
    
    if(mood5 === "اضافة موظف")
    {
        array_emp.unshift(object_emp);
        localStorage.setItem("product_emp",JSON.stringify(array_emp));
    }
    else
        {
            array_emp[element5]=object_emp;
            localStorage.setItem("product_emp",JSON.stringify(array_emp));
            mood5 = "اضافة موظف";
            add_emp.innerHTML="اضافة موظف";
            add_emp.style.background="#0A0A1A"
            add_emp.style.color="white"
            
        }
        clean_emp();
        read_emp();
        sum_span2();
        sum_span1();
    alltotalsalary();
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

function clean_emp()
{
    jop_emp.value='';
    name_emp.value='';
    id_emp.value='';
    number_emp.value='';
    date_emp.value='';
    vaction_emp.value='';
    workhour_emp.value='';
    salary_emp.value='';
    extrahour_emp.value='';
    country_emp.value='';
    price_extrahour_emp.value='';
    totalsalaryall.value='';
    dis_count.value='';
    sib_count.value='';
}
function read_emp()
{
    let table5 = '';
    for (let g = 0; g < array_emp.length; g++) {

        let sum5 = array_emp.length-g
        table5 +=
        `
                    <tr>
                    <td><button onclick=" update_emp(${g})" id="update"><i class="fa-solid fa-pen"></i></button></td>
                    <td><button onclick="delete_emp(${g})" id="delete"><i class="fa-solid fa-trash"></i></button></td>
                    <td>${array_emp[g].totalsalaryall}</td>
                    <td>${array_emp[g].dis_count}</td>
                    <td>${array_emp[g].sib_count}</td>
                    <td>${array_emp[g].extrahour_emp}</td>
                    <td>${array_emp[g].price_extrahour_emp}</td>
                    <td>${array_emp[g].country_emp}</td>
                    <td>${array_emp[g].date_emp}</td>
                    <td>${array_emp[g].vaction_emp}</td>
                    <td>${array_emp[g].workhour_emp}</td>
                    <td>${array_emp[g].salary_emp}</td>
                    <td>${array_emp[g].jop_emp}</td>
                    <td>${array_emp[g].number_emp}</td>
                    <td>${array_emp[g].id_emp}</td>
                    <td>${array_emp[g].name_emp}</td>
                    <td style ="background : black">${sum5}</td>
                    </tr>
        `
    }
    tbody5.innerHTML=table5
}
read_emp();


function delete_emp(g)
{
    array_emp.splice( g , 1 );
            localStorage.setItem("product_emp",JSON.stringify(array_emp));
    read_emp();
    sum_span2();
    sum_span1();
    alltotalsalary();
}

function update_emp(g)
{
    name_emp.value=array_emp[g].name_emp;
    id_emp.value=array_emp[g].id_emp;
    number_emp.value=array_emp[g].number_emp;
    jop_emp.value=array_emp[g].jop_emp;
    salary_emp.value=array_emp[g].salary_emp;
    workhour_emp.value=array_emp[g].workhour_emp;
    vaction_emp.value=array_emp[g].vaction_emp;
    date_emp.value=array_emp[g].date_emp;
    country_emp.value=array_emp[g].country_emp;
    extrahour_emp.value=array_emp[g].extrahour_emp;
    price_extrahour_emp.value=array_emp[g].price_extrahour_emp;
    totalsalaryall.value=array_emp[g].totalsalaryall;
    dis_count.value=array_emp[g].dis_count;
    sib_count.value=array_emp[g].sib_count;

    mood5 = "التعديل"
    add_emp.innerHTML="التعديل"
    add_emp.style.background="green"
    add_emp.style.color="black"

    element5 =g ;
    sum_span2();
    sum_span1();
    alltotalsalary();

}


search_emp.onkeyup=function()
{
    let table5 = '';
    let search5 = search_emp.value.toLowerCase();

    for (let g = 0; g < array_emp.length; g++) {

        let name =array_emp[g].name_emp.toLowerCase();
        let id = array_emp[g].id_emp.toString().toLowerCase();
        let date =array_emp[g].date_emp.toLowerCase();
        let jop =array_emp[g].jop_emp.toLowerCase();
        
        if(name.includes(search5) || id.includes(search5) || date.includes(search5) || jop.includes(search5))
            { 
        let sum5 = array_emp.length-g
        table5 +=
        `
                    <tr>
                    <td><button onclick=" update_emp(${g})" id="update"><i class="fa-solid fa-pen"></i></button></td>
                    <td><button onclick="delete_emp(${g})" id="delete"><i class="fa-solid fa-trash"></i></button></td>
                    <td>${array_emp[g].extrahour_emp}</td>
                    <td>${array_emp[g].country_emp}</td>
                    <td>${array_emp[g].date_emp}</td>
                    <td>${array_emp[g].vaction_emp}</td>
                    <td>${array_emp[g].workhour_emp}</td>
                    <td>${array_emp[g].salary_emp}</td>
                    <td>${array_emp[g].jop_emp}</td>
                    <td>${array_emp[g].number_emp}</td>
                    <td>${array_emp[g].id_emp}</td>
                    <td>${array_emp[g].name_emp}</td>
                    <td style ="background : black">${sum5}</td>
                    </tr>
        `
    }
}
tbody5.innerHTML=table5
}

function sum_span2()
{
    span2.innerHTML=array_emp.length;
    if(array_emp.length === 0)
        {
            span2.style.background="#810e0e"
    }
    else
        {
        span2.style.background="green"

    }
}

function sum_span1() {
    let totalsalary = 0;

    for (let g = 0; g < array_emp.length; g++) {
        totalsalary += Number(array_emp[g].totalsalaryall) || 0;
    }

    // بعد ما نحسب المجموع، نعرضه مرة واحدة
    span1.innerHTML = totalsalary;  

    // تغيير اللون حسب القيمة
    if (totalsalary === 0) {
        span1.style.background = "#810e0e";
        span1.style.color = "white";
    } else {
        span1.style.background = "green";
        span1.style.color = "white";
    }
}

function alltotalsalary()
{
    let salary= Number(salary_emp.value) || 0;
    let extra= Number(extrahour_emp.value) || 0;
    let priceextra= Number(price_extrahour_emp.value) || 0;
    let sib = Number(sib_count.value) || 0 ;
    let dis = Number(dis_count.value) || 0 ;
    let sum2_salary = (salary + sib) - dis;
    let sum_salary = sum2_salary + (extra * priceextra);
    totalsalaryall.value = sum_salary;
}

window.onload = function() {
    sum_span1();
    sum_span2();
    read_emp();
}

