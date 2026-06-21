
function openTeacher(name, subject, phone){

  document.getElementById("popup").style.display="flex";

  document.getElementById("details").innerHTML=`
    <p><b>Name:</b> ${name}</p>
    <p><b>Subject:</b> ${subject}</p>
    <p><b>Phone:</b> ${phone}</p>
  
  `;

  // 🎉 small fun confetti

}

function closePopup(){
  document.getElementById("popup").style.display="none";
}
