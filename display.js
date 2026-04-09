const contro = document.getElementById("contact");

 async function fetchUsers(){
  const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const users = await res.json();

      
        
        for (let i = 0; i < users.length; i++) {
          const user = users[i]; 

          const card = document.createElement("div");
          card.className = "justify-center bg-red p-6 rounded-2x1 shadow";

          const name = document.createElement("h2");
          name.className = "font-bold text-gray-800";
          name.textContent = user.name;


          const email = document.createElement("p");
          email.className = "text-sm text-green-300";
          email.textContent = user.email;

          card.appendChild(name);
          card.appendChild(email);

          contro.appendChild(card)
 }
}

fetchUsers();