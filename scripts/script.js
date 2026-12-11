/*
Student Name: Kyle Brazill
File Name: script.js
Date: 11/15/2026
*/

//Global variables
var answer = document.querySelector("#answer p");
var heading = document.querySelector("#answer h2");

//Hamburger menu function
function menu() {
    var navlinks = document.getElementById("nav-links");
		var menuicon = document.getElementById("icon");
		if (navlinks.style.display === "block") {
		    navlinks.style.display = "none";
				menuicon.style.color = "#2a1f14";
		} else {
		    navlinks.style.display = "block";
				menuicon.style.color = "#f6eee4";
		}
}

//Function to display fist answer
function ans1(){
    heading.style.display = "block";
    answer.textContent = "We do not use any High-fructose corn syrup in the making of any of our candy."
}

//Function to display second answer
function ans2(){
    heading.style.display = "block";
    answer.textContent = "Sadly we use nuts as ingrendients in many of our candies, so anybody with nut allergies would be better not to try our candy. Even if they don't contain any nuts. We have stuff containing no dairy and or gluten. Ask a friendly employee to inquire more infomation on what candy cointains what ingrendients."
}

//Function to display third answer
function ans3(){
    heading.style.display = "block";
    answer.textContent = "Yes we give out samples of all of our candies. Try before you buy."
}
