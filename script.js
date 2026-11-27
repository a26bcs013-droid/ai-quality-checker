
/* =====================================
   AI PROMPT QUALITY CHECKER
   JavaScript Functionality
===================================== */

// Get HTML elements

const promptInput = document.getElementById("promptInput");

const checkBtn = document.getElementById("checkBtn");

const sampleBtn = document.getElementById("sampleBtn");

const clearBtn = document.getElementById("clearBtn");

const scoreElement = document.getElementById("score");

const ratingElement = document.getElementById("rating");

const ratingDescription = document.getElementById("ratingDescription");

const progressBar = document.getElementById("progressBar");

const progressText = document.getElementById("progressText");

const suggestionsList = document.getElementById("suggestions");

const errorMessage = document.getElementById("errorMessage");


// =====================================
// 1. COMPONENT KEYWORDS
// =====================================

// Each component has a list of keywords.
// Detection is case-insensitive.

const components = {

    role: {
        keywords: [
            "act as",
            "role",
            "you are",
            "expert",
            "professional",
            "teacher",
            "developer",
            "designer",
            "tutor",
            "specialist",
            "consultant"
        ],

        suggestion:
            "Add a Role: Tell the AI who it should act as. Example: Act as a professional teacher."
    },

    task: {
        keywords: [
            "explain",
            "write",
            "create",
            "generate",
            "summarize",
            "analyze",
            "design",
            "develop",
            "compare",
            "describe",
            "calculate",
            "prepare",
            "list",
            "identify"
        ],

        suggestion:
            "Add a Task: Clearly explain what you want the AI to do. Example: Explain artificial intelligence."
    },

    context: {
        keywords: [
            "context",
            "background",
            "college students",
            "beginners",
            "students",
            "audience",
            "for college",
            "for beginners",
            "purpose",
            "scenario",
            "topic",
            "subject"
        ],

        suggestion:
            "Add Context: Provide background information and identify your target audience. Example: This is for first-year college students."
    },

    constraints: {
        keywords: [
            "must",
            "should",
            "avoid",
            "don't",
            "do not",
            "limit",
            "maximum",
            "minimum",
            "within",
            "only",
            "simple language",
            "no technical",
            "word limit",
            "rules",
            "constraints"
        ],

        suggestion:
            "Add Constraints: Include rules or limitations. Example: Use simple language and keep the explanation within 300 words."
    },

    output: {
        keywords: [
            "format",
            "bullet points",
            "table",
            "step by step",
            "steps",
            "paragraph",
            "headings",
            "list",
            "json",
            "report",
            "presentation",
            "email",
            "output",
            "structure"
        ],

        suggestion:
            "Add Output Format: Specify how the answer should appear. Example: Present the answer using headings and bullet points."
    }

};


// =====================================
// 2. SAMPLE PROMPT
// =====================================

const samplePrompt =
`
Act as a professional teacher.

Explain Artificial Intelligence in simple language.

This explanation is for first-year college students
who are beginners in computer science.

Use simple language, avoid difficult technical terms,
and keep the explanation within 300 words.

Provide the answer in a step-by-step format
with headings and bullet points.
`;


// =====================================
// 3. DETECT COMPONENTS
// =====================================

function detectComponents(prompt) {

    // Convert prompt to lowercase
    const lowerPrompt = prompt.toLowerCase();

    const detected = {};

    // Check every component
    for (const component in components) {

        const keywords = components[component].keywords;

        // Check whether any keyword exists
        detected[component] = keywords.some(keyword =>
            lowerPrompt.includes(keyword.toLowerCase())
        );

    }

    return detected;
}


// =====================================
// 4. UPDATE COMPONENT DISPLAY
// =====================================

function updateComponentDisplay(component, isDetected) {

    const element = document.getElementById(component);

    const icon = element.querySelector(".component-icon");

    const status = element.querySelector(".status");

    // Remove previous styles
    element.classList.remove("detected", "missing");

    if (isDetected) {

        element.classList.add("detected");

        icon.textContent = "✓";

        status.textContent = "Detected";

    } else {

        element.classList.add("missing");

        icon.textContent = "✕";

        status.textContent = "Missing";

    }

}


// =====================================
// 5. CALCULATE SCORE
// =====================================

function calculateScore(detected) {

    let totalScore = 0;

    // Each detected component gives 20 marks
    for (const component in detected) {

        if (detected[component]) {

            totalScore += 20;

        }

    }

    return totalScore;

}


// =====================================
// 6. DISPLAY RATING
// =====================================

function getRating(score) {

    if (score === 100) {

        return {
            title: "Excellent 🌟",
            description: "Your prompt includes all five essential components."
        };

    } else if (score === 80) {

        return {
            title: "Very Good 👏",
            description: "Your prompt is strong. Just a small improvement is needed."
        };

    } else if (score === 60) {

        return {
            title: "Good 👍",
            description: "Your prompt has a good structure but needs improvement."
        };

    } else if (score === 40) {

        return {
            title: "Average 🙂",
            description: "Your prompt needs more important details."
        };

    } else {

        return {
            title: "Needs Improvement 📚",
            description: "Improve your prompt by adding the missing components."
        };

    }

}


// =====================================
// 7. DISPLAY SUGGESTIONS
// =====================================

function displaySuggestions(detected) {

    suggestionsList.innerHTML = "";

    let missingCount = 0;

    for (const component in detected) {

        if (!detected[component]) {

            missingCount++;

            const li = document.createElement("li");

            li.textContent = components[component].suggestion;

            suggestionsList.appendChild(li);

        }

    }

    // Display message if everything is detected
    if (missingCount === 0) {

        const li = document.createElement("li");

        li.textContent =
            "Excellent! All five components are present in your prompt. Keep practicing!";

        suggestionsList.appendChild(li);

    }

}


// =====================================
// 8. CHECK PROMPT BUTTON
// =====================================

checkBtn.addEventListener("click", function() {

    const prompt = promptInput.value.trim();

    // Validate empty input
    if (prompt === "") {

        errorMessage.textContent =
            "⚠ Please enter a prompt before checking.";

        return;

    }

    // Clear error message
    errorMessage.textContent = "";

    // Detect all components
    const detected = detectComponents(prompt);

    // Calculate total score
    const totalScore = calculateScore(detected);

    // Update component results
    for (const component in detected) {

        updateComponentDisplay(
            component,
            detected[component]
        );

    }

    // Update score
    scoreElement.textContent = totalScore;

    // Get rating
    const rating = getRating(totalScore);

    ratingElement.textContent = rating.title;

    ratingDescription.textContent = rating.description;

    // Update progress bar
    progressBar.style.width = totalScore + "%";

    progressText.textContent = totalScore + "%";

    // Update improvement suggestions
    displaySuggestions(detected);

});


// =====================================
// 9. LOAD SAMPLE PROMPT BUTTON
// =====================================

sampleBtn.addEventListener("click", function() {

    promptInput.value = samplePrompt;

    errorMessage.textContent = "";

    // Automatically analyze the sample
    checkBtn.click();

});


// =====================================
// 10. RESET APPLICATION
// =====================================

function resetApplication() {

    // Clear input
    promptInput.value = "";

    // Reset score
    scoreElement.textContent = "0";

    // Reset rating
    ratingElement.textContent = "Not Analyzed";

    ratingDescription.textContent =
        "Enter a prompt to begin analysis.";

    // Reset progress bar
    progressBar.style.width = "0%";

    progressText.textContent = "0%";

    // Reset suggestions
    suggestionsList.innerHTML =
        "<li>Check your prompt to see suggestions.</li>";

    // Clear errors
    errorMessage.textContent = "";

    // Reset component display
    for (const component in components) {

        const element = document.getElementById(component);

        element.classList.remove("detected", "missing");

        element.querySelector(".component-icon").textContent = "○";

        element.querySelector(".status").textContent = "Pending";

    }

}


// =====================================
// 11. CLEAR BUTTON
// =====================================

clearBtn.addEventListener("click", function() {

    resetApplication();

});


// =====================================
// END OF APPLICATION
// =====================================
