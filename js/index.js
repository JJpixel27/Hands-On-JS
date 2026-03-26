function changeBackgroundColor(){
          const colors =["blue", "violet", "green"];
          const randomColor = colors[Math.floor(Math.random() * colors.length)];
          document.body.style.backgroundColor = randomColor;
          console.log(randomColor);
        }
        
        function validationForm(){
          const name = document.getElementById("name").value.trim();
          const email = document.getElementById("email").value.trim();
          const errorMessage = document.getElementById("errorMessage");
          
          if (name === "" || email === ""){
            errorMessage.textContent = "Both fields are required.";
            return false;
          }else{
            errorMessage.textContent = "";
            alert("Form Submitted Successfully!");
            return true;
          }
        }