function Student(name,roll,id,className,age){
  this.name=name;
  this.roll=roll;
  this.id=id;
  this.className=className;
  this.age=age;
}
const StudentList=[];
function addStudent(){
  const name=document.getElementById('name').value;
  const roll=document.getElementById('roll').value;
  const id=document.getElementById('ID').value;
  const className=document.getElementById('class').value;
  const age=document.getElementById('age').value;
  if(!name||!roll||!id||!className||!age){
    alert("Please fill in all fields")
    return;
  }
  const student=new Student(name,roll,id,className,age)
  StudentList.push(student);
   displayStudents();
  clearForm();
}
function displayStudents(){
const list=document.getElementById('student-list');
list.innerHTML="";
if(StudentList.length===0){
list.innerHTML="No Student Found";
}
StudentList.forEach((s,index)=>{
const card=document.createElement('div') ;
 card.classList.add('card');
 card.innerHTML = `
<h3>নাম:<span class="student-name">${s.name}</span></h3> 
<h3>রোল :<span>${s.roll}</span></h3>
<h3>আইডি: <span>${s.id}</span></h3>
<h3>শ্রেণি: <span>${s.className}</span></h3>   
<h3>বয়স: <span>${s.age}</span></h3>
`;
list.appendChild(card);
//  const card = document.createElement('div');
//     card.innerHTML = `
//       ${index + 1}. Name: ${s.name}, Roll: ${s.roll}, ID: ${s.id}, Class: ${s.className}, Age: ${s.age}
//     `;
//     list.appendChild(card);
})
}
function clearForm() {
  document.getElementById('name').value = "";
  document.getElementById('roll').value = "";
  document.getElementById('ID').value = "";
  document.getElementById('class').value = "";
  document.getElementById('age').value = "";
}
