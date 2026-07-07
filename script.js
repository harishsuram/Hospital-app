// Data object matching departments to doctors
const doctorData = {
    cardiology: ["Dr. Sarah Jenkins", "Dr. Robert Chen"],
    pediatrics: ["Dr. Emily Taylor", "Dr. Marcus Vance"],
    general: ["Dr. Alan Grant", "Dr. Lisa Cuddy"]
};

document.addEventListener("DOMContentLoaded", () => {
    const mobileMenu = document.getElementById("mobile-menu");
    const navLinks = document.querySelector(".nav-links");
    const departmentSelect = document.getElementById("department");
    const doctorSelect = document.getElementById("doctor");
    const bookingForm = document.getElementById("bookingForm");
    const formSuccess = document.getElementById("formSuccess");

    // 1. Mobile Hamburger Menu Toggle
    mobileMenu.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        mobileMenu.classList.toggle("is-active");
    });

    // 2. Dynamic Doctor Population based on Department Selection
    departmentSelect.addEventListener("change", (e) => {
        const selectedDept = e.target.value;

        // Reset doctor dropdown
        doctorSelect.innerHTML = '<option value="">Select Doctor</option>';
        
        if (selectedDept && doctorData[selectedDept]) {
            doctorSelect.disabled = false;
            doctorData[selectedDept].forEach(doctor => {
                const option = document.createElement("option");
                option.value = doctor.toLowerCase().replace(/\s+/g, "-");
                option.textContent = doctor;
                doctorSelect.appendChild(option);
            });
        } else {
            doctorSelect.disabled = true;
            doctorSelect.innerHTML = '<option value="">Select a department first</option>';
        }
    });

    // 3. Form Submission Handling
    bookingForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Stop page refresh

        const name = document.getElementById("fullName").value;
        const doctorName = doctorSelect.options[doctorSelect.selectedIndex].text;
        const date = document.getElementById("date").value;
        const time = document.getElementById("time").value;

        // Custom validation or success messaging
        formSuccess.innerHTML = `<strong>Success!</strong> Appointment booked for <b>${name}</b> with <b>${doctorName}</b> on <b>${date}</b> at <b>${time}</b>.`;
        formSuccess.classList.remove("hidden");

        // Clear the form fields
        bookingForm.reset();
        doctorSelect.disabled = true;
        doctorSelect.innerHTML = '<option value="">Select a department first</option>';
        
        // Auto hide success message after 7 seconds
        setTimeout(() => {
            formSuccess.classList.add("hidden");
        }, 7000);
    });
});