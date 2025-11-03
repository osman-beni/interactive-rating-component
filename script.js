const ratingBtns = document.querySelectorAll(".rating-btn");
const submitBtn = document.getElementById("submitBtn");
const ratingState = document.getElementById("ratingState");
const thankyouState = document.getElementById("thankyouState");
const selectedRatingSpan = document.getElementById("selectedRating");

let selectedRating = null;

ratingBtns.forEach((button) => {
  button.addEventListener("click", () => {
    selectedRating = button.dataset.value;

    ratingBtns.forEach((btn) => btn.classList.remove("selected"));

    button.classList.add("selected");
  });
});

submitBtn.addEventListener("click", () => {
  if (!selectedRating) {
    alert("Please select a rating before submitting!");
    return;
  }

  selectedRatingSpan.textContent = selectedRating;

  ratingState.hidden = true;
  thankyouState.hidden = false;
});
