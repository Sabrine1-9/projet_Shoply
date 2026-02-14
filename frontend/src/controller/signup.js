
//=====recuperer 
const inputemail=document.getElementById("email");
const inputpassword=document.getElementById("password");
const tooglepassw=document.getElementById("togglePassword");
const inputphone=document.querySelector("#phone");
const signupBtn=document.getElementById("signup-btn");
const inputname = document.getElementById("name"); 
//mssgs derreurs
const mssgemail=document.getElementById("email-message");
const mssgpassword=document.getElementById("password-message");
const mssgphone=document.getElementById("phone-message");
const mssgsignup=document.getElementById("signup-message");


// ===== Afficher / cacher mot de passe =====
tooglepassw.addEventListener("click", () => {
    inputpassword.type = inputpassword.type === "password" ? "text" : "password";
});


//==========================signup 
signupBtn.addEventListener("click",async()=>{


   //vider mssgs
    mssgemail.textContent="";
    mssgpassword.textContent="";
    mssgphone.textContent="";
    mssgsignup.textContent="";

    const email=inputemail.value.trim();
    const password=inputpassword.value.trim();
    const phone=inputphone.value.trim();
    const name=inputname?.value.trim() || "utilisateur";
    
    if(!email){
       mssgemail.textContent="Email requis";
       return;
    }
    //verifier format gmail 
    const gmailRegex= /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

     if(!gmailRegex.test(email)){
       mssgemail.textContent="Email doit être un Gmail valide (ex: nom@gmail.com";
       return;
     }
    if(!/^[0-9+\s]{8,15}$/.test(phone)){
         mssgphone.textContent="Numéro de téléphone invalide";
        return;
    }
    if(password.length<6){
        mssgpassword.textContent="Mot de passe min 6 caractères";
        return;
    }
    //mssg de progression
   mssgsignup.style.color="black"; 
   mssgsignup.textContent = "Création du compte...";

 try{
    //appel backend nestjs
   const response=await fetch("http://localhost:3000/auth/register",{
     method:"POST",
     headers:{"Content-Type":"application/json"},
     body:JSON.stringify({name,email,password,phone})

   });
    const daba=await response.json();
    if(response.ok){
        //compte creer 
    mssgsignup.style.color="green";
    mssgsignup.textContent="Compte créé avec succès ✔";
    //redirection 
     setTimeout(()=>{
        window.location.href="../view/login.html";
    },1000);
    }else{
        mssgsignup.style.color="red";
        mssgsignup.textContent=DataTransfer.message ||"Erreur lors de la création du compte";
    }
 }catch(error){
   // Erreur réseau ou serveur
        mssgsignup.style.color = "red";
        mssgsignup.textContent = "Erreur serveur. Réessayez plus tard.";
        console.error(err);
 }
});


