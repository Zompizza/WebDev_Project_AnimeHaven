function validateForm() {

    const message = document.getElementById("message").value.trim();

    if (message.length < 10) {
        alert("Please enter a message with at least 10 characters.");
        return false;
    }

    alert("Your message has been checked successfully!");

    return false;
}
