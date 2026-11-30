/*
		Your Name: Chance Ducote
		Last Modified Date: <Enter The Date in mm/dd/yyyy format>
		File: event_registration.js
		File Description: <Enter a brief paragraph to describe the purpose of this file>
*/

/*
	Resources used:
	https://www.w3schools.com/howto/howto_js_countdown.asp - how to create a countdown timer
	https://www.w3schools.com/jsref/jsref_obj_number.asp - learned about toFixed(x) to restrict decimal places and isInteger(x) to check for integers 
	https://www.w3schools.com/jsref/prop_html_innerhtml.asp - used to show an error message if the user enters an incorrect number of tickets
	https://www.w3schools.com/jsref/prop_style_backgroundcolor.asp - how to change the background color of a field using javascript
	https://www.w3schools.com/jsref/prop_text_readonly.asp - how to set fields to read-only
	https://www.w3schools.com/jsref/prop_pushbutton_disabled.asp - how to disable buttons
	https://www.w3schools.com/js/js_switch.asp - how to use a switch function
*/

// Set the minimum and maximum number of tickets able to be purchased
const minTickets = 1;
const maxTickets = 3;

// Set variables for the ticket cost
const costPerTicket = 5.00;
const ticketSurcharge = 0.50;


/*** YOUR CODE STARTS BELOW HERE ***/

// Set the timer start and end times
let timerStartTime = 10 * 60 * 1000; // 10 minutes
let endTime = new Date().getTime() + timerStartTime;


// Update count down every second
let countDownTimer = setInterval(function() {

	// Get current time
	let now = new Date().getTime();

	// Find the time remaining between now and endTime
	let timeRemaining = endTime - now;

	// Time calculations for minutes and seconds
	let minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
	let seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

	// Prepend a 0 if the seconds are < 10
	if (seconds < 10) {
		seconds = "0" + seconds;
	}

	// Display the timer count
	document.getElementById("timer").innerHTML = minutes + ":" + seconds;

	// When the time expires, clear the timer interval, display an alert, and 
	// reset the page after user acknowledges the alert
 	if (timeRemaining <= 0) {
		clearInterval(countDownTimer);
		alert("Sorry, your time to complete the form has expired.\n" +
			"Please try again if you still wish to purchase tickets.");
		location.href = location.href;
	}
}, 1000);


// Change field color and error message based on errorState 
function toggleError(fieldId, errorId, errorState) {
	let field = document.getElementById(fieldId);
	let errorMsg = document.getElementById(errorId);

	// If there is no error, set the field background to white and clear the error message
	if (!errorState) {
		field.style.backgroundColor = "white";
		errorMsg.textContent = "";
		return true;
	}
	// If there is an error, set the field background to yellow and display the error message
	else { 
		field.style.backgroundColor = "yellow";

		// Switch to set the error message based on fieldId
		switch (fieldId) {
			case "numTickets": 
				errorMsg.textContent = "Please enter 1, 2, or 3 tickets.";
				break;
			
			case "name":
				errorMsg.textContent = "Please enter a valid name.";
				break;

			case "email":
				errorMsg.textContent = "Please enter a valid email.";
				break;
		}

		return false;
	}
}


// Calculate the total cost of tickets
function calculateTotal() {
	let numTickets = document.getElementById("numTickets");
	let numTicketsNumber = Number(numTickets.value);
	let totalCost = document.getElementById("totalCost");
	let contactInfo = document.getElementById("contactInformation");

	// Check if the entered value is either 1, 2, or 3 and set the error state
	let errorState = (isNaN(numTicketsNumber) || !Number.isInteger(numTicketsNumber) || numTicketsNumber < 1 || numTicketsNumber > 3)
	
	// Set the total cost to 0 and hide the contact info block if the entered value is invalid
	if (errorState) {
		totalCost.value = "$0.00";
		contactInfo.style.display = "none";
	}
	// Calculate the total cost and display the contact info block if the entered value is valid
	else {
		totalCost.value = "$" + (numTicketsNumber * (costPerTicket + ticketSurcharge)).toFixed(2);
		contactInfo.style.display = "block";
	}

	// Execute toggleError and return true or false
	return toggleError("numTickets", "msgTickets", errorState);
}


// Check if valid name is entered and set error state
function validateName() {
	let alphaPattern = /^[A-Za-z '-]+$/;
	let name = document.getElementById("name");

	// Set errorState to true if the field is empty or the pattern test fails
	let errorState = (name.value.trim() === "" || !alphaPattern.test(name.value.trim()));

	// Execute toggleError and return true or false
	return toggleError("name", "msgname", errorState);
}


// Check if valid email is entered and set error state
function validateEmail() {
	let emailPattern = /^[A-Za-z0-9._%+-]{1,64}@[A-Za-z0-9.-]{1,252}\.[A-Za-z]{2,}$/;
	let email = document.getElementById("email");

	// Set errorState to true if the field is empty or the pattern test fails
	let errorState = (email.value.trim() === "" || !emailPattern.test(email.value.trim()))

	// Execute toggleError and return true or false
	return toggleError("email", "msgemail", errorState);
}


// Execute the name and email functions when the Purchase Tickets button is pressed
function completePurchase() {
	let validName = validateName();
	let validEmail = validateEmail();
	let totalCostValue = document.getElementById("totalCost").value;

	// Execute validateName() and validateEmail() and return bool
	// Only pass if both name and email validate true
	if (validName && validEmail) {
		// Clear the countdown timer and replace timer text if the purchase is successful
		clearInterval(countDownTimer);
		document.getElementById("transactionTimer").innerHTML = "Purchase Complete";

		// Set the fields to read only
		document.getElementById("numTickets").readOnly = true;
		document.getElementById("name").readOnly = true;
		document.getElementById("email").readOnly = true;

		// Disable the buttons 
		document.getElementById("submit").disabled = true;
		document.getElementById("reset").disabled = true;

		// Generate alert if purchase is successful
		// Timeout is to delay the alert long enough for the errors to clear
		setTimeout(function() {
			alert(
				"Thank you for your purchase." +
				"\nYour total cost is " + totalCostValue +
				"\nPlease allow 24 hours for electronic delivery." +
				"\n\nRefresh the page to make another purchase."
			);
		}, 10);
	}
}
