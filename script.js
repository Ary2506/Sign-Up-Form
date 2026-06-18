const form = document.getElementById("signupForm");

form.addEventListener("submit",function(e){

e.preventDefault();

const name=document.getElementById("fullname").value.trim();
const email=document.getElementById("email").value.trim();
const password=document.getElementById("password").value;
const confirm=document.getElementById("confirmPassword").value;
const dob=document.getElementById("dob").value;
const terms=document.getElementById("terms").checked;
const profession=document.querySelector('input[name="profession"]:checked');

document.querySelectorAll("small").forEach(x=>x.innerHTML="");

let valid=true;

if(name===""){

document.getElementById("nameError").innerHTML="Enter Full Name";
valid=false;

}

const emailPattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if(!emailPattern.test(email)){

document.getElementById("emailError").innerHTML="Enter Valid Email";
valid=false;

}

const passwordPattern=/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

if(!passwordPattern.test(password)){

document.getElementById("passwordError").innerHTML="Password must contain 8 characters, uppercase, lowercase and number";
valid=false;

}

if(confirm!==password){

document.getElementById("confirmError").innerHTML="Passwords do not match";
valid=false;

}

if(dob===""){

document.getElementById("dobError").innerHTML="Select DOB";
valid=false;

}

if(!profession){

document.getElementById("radioError").innerHTML="Select Student or Employee";
valid=false;

}

if(!terms){

document.getElementById("termsError").innerHTML="Accept Terms & Conditions";
valid=false;

}

const message=document.getElementById("message");

if(valid){

message.innerHTML="Signup Successful!";
message.className="success";
form.reset();

}else{

message.innerHTML="Please fill all required fields.";
message.className="error";

}

});