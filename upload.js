document.getElementById("uploadForm")?.addEventListener("submit",e=>{
e.preventDefault();const r=new FileReader();
const f=document.getElementById("image").files[0];
const u=getCurrentUser();
r.onload=()=>{const i=getImages();
i.push({username:u.username,image:r.result});
saveImages(i);loadMyImages();}
r.readAsDataURL(f);});
function loadMyImages(){const u=getCurrentUser();
const i=getImages().filter(x=>x.username===u.username);
const c=document.getElementById("myImages");c.innerHTML="";
i.forEach(x=>{const im=document.createElement("img");im.src=x.image;c.appendChild(im);});}
if(document.getElementById("myImages"))loadMyImages();