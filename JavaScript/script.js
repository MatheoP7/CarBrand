const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll <= 0) {
        navbar.classList.remove('black', 'hidden');
        return;
    }

    if (currentScroll > lastScroll) {
        // scrolling down -> hide
        navbar.classList.add('hidden');
    } else {
        // scrolling up -> show & black
        navbar.classList.remove('hidden');
        navbar.classList.add('black');
    }

    lastScroll = currentScroll;
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('show');
});


//////////////////////////////////////////////////////////////////////////////

// Loading screen
window.addEventListener("load", () => {
    const loader = document.getElementById("loading-screen");

    // Wait 2 seconds then hide
    setTimeout(() => {
        loader.classList.add("hidden");
    }, 2000);
});




//*********************************************  MODELS PAGE TECHNICAL CARDS  ************************************************************* */

// Toggle technical specs table
const specsCard = document.getElementById('technical-specs-card');
const specsTable = document.getElementById('technical-specs-table');

specsCard.addEventListener('click', () => {
    specsTable.classList.toggle('show');
    specsCard.classList.toggle('active');
});




// Toggle finance card
const financeCard = document.getElementById("finance-card");
const financeTable = document.getElementById("finance-table");

financeCard.addEventListener("click", () => {
    financeCard.classList.toggle("active");
    financeTable.classList.toggle("show");
});



// Finance calculation
const loanTerm = document.getElementById("loan-term");
const monthlyPayment = document.getElementById("monthly-payment");
const downPaymentInput = document.getElementById("down-payment-input");
const downPaymentWarning = document.getElementById("down-payment-warning");

function calculateMonthly() {
    const carPrice = 120000;
    let downPayment = parseInt(downPaymentInput.value) || 12000;

    // enforce minimum 10%
    if (downPayment < 12000) {
        downPaymentWarning.style.display = "block"; // show warning
        downPayment = 12000;
    } else {
        downPaymentWarning.style.display = "none"; // hide warning
    }

    downPaymentInput.value = downPayment; // reset field if too low

    const principal = carPrice - downPayment;
    const interestRate = 0.03; // 3% annual
    const months = parseInt(loanTerm.value);

    // Monthly payment formula with simple interest
    const totalInterest = principal * interestRate;
    const totalAmount = principal + totalInterest;
    const monthly = totalAmount / months;

    monthlyPayment.textContent = monthly.toFixed(2);
}

// Event listeners
loanTerm.addEventListener("change", calculateMonthly);
downPaymentInput.addEventListener("input", calculateMonthly);

// Initialize calculation
calculateMonthly();



//************************************************************  CONTACT PAGE  **************************************************************************8 */

// CONTACT PAGE CALENDAR
// Example unavailable dates (YYYY-MM-DD)
const unavailableDates = ["2025-09-20", "2025-09-25", "2025-10-01"];

const dateInput = document.getElementById("test-drive-date");
const dateStatus = document.getElementById("date-status");
const form = document.getElementById("test-drive-form");

// Set the minimum date to today
document.addEventListener("DOMContentLoaded", () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, '0');
    const day = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${year}-${month}-${day}`;
});

// Check availability
dateInput.addEventListener("input", () => {
    const selectedDate = dateInput.value;

    if (!selectedDate) return;

    // Check past date (should not happen due to min, but just in case)
    const today = new Date().toISOString().split("T")[0];
    if (selectedDate < today) {
        dateStatus.textContent = "You cannot select past dates!";
        dateStatus.style.color = "#e63946";
        dateInput.value = "";
        return;
    }

    // Check unavailable dates
    if (unavailableDates.includes(selectedDate)) {
        dateStatus.textContent = "Sorry, this date is already booked.";
        dateStatus.style.color = "#e63946";
    } else {
        dateStatus.textContent = "This date is available!";
        dateStatus.style.color = "#06d6a0";
    }
});

// Form submission
form.addEventListener("submit", (e) => {
    e.preventDefault();
    const selectedDate = dateInput.value;
    if (!selectedDate) {
        alert("Please select a valid date.");
        return;
    }

    if (unavailableDates.includes(selectedDate)) {
        alert("Please choose another date. This one is already booked.");
    } else {
        alert("Your test drive request has been submitted!");
        form.reset();
        dateStatus.textContent = "";
    }
});
