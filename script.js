// Dropdown Services Menu

const dropdownLink = document.querySelector(".dropdown-link");
const dropdownMenu = document.querySelector(".nav-dropdown");

dropdownLink.addEventListener("mouseover", () => {
	dropdownMenu.classList.toggle("hidden");
});

dropdownMenu.addEventListener("mouseout", () => {
	dropdownMenu.classList.add("hidden");
});

dropdownMenu.addEventListener("mouseover", () => {
	dropdownMenu.classList.remove("hidden");
});

///////////////////////////////////////////////////////////
// Mobile Menu

const menuToggle = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");
const mobileServicesLink = document.querySelector(".arrow-rotate");
const mobileServicesDropdown = document.querySelector(
	".mobile-services-dropdown"
);
const rotatingArrow = document.querySelector(".rotating-arrow");
const contactUsLink = document.getElementById("contact-link-mobile");
const blogLink = document.getElementById("blog-link-mobile");
const main = document.querySelector("body");

let menuOpen = false;

menuToggle.addEventListener("click", function () {
	if (menuOpen == false) {
		menuToggle.classList.add("active");
		mobileMenu.classList.remove("hidden");
		menuOpen = true;
	} else {
		// menu is open, need to close it
		menuToggle.classList.remove("active");
		mobileMenu.classList.add("hidden");
		menuOpen = false;
	}
});

let mouseOnServices = false;

mobileServicesLink.addEventListener("mouseover", () => {
	mouseOnServices = true;
});

mobileServicesLink.addEventListener("mouseout", () => {
	mouseOnServices = false;
});

mobileServicesLink.addEventListener("click", () => {
	mobileServicesDropdown.classList.toggle("hidden");
	rotatingArrow.classList.toggle("rotated");
	contactUsLink.classList.toggle("moved-upwards");
	blogLink.classList.toggle("moved-upwards");
});

mobileMenu.addEventListener("click", () => {
	mobileMenu.classList.add("hidden");
	menuToggle.classList.remove("active");
	if (mouseOnServices == true) {
		mobileMenu.classList.remove("hidden");
		menuToggle.classList.add("active");
	}
});

///////////////////////////////////////////////
// Copyright

const copyrightText = document.querySelector(".copyright");
const year = new Date().getFullYear();
copyrightText.innerText = "Copyright \u00A9 Talanoa Consulting " + year;
