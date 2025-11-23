const current = document.getElementById("current");
const textArea = document.getElementById("message");
const maxCountElement = document.getElementById("max");
const counter = document.querySelector(".counter");
const maxCount = Number(maxCountElement.textContent);

textArea.addEventListener("input", () => {
    let wordCount = textArea.value.length;
    current.textContent = wordCount;
     if (wordCount == maxCount) {
        textArea.classList.add("error");
        counter.classList.add("error");
    } else {
        textArea.classList.remove("error");
        counter.classList.remove("error");
    }
});
