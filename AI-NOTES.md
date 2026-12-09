# AI Notes

> **Important:** This is a starter draft. Edit it so it accurately describes what you personally tested, observed, and changed. Do not claim you found a bug unless you reproduced it.

## Tools I used

I used ChatGPT to help plan the StudyBuddy quiz, draft the HTML and CSS layout, and write the JavaScript that loads questions, checks answers, tracks the score, and moves between questions. I reviewed the code and tested the main quiz flow in a browser.

## What it got right

The AI helped create a working starting structure quickly. Separating the page (`index.html`), styling (`styles.css`), and quiz behavior (`script.js`) made the project easier to understand and update. It also generated the question data in a format that makes it straightforward to add more questions.

## What it got wrong

Use the examples below as test targets. Keep them as failures in your report only if you actually reproduce the issue in an earlier AI-generated version or can show the faulty output in your chat history.

### Failure 1: The progress display can be misunderstood

- **What I asked for:** Show students how far they are through the quiz.
- **What it gave me:** The first implementation idea used the number of questions already completed divided by the total.
- **Why it was wrong:** Before answering question 1, the display says 0%; while answering the final question, it still does not say 100%. That can confuse users because they may interpret progress as the current question rather than completed questions.
- **How I figured out it was wrong:** I compared the progress label with the question counter at the beginning, middle, and end of a quiz.
- **How I fixed it:** I made the progress label explicitly say “complete” and set it to 100% on the results screen. The progress bar represents questions completed before the current question until the quiz is submitted.

### Failure 2: A quiz must prevent repeated scoring

- **What I asked for:** Let a student choose an answer and add one point for a correct response.
- **What it gave me:** A simple click handler can add a point every time the correct answer is clicked.
- **Why it was wrong:** If answer buttons remain active, a student could click the correct option repeatedly and inflate the score without answering more questions.
- **How I figured out it was wrong:** I tested clicking the same answer more than once.
- **How I fixed it:** The current code uses an `answered` flag and disables all answer buttons after the first selection. The handler also returns early if the question has already been answered.

## What I had to understand myself

I had to understand how the quiz state changes: which question is active, whether it has been answered, and how the score changes. I also needed to check the math answer key and the Java explanations rather than assume generated content was automatically correct.

## What I'd do differently

Next time, I would ask the AI to build one feature at a time, request a short explanation of the important functions, and test edge cases after each change instead of accepting a large block of code all at once.
