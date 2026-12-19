let button = document.getElementById("myButton");

button.addEventListener("click", function() {
    alert("Hello! You clicked the button!");
});

let currentHour = new Date().getHours();

let greeting = document.getElementById("greeting");

if (currentHour < 12) {
    greeting.textContent = "Good morning!";
} else if (currentHour < 18) {
    greeting.textContent = "Good afternoon!";
} else {
    greeting.textContent = "Good evening!";
}

let calculateButton = document.getElementById("calculateButton");

calculateButton.addEventListener("click", function() {

    let number1 = document.getElementById("num1").value;
    let number2 = document.getElementById("num2").value;

    if (number1 === "" || number2 === "") {
        document.getElementById("result").textContent =
            "Please enter both numbers!";
    } else {
        let sum = Number(number1) + Number(number2);

        document.getElementById("result").textContent =
            "The answer is: " + sum;
    }

});