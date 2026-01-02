function getUsers(){return JSON.parse(localStorage.getItem("users"))||[]}
function saveUsers(u){localStorage.setItem("users",JSON.stringify(u))}
function getImages(){return JSON.parse(localStorage.getItem("images"))||[]}
function saveImages(i){localStorage.setItem("images",JSON.stringify(i))}
function getCurrentUser(){return JSON.parse(localStorage.getItem("currentUser"))}
function setCurrentUser(u){localStorage.setItem("currentUser",JSON.stringify(u))}
function logout(){localStorage.removeItem("currentUser");window.location.href="login.html"}