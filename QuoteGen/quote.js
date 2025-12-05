// Variable to store the quotes once they are fetched
let quotesArray = [];

// Function to fetch the JSON data asynchronously
async function loadQuotes() {
    try {
        // Use 'fetch' to request the external JSON file
        const response = await fetch('Quote.json');

        // Check if the request was successful (HTTP status 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse the JSON response body into a JavaScript object/array
        quotesArray = await response.json();
        
        // After loading, display the first quote
        getRandomQuote();

    } catch (error) {
        console.error("Could not fetch the quote data:", error);
        document.getElementById("Quote").textContent = "Error loading data. Check the console for details.";
        document.getElementById("Author").textContent = "";
    }
}

// Function to update the display elements with the quote data
function displayQuote(data) {
    const quoteElement = document.getElementById("Quote");
    const authorElement = document.getElementById("Author");
    const categoryElement = document.getElementById("Category");
    
    // Insert the text content from the JSON data
    if (quoteElement) {
        quoteElement.textContent = `“${data.quote}”`;
    }
    if (authorElement) {
        authorElement.textContent = `- ${data.author}`;
    }
    if (categoryElement) {
        categoryElement.textContent = `Category: ${data.category}`;
    }
    
}

// Function to get a random quote
function getRandomQuote() {
    // Check if the quotesArray is populated
    if (quotesArray.length > 0) {
        const randomIndex = Math.floor(Math.random() * quotesArray.length);
        const randomQuote = quotesArray[randomIndex];
        displayQuote(randomQuote);
    } else {
        // Fallback message if data hasn't loaded yet (though loadQuotes should handle this)
        document.getElementById("Quote").textContent = "Loading quotes...";
        document.getElementById("Author").textContent = "";
        document.getElementById("Category").textContent = "";
    }
}

// Event listener to run code when the page loads
document.addEventListener("DOMContentLoaded", () => {
    // 1. Initial quote data load
    loadQuotes();

    // 2. Button click listener
    const button = document.getElementById("new-quote");
    if (button) {
        button.addEventListener("click", getRandomQuote);
    }
});