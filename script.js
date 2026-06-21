
// OPEN POPUPS
function openResult(){
  document.getElementById("popup").style.display="flex";
}

function closePopup(){
  document.getElementById("popup").style.display="none";
}




// PAGE NAVIGATION
function openPage(page){
  window.location.href = page;
}

function floatingBubbles(){
  for(let i=0;i<10;i++){
    let b = document.createElement("div");
    b.style.position="fixed";
    b.style.width="10px";
    b.style.height="10px";
    b.style.background="rgba(255,255,255,0.4)";
    b.style.borderRadius="50%";
    b.style.left=Math.random()*100+"vw";
    b.style.top="100vh";
    b.style.animation="floatUp 6s linear infinite";
    document.body.appendChild(b);
  }
}

floatingBubbles();
function go(page){
  window.location.href = page;
}