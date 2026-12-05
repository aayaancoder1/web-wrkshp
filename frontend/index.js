// alert("Hello!");
const users=[
    {
        "user" : "Aayaan",
        "img" : "john.png",
        "gender" : "Male" 
    },
    {
        "user" : "Afiya",
        "img" : "jane.png",
        "gender" : "Female" 
    }

]
var curId=1;
function toggleUser(){
    curId=(curId+1)%users.length;
    const userName=document.getElementById("user_name");
    userName.innerHTML=users[curId].user;
    const userImg=document.getElementById("user_img");
    userImg.src=users[curId].img;
    const userGender=document.getElementById("user_gender");
    userGender.innerHTML=users[curId].gender;
    const userGenderImg=document.getElementById("user_gender_img");
    userGender.innerText=users[curId].gender;
}

function randomUser(){
    fetch("https://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        const userGender=document.getElementById("user_gender");
        userGender.innerText=data.results[0].gender;
        const userName=document.getElementById("user_name");
        userName.innerText=data.results[0].name.first + " " + data.results[0].name.last;
        const userImg=document.getElementById("user_img");
        userImg.src=data.results[0].picture.large;
})}