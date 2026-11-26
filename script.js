
async function translateText() {
    let text = document.getElementById("inputText").value;
    let source = document.getElementById("sourceLang").value;
    let target = document.getElementById("targetLang").value;
    let output = document.getElementById("outputText");

    if (text.trim() === "") {
        output.innerText = "Please enter some text!";
        return;
    }

    if (source === target) {
        output.innerText = text;
        return;
    }

    output.innerText = "Translating...";

    try {
        let url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${source}|${target}`;

        let response = await fetch(url);
        let data = await response.json();

        if (data.responseStatus === 200) {
            output.innerText = data.responseData.translatedText;
        } else {
            output.innerText = "Translation failed. Please try again.";
        }

    } catch (error) {
        output.innerText = "Unable to connect. Check your internet connection.";
    }
}

function copyText() {
    let text = document.getElementById("outputText").innerText;

    if (text === "Translation will appear here..." ||
        text === "Translating...") {
        alert("Please translate some text first!");
        return;
    }

    navigator.clipboard.writeText(text)
        .then(() => alert("Translation copied successfully!"))
        .catch(() => alert("Unable to copy text."));
}
