const users=[
    {
        name:"Meriem",
        email:"meriem@gmail.com",
        password:"mimi1",
        phone:"0645663323"
    },
    {
        name:"Amin",
        email:"amin@gmail.com",
        password:"1a1a",
        phone:"0736638630"
    }
];
function finduser(mail,pass){
    //recuperer les users du localstorage si existant
    const storedUsers = JSON.parse(localStorage.getItem("users")) || users;
   return storedUsers.find(u=>u.email===mail && u.password === pass);
    
}
export{finduser};