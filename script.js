var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello " + fullName);

var mobile = prompt("Enter your favorite mobile model:");
document.write("My favorite phone is: " + mobile + "<br>");
document.write("Length of string: " + mobile.length);

var word = "Pakistani";
var index = word.indexOf("n");
document.write("String: " + word + "<br>");
document.write("Index of 'n': " + index);

var text = "Hello World";
var lastIndex = text.lastIndexOf("l");
document.write("String: " + text + "<br>");
document.write("Last index of 'l': " + lastIndex);

var word = "Pakistani";
var char = word.charAt(3);
document.write("String: " + word + "<br>");
document.write("Character at index 3: " + char);

var firstName = prompt("Enter first name:");
var lastName = prompt("Enter last name:");
var fullName = firstName.concat(" ", lastName);
alert("Hello " + fullName);


var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
document.write("City: " + city + "<br>");
document.write("After replacement: " + newCity);


var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMessage = message.replace(/and/g, "&");
document.write(newMessage);


var str = "472";
var num = Number(str);
document.write("Value: " + str + " Type: " + typeof str + "<br>");
document.write("Value: " + num + " Type: " + typeof num);


var input = prompt("Enter text:");
document.write("User input: " + input + "<br>");
document.write("Upper case: " + input.toUpperCase());

var input = prompt("Enter text:");
var titleCase = input.toLowerCase().split(" ");

for (var i = 0; i < titleCase.length; i++) {
  titleCase[i] = titleCase[i][0].toUpperCase() + titleCase[i].slice(1);
}

document.write("Title case: " + titleCase.join(" "));

var num = 35.36;
var str = num.toString().replace(".", "");
document.write("Result: " + str);


var username = prompt("Enter username:");

for (var i = 0; i < username.length; i++) {
  var code = username.charCodeAt(i);
  
  if (code === 33 || code === 44 || code === 46 || code === 64) {
    alert("Please enter a valid username");
    break;
  }
}


var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var search = prompt("What do you want to order?").toLowerCase();

var found = false;

for (var i = 0; i < A.length; i++) {
  if (A[i] === search) {
    found = true;
    break;
  }
}

if (found) {
  alert(search + " is available at index " + i);
} else {
  alert(search + " is not available");
}


var password = prompt("Enter password:");

if (password.length < 6) {
  alert("Password must be at least 6 characters long");
}
else if (!isNaN(password[0])) {
  alert("Password should not start with a number");
}
else if (!(/[a-zA-Z]/.test(password) && /[0-9]/.test(password))) {
  alert("Password must contain letters and numbers");
}
else {
  alert("Valid Password");
}


var university = "University of Karachi";
var arr = university.split("");

for (var i = 0; i < arr.length; i++) {
  document.write(arr[i] + "<br>");
}


var input = prompt("Enter text:");
var lastChar = input.charAt(input.length - 1);
document.write("Last character: " + lastChar);


var str = "The quick brown fox jumps over the lazy dog";
var count = str.toLowerCase().match(/the/g).length;

document.write("Text: " + str + "<br>");
document.write("There are " + count + " occurrence(s) of word 'the'");


var num = +prompt("Enter a positive integer:");

document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));

var num = +prompt("Enter a negative floating number:");

document.write("Number: " + num + "<br>");
document.write("Round off value: " + Math.round(num) + "<br>");
document.write("Floor value: " + Math.floor(num) + "<br>");
document.write("Ceil value: " + Math.ceil(num));

var num = +prompt("Enter a number:");

document.write("The absolute value of " + num + " is " + Math.abs(num));

var dice = Math.floor(Math.random() * 6) + 1;
document.write("Random dice value: " + dice);

var toss = Math.floor(Math.random() * 2) + 1;

if (toss === 1) {
  document.write("Heads");
} else {
  document.write("Tails");
}

var randomNum = Math.floor(Math.random() * 100) + 1;
document.write("Random number between 1 and 100: " + randomNum);


var weight = prompt("Enter your weight:");
var parsedWeight = parseFloat(weight);

document.write("The weight of user is " + parsedWeight + " kilograms");


var secretNumber = Math.floor(Math.random() * 10) + 1;

var userInput = +prompt("Enter a number between 1 and 10:");

if (userInput === secretNumber) {
  alert("Congratulations! You guessed the correct number.");
} else {
  alert("Sorry! The secret number was " + secretNumber);
}