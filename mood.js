const buttons = document.querySelectorAll("button");
const text = document.querySelector(".textbox p");


buttons.forEach((item) => {

  item.addEventListener("click",(e)=>{
    buttons.forEach((item) => {
      item.classList.remove("selected");
    });
    e.currentTarget.classList.add("selected");
    const mood= e.currentTarget.textContent ;
    text.textContent = `You Selected: ${mood}`;
  });

});