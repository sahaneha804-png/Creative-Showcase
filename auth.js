function signup(e){e.preventDefault();
const u=document.getElementById("username").value;
const e1=document.getElementById("email").value;
const p=document.getElementById("password").value;
let users=getUsers();
if(users.find(x=>x.email===e1)){alert("User exists");return;}
users.push({username:u,email:e1,password:p});saveUsers(users);
alert("Signup successful");window.location.href="login.html";}
function login(e){e.preventDefault();
const e1=document.getElementById("email").value;
const p=document.getElementById("password").value;
const u=getUsers().find(x=>x.email===e1&&x.password===p);
if(!u){alert("Invalid");return;}
setCurrentUser(u);window.location.href="dashboard.html";}