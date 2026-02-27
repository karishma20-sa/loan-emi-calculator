const loanAmountInput = document.getElementById("loanAmount");
const interestRateInput = document.getElementById("interestRate");
const loanTenureInput = document.getElementById("loanTenure");
const emiResult = document.getElementById("emiResult");
const tableBody = document.querySelector("#amortizationTable tbody");

function formatNumber(value) {
    return parseFloat(value).toLocaleString("en-IN");
}

function formatCurrency(value) {
    return value.toLocaleString("en-IN", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

function removeCommas(value) {
    return value.replace(/,/g, "");
}

/* Format Loan Amount While Typing */
loanAmountInput.addEventListener("input", function () {
    let raw = removeCommas(this.value);

    if (!isNaN(raw) && raw !== "") {
        this.value = formatNumber(raw);
    }

    calculateEMI();
});

interestRateInput.addEventListener("input", calculateEMI);
loanTenureInput.addEventListener("input", calculateEMI);

function calculateEMI() {

    let P = parseFloat(removeCommas(loanAmountInput.value));
    let annualRate = parseFloat(interestRateInput.value);
    let years = parseFloat(loanTenureInput.value);

    if (!P || !annualRate || !years) {
        emiResult.innerText = "0.00";
        tableBody.innerHTML = "";
        return;
    }

    let r = annualRate / 12 / 100;
    let n = years * 12;

    let emi = (P * r * Math.pow(1 + r, n)) /
              (Math.pow(1 + r, n) - 1);

    emiResult.innerText = formatCurrency(emi);

    generateTable(P, r, n, emi);
}

function generateTable(P, r, n, emi) {

    let balance = P;
    tableBody.innerHTML = "";

    for (let i = 1; i <= n; i++) {

        let interest = balance * r;
        let principal = emi - interest;
        balance -= principal;

        if (balance < 0) balance = 0;

        let row = `
            <tr>
                <td>${i}</td>
                <td>₹ ${formatCurrency(emi)}</td>
                <td>₹ ${formatCurrency(principal)}</td>
                <td>₹ ${formatCurrency(interest)}</td>
                <td>₹ ${formatCurrency(balance)}</td>
            </tr>
        `;

        tableBody.innerHTML += row;
    }
}