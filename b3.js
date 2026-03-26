let students = [  
{ id: 1734567890, name: "Nguyễn Văn A", age: 20, class: "CNTT-12" },  
{ id: 1734567891, name: "Trần Thị B", age: 21, class: "KTPM-11" },  
{ id: 1734567892, name: "Lê Văn C", age: 19, class: "CNTT-12" },  
{ id: 1734567893, name: "Phạm Thị D", age: 22, class: "MKT-10" },  
{ id: 1734567894, name: "Hoàng Văn E", age: 20, class: "CNTT-11" }];
// lưu mảng lên local
const saveData=()=>{
    localStorage.setItem("listStudent",JSON.stringify(students));
};
// lấy dữ liệu về
const getData=()=>{
    let data=localStorage.getItem("listStudent");
    if(data){
        students=JSON.parse(data);
    }

};
saveData();
const handleRenderData=()=>{
    let listTableElement=document.getElementById("list_student");
   students.forEach((student,index)=>{
    let rowStudent=document.createElement("tr");
    rowStudent.innerHTML=`
  <td>${index+1}</td>
  <td>${student.name}</td>
  <td>${student.age}</td>
  <td>${student.class}</td>
    `;
    listTableElement.appendChild(rowStudent);
   });
};
handleRenderData();
let studentName=document.getElementById("studentName");
let studentAge=document.getElementById("studentAge");
let studentClass=document.getElementById("studentClass");

const handleAddStudent=()=>{

let newStudent={
    id:Date.now(),
    name:studentName.value,
    age:studentAge.value,
    class:studentClass.value,
};
students.push(newStudent);
handleRenderData();
getData();
studentAge.value="";
studentClass.value="";
studentName.value="";

}
// gọi sự kiện
let buttonAddStudent=document.getElementById("btn_add");
buttonAddStudent.addEventListener("click",handleAddStudent);
