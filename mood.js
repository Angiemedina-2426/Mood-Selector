const buttons = document.querySelectorAll("button");
const text = document.querySelector(".textbox");

buttons.forEach((item) => {

  item.addEventListener("click",(e)=>{
    buttons.forEach((item) => {
      item.classList.remove("selected");
    });
    e.currentTarget.classList.add("selected");
  
    text.textContent = `You Selected: ${e.currentTarget.textContent}`;
  });

});