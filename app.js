// document.getElementById("Registrationform").addEventListener("submit", function (e) {
//   e.preventDefault();


//   // inputs 
//   const username = document.getElementById("username").value.trim();
//   const email = document.getElementById("email").value.trim(); 
//   const password = document.getElementById("password").value.trim();
//   const age = document.getElementById("age").value.trim();

//   //Error Elements

//   const usererror = document.getElementById("usererror");
//   const emailerror = document.getElementById("emailerror");
//   const passworderror = document.getElementById("passworderror");
//   const ageerror = document.getElementById("ageerror");
//   sucessmsg = document.getElementById("sucessmsg");

//   //Clear previous errors
//   usererror.textContent = "";
//     emailerror.textContent = "";
//     passworderror.textContent = "";
//     ageerror.textContent = "";
//    sucessmsg.textContent = ""; 

//    let isvalid = true;

//    //Username validation
//    if (username.length < 4) {
//     usererror.textContent = "Username must be at least 4 characters long.";
//     isvalid = false; 
//    }

//    //Email validation
//  const emailregex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//  if( !emailregex.test(email)) {
//     emailerror.textcontent = "invalid email format.";
//     isvalid = false;
//  }
  
//     //Password validation
//     const passregex =/^(?=.*\d)(?=.*[@$!%*?&]).{8,}$/
//     if(!passregex.test(password)) {
//         passworderror.textContent = "Password must be at least 8 characters long and contain at least one letter and one number.";
//         isvalid = false;
//     }
//     // Age validation
//   if (age < 18) {
//     ageerror.textContent = "Age must be 18 or above";
//     isValid = false;
//   }

//   // Success
//   if (isValid) {
//     successMsg.textContent = "Registration Successful ✅";
 

   
//     const user = {
//         username,
//         email,
//         age
//     };

//     console.log("Registred User :", user);
// }
// });



document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // Inputs
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const age = document.getElementById("age").value.trim();

  // Error elements
  const userError = document.getElementById("userError");
  const emailError = document.getElementById("emailError");
  const passError = document.getElementById("passError");
  const ageError = document.getElementById("ageError");
  const successMsg = document.getElementById("successMsg");

  // Clear previous messages
  userError.textContent = "";
  emailError.textContent = "";
  passError.textContent = "";
  ageError.textContent = "";
  successMsg.textContent = "";

  let isValid = true;

  // Username validation
  if (username.length < 4) {
    userError.textContent = "Username must be at least 4 characters";
    isValid = false;
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    emailError.textContent = "Invalid email format";
    isValid = false;
  }

  // Password validation
  const passRegex = /^(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!passRegex.test(password)) {
    passError.textContent =
      "Password must be 8+ chars with number & special character";
    isValid = false;
  }

  // Age validation
  if (age < 18) {
    ageError.textContent = "Age must be 18 or above";
    isValid = false;
  }

  // Success
  if (isValid) {
    successMsg.textContent = "Registration Successful ✅";

    const user = {
      username,
      email,
      age
    };

    console.log("Registered User:", user);
  }
});
