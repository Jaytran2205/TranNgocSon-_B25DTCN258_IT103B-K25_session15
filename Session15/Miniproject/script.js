console.log("Hello Wolrd");

   let todos = [
{ id: 0, name: "Chơi Game", isDone: true },
{ id: 1, name: "Nghe nhac", isDone: false },
{ id: 2, name: "Xem phim", isDone: true },

];

//CRUD


//Read : Đổ hết dữ liệu ra trang web html
const renderData = () => {
    
    //Lấy element ul thẻ cha lấy dữ liệu
    let listElement = document.getElementsByClassName("listMenu")[0];
 //clear dữ liệu cũ  
 
 listElement.innerHTML=``;
    

todos.forEach((todo)=>{
//Tạo ra một thẻ
let itemElement= document.createElement("li");


//Thêm nội dung
// Thêm nội dung
itemElement.innerHTML = `<div style = "padding : 20px">
                        ${todo.name}
                        <button onclick="handleUpdatetodo (${todo.id})">Chỉnh sửa</button>
                        <button>delete</button>
                        <div>`;

//appendchild là bước cuối cùng
listElement.appendChild(itemElement);
});

};
renderData();


//create 

const handleAddtodo = ()=>{ 
    let inputElement= document.getElementById("input_todo");
    let newName = inputElement.value;
   
    
    let newToDo= {
        id : Date.now(),
        name : newName,
        isDone: false,
    };

    todos.push(newToDo);
    renderData();
    inputElement.value = "";
};

let buttonAddElement = document.getElementsByTagName("button")[0];
buttonAddElement.addEventListener("click" , handleAddtodo);



let inputElement = document.getElementById("input_todo");
inputElement.addEventListener("keydown", (e) =>{

if (e.key == "Enter") {
 handleAddtodo();

};
}); 

//update

const handleUpdatetodo = (idTodo) =>{
let todo = todos.find((todo) => {
return todo.id === idTodo;



});
inputElement.value = todo.name;
buttonAddElement.innerText = "Cập nhật công việc";
inputElement.focus();
};
