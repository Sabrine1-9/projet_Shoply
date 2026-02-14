


//recuperer les buttons, inputs...
const emailinput=document.getElementById("E-mail");
const motdepasseinput=document.getElementById("Motdepasse");
const btncnx=document.getElementById("connexion");
const btncreercmp=document.getElementById("crrercompte");
const mssg=document.getElementById("login-message");
const eye=document.getElementById("togglePassword");



eye.addEventListener("click", () => {
  motdepasseinput.type = motdepasseinput.type === "password" ? "text" : "password";
});

/////////// connexion
btncnx.addEventListener("click",async()=>{
    const email=emailinput.value.trim();
   const motdepasse=motdepasseinput.value.trim();
   mssg.textContent="";
   mssg.style.color="red";

   if(!email){
     mssg.textContent = "Veuillez entrer votre E-mail !";
    return;
   }

   if(!motdepasse){
    mssg.textContent = "Veuillez entrer votre mot de passe !";
    return;
   }

   //connexion backend
   try{
    const response =await fetch("http://localhost:3000/auth/login",{
        method:"POST",
        headers:{"Content-Type": "application/json"},
        body:JSON.stringify({ email,password:motdepasse}),
    });
    const data=await response.json();
   //connexion reussie
    if(response.ok){
     localStorage.setItem("token",data.access_token);
     localStorage.setItem("currentuser",JSON.stringify(data.user));//stocke le JWT
     mssg.style.color="green";
     mssg.textContent="Connexion réussie ! ";

     //redirection selon le role
     setTimeout(()=> {
      if (data.user.role === "ADMIN"){
        window.location.href="../view/admindashboard.html";
      }else{
       window.location.href="../view/index.html";
      }  
     },1000);
    }else{
         // erreur (email ou mot de passe incorrect)
      mssg.textContent = data.message || "E-mail ou mot de passe incorrect !";
    }
    }catch(err){
        mssg.textContent = "Erreur serveur. Réessayez plus tard.";
        console.error(err);
    }
   
});

 

 
/////////creation dun compte 
btncreercmp.addEventListener("click",hundle3);
 function hundle3(){
    window.location.href="../view/signup.html";
 }
