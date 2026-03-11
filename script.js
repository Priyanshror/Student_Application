let students=[];

/* SHOW REGISTER */

function showRegister(){

document.getElementById("formTitle").innerText="Register";

document.getElementById("name").classList.remove("hidden");

document.getElementById("loginBtn").innerText="Register";

document.getElementById("loginBtn").setAttribute("onclick","register()");

document.getElementById("toggleText").innerHTML=
'Already have an account? <a href="#" onclick="showLogin()">Login</a>';

}

/* SHOW LOGIN */

function showLogin(){

document.getElementById("formTitle").innerText="Login";

document.getElementById("name").classList.add("hidden");

document.getElementById("loginBtn").innerText="Login";

document.getElementById("loginBtn").setAttribute("onclick","login()");

document.getElementById("toggleText").innerHTML=
'Don\'t have an account? <a href="#" onclick="showRegister()">Register</a>';

}

/* REGISTER */

function register(){

let name=document.getElementById("name").value;
let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

let user={name,email,password};

localStorage.setItem("user",JSON.stringify(user));

alert("Registration Successful");

showLogin();

}

/* LOGIN */

function login(){

let email=document.getElementById("email").value;
let password=document.getElementById("password").value;

let savedUser=JSON.parse(localStorage.getItem("user"));

if(savedUser && email===savedUser.email && password===savedUser.password){

document.getElementById("authSection").classList.add("hidden");

document.getElementById("dashboard").classList.remove("hidden");

}else{

alert("Invalid Login");

}

}

/* LOGOUT */

function logout(){

location.reload();

}

/* GRADE */

function calculateGrade(total){

if(total>=270) return "A";
else if(total>=240) return "B";
else if(total>=200) return "C";
else if(total>=150) return "D";
else return "F";

}

/* ADD STUDENT */

function addStudent(){

let name=document.getElementById("studentName").value;
let math=Number(document.getElementById("math").value);
let science=Number(document.getElementById("science").value);
let english=Number(document.getElementById("english").value);
let attendance=document.getElementById("attendance").value;

let total=math+science+english;

let grade=calculateGrade(total);

let student={name,math,science,english,total,grade,attendance};

students.push(student);

displayStudents();

}

/* DISPLAY */

function displayStudents(){

let table=document.getElementById("studentTable");

table.innerHTML="";

students.forEach((s,index)=>{

table.innerHTML+=`
<tr>
<td>${s.name}</td>
<td>${s.math}</td>
<td>${s.science}</td>
<td>${s.english}</td>
<td>${s.total}</td>
<td>${s.grade}</td>
<td>${s.attendance}%</td>
<td><button class="delete-btn" onclick="deleteStudent(${index})">Delete</button></td>
</tr>
`;

});

}

/* DELETE */

function deleteStudent(index){

students.splice(index,1);

displayStudents();

}

/* SEARCH */

function searchStudent(){

let input=document.getElementById("search").value.toLowerCase();

let rows=document.querySelectorAll("#studentTable tr");

rows.forEach(row=>{

let name=row.children[0].textContent.toLowerCase();

if(name.includes(input)){
row.style.display="";
}else{
row.style.display="none";
}

});

}