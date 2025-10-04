// Tip Calculator function
let TipCalculator = () => {
  // Get input values from HTML
  let BillAmount = parseFloat(document.querySelector("#Bill-Amount").value);
  let TipPercentage = parseFloat(document.querySelector("#Tip-Percentage").value);
  let People = parseFloat(document.querySelector("#people").value);

  // Validation: Check if BillAmount is valid
  if (isNaN(BillAmount) || BillAmount <= 0) {
    alert("Please Enter a Valid Bill Amount!");
    return;
  }

  // Validation: Check if TipPercentage is valid
  if (isNaN(TipPercentage) || TipPercentage < 0) {
    alert("Tip Percentage Cannot Be Negative!");
    return;
  }

  // Validation: Check if People count is valid
  if (isNaN(People) || People < 1) {
    alert("Number of People Must Be At Least 1!");
    return;
  }

  // Calculate tip amount
  let TipAmount = BillAmount * (TipPercentage / 100);

  // Calculate total amount
  let TotalAmount = BillAmount + TipAmount;

  // Calculate per person amount
  let perPerson = TotalAmount / People;

  // Display result in HTML
  document.querySelector(".result").innerHTML =
    "Tip Amount: ₹" + TipAmount.toFixed(2) +
    "<br>Total Amount: ₹" + TotalAmount.toFixed(2) +
    "<br>Per Person: ₹" + perPerson.toFixed(2);
};
