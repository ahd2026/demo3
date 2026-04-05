let btn_real = document.getElementById("real");
let pass_all =document.getElementById("pass_all");
let pass2_all =document.getElementById("pass2_all");
let alert_box =document.getElementById("alert_box");
let alert_box2 =document.getElementById("alert_box2");
let demo = document.getElementById("demo")

//  bt-real-demo
btn_real.onclick=function()
{
    pass_all.style.display="flex"
    document.getElementById("password").style.display = "flex"; // 👈 هون فقط
    pass_name.value='';
}

function page1_btn()
{
    if(pass_name.value === "F2026F")
    {
        alert_box.classList.add("show");  // هذا يجعل الـ alert يظهر تدريجيًا
        pass_all.style.display="none"
    }
    else
        {
        alert_box2.classList.add("show"); // يظهر تدريجيًا
            pass_all.style.display="none"
            pass_all.style.position="absolute"
            pass_all.style.top="40%"
            pass_all.style.left="50%"
        }
    }
    
function aa()
{
    window.location.href='index2.html';
}
function aaa()
{
    alert_box2.classList.remove("show"); // يخفي التنبيه تدريجيًا
    pass_all.style.display="block"
    pass_name.value='';     
    pass_all.style.position="absolute"
    pass_all.style.top="30%"
    pass_all.style.left="50%"
}

demo.onclick=function()
{
 pass2_all.style.display="flex"
    document.getElementById("password2").style.display = "flex"; // 👈 هون فقط
    pass2_name.value='';
    
}

function page1_btn2()
{
    if(pass2_name.value === "demo2026")
    {
            window.location.href='index7.html';
    }

    }



