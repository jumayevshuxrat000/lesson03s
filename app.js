// let removeBtn = document.getElementById("remove");
// let added_btn = document.getElementById("added_list");
// let lists = document.querySelector(".lists");

// // const added_btn = document.getElementById("added_lists")

// const added_list = () => {
//     let new_text = prompt("Yangi reja kitiru");
//     let list = document.createElement("div");
//     list.classList.add("list");
//     list.innerHTML = `${new_text} <i class="fa-solid fa-pen"></i>`

//     list.append(list)
// }

// lists.addEventListener("click", (event)=>{
//     if(event.target.nodeName === "I"){
//         event.target.parentElement.remove();
//     };
// })


let intervalled = null;
let count = 0; 

document.getElementById("startButton").addEventListener("click", function() {
  if (intervalled === null) {
    intervalled = setInterval(() => {
      document.getElementById("counter").textContent = count;
      count++;
    }, 100);
  }
});

document.getElementById("stopButton").addEventListener("click", function() {
  clearInterval(intervalled);
  intervalled = null; 
  count = 0;
});


