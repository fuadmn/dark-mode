
const toggleButton = document.querySelector("#dark-mode");

toggleButton.addEventListener("click",switchDark);

function switchDark(){
    document.body.classList.toggle("dark-mode");
    toggleButton.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        toggleButton.innerHTML = `<i class="fa-regular fa-sun"></i>`;
        localStorage.setItem("mode", "dark");
    }else{
        toggleButton.innerHTML = `<i class="fa-solid fa-moon"></i>`;
        localStorage.setItem("mode", "light"); //setItem localStorage waxa lagu kedinaayo 
    }
}




window.addEventListener("DOMContentLoaded",function(){
    const saveMode = this.localStorage.getItem("mode"); // getItem localStorage waxa laga soo aqrinaayo
   if(saveMode === "dark"){
      this.document.body.classList.add("dark-mode");
      toggleButton.classList.add("dark-mode");
      toggleButton.innerHTML = `<i class="fa-regular fa-sun"></i>`;
   }else{
     toggleButton.innerHTML = `<i class="fa-solid fa-moon"></i>`;
   }
})