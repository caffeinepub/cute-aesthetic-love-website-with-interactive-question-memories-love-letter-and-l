# Specification

## Summary
**Goal:** Fix Love Jar quiz progression and scoring/completion behavior, and improve “Our Memories” quote styling and heart icon placement.

**Planned changes:**
- Fix Love Jar progression so “Next Question” advances reliably after any answer selection (including wrong answers), including the bug where Question 1 wrong answer prevents advancing.
- Ensure advancing to the next question resets per-question UI state (selected option styling and feedback) consistently and avoids console errors.
- Update Love Jar fill logic so the jar increases only for correct answers (at most once per question) and reaches 100% only when all questions are answered correctly.
- Show the completion pop-up only when the final question is answered correctly and all questions are correct, with the modal content exactly:
  - `Baby, you got everything correct… and yes, Happy Valentine’s Day. 💕`
  - `I love you so much. 💖`
- Restyle “Our Memories” quote callouts to remove added quotation-mark styling and make layout/spacing cohesive across mobile and desktop.
- Reposition the heart/love symbol in the Memories callout so it is consistently anchored within the layout and does not appear to float awkwardly.

**User-visible outcome:** Users can always move to the next Love Jar question after answering, the jar only fills for correct answers and only shows the specified completion message when all answers are correct, and the Memories quotes display cleanly with a neatly positioned heart icon.
