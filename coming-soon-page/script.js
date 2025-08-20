// Set the launch date (30 days from now for demo purposes)
// You can change this to your actual launch date
const launchDate = new Date()
launchDate.setDate(launchDate.getDate() + 30)
launchDate.setHours(12, 0, 0, 0) // Set to noon

// Get DOM elements
const daysElement = document.getElementById("days")
const hoursElement = document.getElementById("hours")
const minutesElement = document.getElementById("minutes")
const secondsElement = document.getElementById("seconds")
const notifyForm = document.getElementById("notifyForm")
const emailInput = document.getElementById("emailInput")
const successMessage = document.getElementById("successMessage")

// Update countdown function
function updateCountdown() {
  const now = new Date().getTime()
  const distance = launchDate.getTime() - now

  // Calculate time units
  const days = Math.floor(distance / (1000 * 60 * 60 * 24))
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((distance % (1000 * 60)) / 1000)

  // Update DOM elements with animation
  updateTimeUnit(daysElement, days)
  updateTimeUnit(hoursElement, hours)
  updateTimeUnit(minutesElement, minutes)
  updateTimeUnit(secondsElement, seconds)

  // Check if countdown is finished
  if (distance < 0) {
    clearInterval(countdownInterval)
    document.querySelector(".countdown-container").innerHTML = `
            <h2 class="countdown-title">🎉 We're Live! 🎉</h2>
            <p style="font-size: 1.5rem; color: var(--accent); font-weight: 600;">
                Thank you for waiting! Our amazing product is now available.
            </p>
        `
  }
}

// Update individual time unit with smooth transition
function updateTimeUnit(element, value) {
  const formattedValue = value.toString().padStart(2, "0")

  if (element.textContent !== formattedValue) {
    element.style.transform = "scale(1.1)"
    element.style.color = "var(--accent)"

    setTimeout(() => {
      element.textContent = formattedValue
      element.style.transform = "scale(1)"
      element.style.color = "var(--secondary)"
    }, 150)
  }
}

// Handle form submission
notifyForm.addEventListener("submit", (e) => {
  e.preventDefault()

  const email = emailInput.value.trim()

  if (email && isValidEmail(email)) {
    // Simulate form submission (in real app, you'd send to your backend)
    simulateFormSubmission(email)
  } else {
    showError("Please enter a valid email address.")
  }
})

// Email validation
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

// Simulate form submission
function simulateFormSubmission(email) {
  const submitButton = document.querySelector(".notify-btn")
  const originalText = submitButton.textContent

  // Show loading state
  submitButton.textContent = "Submitting..."
  submitButton.disabled = true

  // Simulate API call delay
  setTimeout(() => {
    // Reset button
    submitButton.textContent = originalText
    submitButton.disabled = false

    // Clear form and show success message
    emailInput.value = ""
    successMessage.classList.add("show")

    // Store email in localStorage (in real app, send to backend)
    const subscribers = JSON.parse(localStorage.getItem("subscribers") || "[]")
    subscribers.push({
      email: email,
      timestamp: new Date().toISOString(),
    })
    localStorage.setItem("subscribers", JSON.stringify(subscribers))

    // Hide success message after 5 seconds
    setTimeout(() => {
      successMessage.classList.remove("show")
    }, 5000)

    console.log("Email submitted:", email)
  }, 1500)
}

// Show error message
function showError(message) {
  // Create temporary error message
  const errorDiv = document.createElement("div")
  errorDiv.className = "error-message"
  errorDiv.style.cssText = `
        margin-top: 10px;
        padding: 10px;
        background: var(--destructive);
        color: var(--destructive-foreground);
        border-radius: var(--radius);
        font-size: 0.875rem;
    `
  errorDiv.textContent = message

  // Remove existing error messages
  const existingError = document.querySelector(".error-message")
  if (existingError) {
    existingError.remove()
  }

  // Add error message
  notifyForm.appendChild(errorDiv)

  // Remove error message after 3 seconds
  setTimeout(() => {
    errorDiv.remove()
  }, 3000)
}

// Add some interactive effects
document.addEventListener("DOMContentLoaded", () => {
  // Add hover effects to time units
  const timeUnits = document.querySelectorAll(".time-unit")
  timeUnits.forEach((unit) => {
    unit.addEventListener("mouseenter", function () {
      this.style.transform = "translateY(-5px) scale(1.05)"
    })

    unit.addEventListener("mouseleave", function () {
      this.style.transform = "translateY(0) scale(1)"
    })
  })

  // Add focus effects to email input
  emailInput.addEventListener("focus", function () {
    this.parentElement.style.transform = "scale(1.02)"
  })

  emailInput.addEventListener("blur", function () {
    this.parentElement.style.transform = "scale(1)"
  })
})

// Start the countdown
const countdownInterval = setInterval(updateCountdown, 1000)

// Initial call to display countdown immediately
updateCountdown()

// Add some console logging for debugging
console.log("Countdown initialized")
console.log("Launch date:", launchDate.toLocaleString())

// Optional: Add keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // Press 'E' to focus email input
  if (e.key.toLowerCase() === "e" && !e.ctrlKey && !e.metaKey) {
    if (document.activeElement !== emailInput) {
      emailInput.focus()
      e.preventDefault()
    }
  }

  // Press 'Enter' when email is focused to submit
  if (e.key === "Enter" && document.activeElement === emailInput) {
    notifyForm.dispatchEvent(new Event("submit"))
  }
})
