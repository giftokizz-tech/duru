let sentence = ["hello", "my", "name", "is", "gifto"]
let greetEl = document.getElementById("greet-el")

for (let i = 0; i < sentence.length; i += 1) {
    greetEl.textContent += sentence[i] + "  "
    
}