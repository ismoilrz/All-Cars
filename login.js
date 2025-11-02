const email = document.getElementById("email");
const password = document.getElementById("password");
const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");
const submit = document.getElementById("submit");
const emailTxt = document.getElementById("emailTxt")
const passwordTxt = document.getElementById("passwordTxt")


submit.addEventListener("click", () => {

        let feedback1 = input1.parentElement.querySelector("div")
        if(input1.value.includes("@")){
            feedback1.textContent = ""
            input1.style.borderColor = "yellowgreen"

        }else{
            feedback1.textContent = "Must contain both @"
            input1.style.borderColor = "red"
        }

        let feedback2 = input2.parentElement.querySelector("div")
        if(input2.value.length >= 8){
            feedback2.textContent = ""
            input2.style.borderColor = "yellowgreen"

        }else{
            feedback2.textContent = "Password must be at least 8 characters long"
            input2.style.borderColor = "red"
        }
        
})



