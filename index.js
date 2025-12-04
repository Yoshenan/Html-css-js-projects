
function calculateLoan() {
    // Get values
    const loanAmountValue = parseFloat(document.getElementById('loan-amount').value);
    const interestRate = parseFloat(document.getElementById('interest-rate').value);
    const tenureYear = parseFloat(document.getElementById('tenure-year').value);

    // Validate input
    if (isNaN(loanAmountValue) || isNaN(interestRate) || isNaN(tenureYear)) {
        alert("Please fill in all fields correctly!");
        return;
    }

    // Calculate interest and monthly payment
    const totalInterest = (loanAmountValue * (interestRate / 100) * tenureYear);
    const totalPayment = loanAmountValue + totalInterest;
    const monthlyPayment = totalPayment / (tenureYear * 12);

    // Display result
    document.getElementById('payment').innerHTML = 
        `💰 Monthly Payment: RM ${monthlyPayment.toFixed(2)}`;
}
