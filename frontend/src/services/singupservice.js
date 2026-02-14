//on utilise le tableau users de data.js si localstorage est vide
function initusers(){
    return new Promise((resolve)=>{
     setTimeout(()=>{
        if(!localStorage.getItem("users")){
            if(typeof users !== "undefined"){
                localStorage.setItem("users",JSON.stringify(users));
            }else{
                localStorage.setItem("users",JSON.stringify([]));
            }
        }
        resolve();
     },300);
    });
}
function checkuser(email,phone){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const storedusers=JSON.parse(localStorage.getItem("users")) || users;
            const emailexist=storedusers.some(u => u.email === email);
            const phoneexist=storedusers.some(u => u.phone === phone);
             if(emailexist && phoneexist){
                reject("Un compte existe déjà avec cet email et ce numéro de téléphone");
             }else if (emailexist){
                reject("Un compte existe déjà avec cet email");
             }else if(phoneexist){
                reject("Un compte existe déjà avec ce numéro de téléphone");
             }else{
                resolve();
             }
        },200);
    });
}
function signup({name,email,password,phone}){
    return new Promise((resolve,reject)=> {
        setTimeout(()=>{
            const storedusers=JSON.parse(localStorage.getItem("users")) || users;
            const newuser={
                name,
                email,
                password,
                phone
            };
            storedusers.push(newuser);
            localStorage.setItem("users",JSON.stringify(storedusers));
            resolve(newuser);
        },200);
    });
}
export{signup,checkuser,initusers}
