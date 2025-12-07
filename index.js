// import express from "express";
// import multer from "multer";

// const app = express();

const accountForm = document.getElementById("accform");


accountForm.addEventListener('submit', function(e) {
    const accountData = new FormData(e.target);
    
    alert(accountData.get("username") + "\n" + accountData.get("email"));
    e.preventDefault();
});