function loadGallery(id,user=null){
const c=document.getElementById(id);c.innerHTML="";
let i=getImages();
if(user)i=i.filter(x=>x.username===user);else i=i.sort(()=>0.5-Math.random());
i.forEach(x=>{const im=document.createElement("img");im.src=x.image;c.appendChild(im);});}