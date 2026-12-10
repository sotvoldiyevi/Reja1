// const { response } = require("../app");

console.log("FrontEnd JS ishga tushdi");
function itemTemplate(item) {
  return `<li
    class="list-group-item list-group-item-info d-flex align-items-center justify-content-between">
    <span class="item-text">${item.reja}</span>
    <div>
      <button
         data-id="${item._id}"
         class="edit-me btn btn-secondary btn-sm mr-1">
         Ozgartirish
      </button>
      <button
      data-id="${item._id}"
         class="delete-me btn btn-danger btn-sm">
          Ochirish
      </button>
    </div>
  </li>`;
}

let createField = document.getElementById("create-field");

document
.getElementById("create-form")
.addEventListener("submit", function (i) {
  i.preventDefault();

axios
  .post("/create-item", {reja: createField.value })
  .then((response) => {
    document
     .getElementById("item-list")
     .insertAdjacentHTML("beforeend", itemTemplate(response.data))
    createField.value = "";
    createField.focus();
  })
  .catch((err) => {
    console.log("Iltimos qayta harakat qiling!");
  });
})

document.addEventListener("click", function (i) {
  // Delete operatsiyalari
console.log(i.target);
if(i.target.classList.contains("delete-me")) {
  if(confirm("Aniq ochirmoqchimisz?")) {
    axios.post("/delete-item", { id: i.target.getAttribute("data-id") })
    .then((response) => {
      console.log(response.data);
      i.target.parentElement.parentElement.remove();
    })
    .catch((err) => {
       console.log("Iltimos qayta harakat qiling!");
    });
  }
}

  // if(i.target.classList.contains("delete-me")) {
  //   if(confirm("Aniq ochirmoqchimisz?")) {
  //     alert("Yes deb javob berildi");
  //   } else {
  //     alert("No deb javob berildi");
  //   }
  // }
  // if(i.target.classList.contains("delete-me")) {
  //   alert("Siz delete tugmasini bosdingiz");
  // }


  // Edite operatsiyalari
  if(i.target.classList.contains("edit-me")) {
    alert("siz edit tugmasini bosdingiz");
  }
});
