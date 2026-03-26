let students = [  
{ id: 1734567890, name: "Nguyễn Văn A",   age: 20, class: "CNTT-12" },  
{ id: 1734567891, name: "Trần Thị B",     age: 21, class: "KTPM-11" },  
{ id: 1734567892, name: "Lê Văn C",       age: 19, class: "CNTT-12" },  
{ id: 1734567893, name: "Phạm Thị D",     age: 22, class: "MKT-10"  },  
{ id: 1734567894, name: "Hoàng Văn E",    age: 20, class: "CNTT-11" }];
const saveData=()=>{
    localStorage.setData("list_student",JSON.stringify(students));
}
const getData=()=>{
   let data= localStorage.getItem("list_student");
   if(data){
    students=JSON.parse(data)
   }
};
const handleRenderData=()=>{
    let studentList=document.getElementById("list");
    students.forEach((student,index)=>{
        let rowStudent=document.createElement("li");
        rowStudent.innerHTML=`
        ${index+1}.${student.name}(${student.age}-${student.class})
        `;
        studentList.appendChild(rowStudent);
    });
};
handleRenderData();