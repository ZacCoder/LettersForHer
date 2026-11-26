
document.addEventListener("DOMContentLoaded", () => {

    const home = document.getElementById("home");
    const collection = document.getElementById("collection");
    const readingArea = document.getElementById("readingArea");

    const startButton = document.getElementById("startButton");
    const backButton = document.getElementById("backButton");

    const previousButton = document.getElementById("previousButton");
    const nextButton = document.getElementById("nextButton");
    const letterCounter = document.getElementById("letterCounter");

    const secretLetter = document.getElementById("secretLetter");

    const letterButtons = document.querySelectorAll("[data-letter]");
    const letters = document.querySelectorAll(".letter");

    const mainLetterIds = [
        "letter1",
        "letter2",
        "letter3"
    ];

    const allLetterIds = [
        "letter1",
        "letter2",
        "letter3",
        "letter4"
    ];

    let currentLetterIndex = 0;

    // Read previously opened letters from browser storage.
    let openedLetters = JSON.parse(
        localStorage.getItem("lettersForHerOpened") || "[]"
    );

    // Show the final letter if all three letters were already opened.
    checkFinalLetter();


    // OPEN COLLECTION
    startButton.addEventListener("click", () => {

        home.classList.add("hidden");
        collection.classList.remove("hidden");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // OPEN LETTER BUTTONS
    letterButtons.forEach(button => {

        button.addEventListener("click", () => {

            const letterId = button.dataset.letter;

            openLetter(letterId);

        });

    });


    // OPEN A LETTER
    function openLetter(letterId) {

        const index = allLetterIds.indexOf(letterId);

        if (index === -1) {
            return;
        }

        // The final letter can only be opened after all three.
        if (letterId === "letter4" && !allMainLettersOpened()) {
            return;
        }

        currentLetterIndex = index;

        collection.classList.add("hidden");
        readingArea.classList.remove("hidden");

        letters.forEach(letter => {
            letter.classList.add("hidden");
        });

        const selectedLetter = document.getElementById(letterId);

        if (selectedLetter) {
            selectedLetter.classList.remove("hidden");
        }

        // Save progress for the three main letters.
        if (mainLetterIds.includes(letterId)) {

            if (!openedLetters.includes(letterId)) {
                openedLetters.push(letterId);
            }

            localStorage.setItem(
                "lettersForHerOpened",
                JSON.stringify(openedLetters)
            );

        }

        checkFinalLetter();
        updateNavigation();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // BACK TO COLLECTION
    backButton.addEventListener("click", () => {

        readingArea.classList.add("hidden");
        collection.classList.remove("hidden");

        window.scrollTo({
            top: collection.offsetTop,
            behavior: "smooth"
        });

    });


    // PREVIOUS LETTER
    previousButton.addEventListener("click", () => {

        if (currentLetterIndex > 0) {

            const previousLetterId =
                allLetterIds[currentLetterIndex - 1];

            openLetter(previousLetterId);

        }

    });


    // NEXT LETTER
    nextButton.addEventListener("click", () => {

        if (currentLetterIndex < allLetterIds.length - 1) {

            const nextLetterId =
                allLetterIds[currentLetterIndex + 1];

            // Don't allow the final letter before unlocking.
            if (nextLetterId === "letter4" && !allMainLettersOpened()) {
                return;
            }

            openLetter(nextLetterId);

        }

    });


    // CHECK IF ALL THREE MAIN LETTERS HAVE BEEN OPENED
    function allMainLettersOpened() {

        return mainLetterIds.every(letterId =>
            openedLetters.includes(letterId)
        );

    }


    // REVEAL FINAL LETTER
    function checkFinalLetter() {

        if (allMainLettersOpened()) {

            secretLetter.classList.remove("hidden");

        }

    }


    // UPDATE PREVIOUS / NEXT BUTTONS
    function updateNavigation() {

        const totalLetters = allMainLettersOpened() ? 4 : 3;

        letterCounter.textContent =
            String(currentLetterIndex + 1).padStart(2, "0") +
            " / " +
            String(totalLetters).padStart(2, "0");

        previousButton.disabled = currentLetterIndex === 0;

        nextButton.disabled =
            currentLetterIndex >= totalLetters - 1;

    }

});
