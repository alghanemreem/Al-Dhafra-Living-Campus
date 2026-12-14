'use strict';
const calculator = document.querySelector('#calculator-form');
calculator.querySelector('button[type=submit]').disabled = false;
const priceInput = document.querySelector('#original-price');
const studentsInput = document.querySelector('#students');
const companionsInput = document.querySelector('#companions');
const useEstimate = document.querySelector('#use-estimate');
const reservationForm = document.querySelector('#reservation-form');
let chosenEstimate = null;
const aed = value => 'AED ' + value.toLocaleString('en-AE',{minimumFractionDigits:2,maximumFractionDigits:2});
function getEstimate() {
    if (!calculator.checkValidity()) return null;
    // Use integer fils to prevent floating-point currency rounding errors.
    const price = Math.round(Number(priceInput.value) * 100);
    const students = Number(studentsInput.value);
    const companions = Number(companionsInput.value);
    const original = price * (students + companions);
    const studentTotal = Math.round(price * (1 - STUDENT_DISCOUNT)) * students;
    const companionTotal = Math.round(price * (1 - COMPANION_DISCOUNT)) * companions;
    return {price:price/100, students, companions, original:original/100, studentTotal:studentTotal/100, companionTotal:companionTotal/100, total:(studentTotal+companionTotal)/100, savings:(original-studentTotal-companionTotal)/100};
}
function updateCalculator() {
    const estimate = getEstimate();
    useEstimate.disabled = !estimate;
    document.querySelector('#calc-status').textContent = estimate ? '' : 'Enter a valid price and group size.';
    for (const [id,key] of Object.entries({'original-total':'original','student-total':'studentTotal','companion-total':'companionTotal','discount-total':'total'})) {
        document.querySelector('#'+id).textContent = estimate ? aed(estimate[key]) : '—';
    }
    document.querySelector('#savings-total').textContent = estimate ? 'You save ' + aed(estimate.savings) : '—';
    return estimate;
}
function clearSelection() {
    chosenEstimate = null;
    document.querySelector('#reservation-estimate').textContent = 'Choose an estimate using the calculator above.';
    reservationForm.querySelector('.form-result').hidden = true;
}
calculator.addEventListener('input', () => { clearSelection(); updateCalculator(); });
calculator.addEventListener('submit', event => {event.preventDefault(); if(calculator.reportValidity()) updateCalculator();});
useEstimate.addEventListener('click', () => {
    chosenEstimate = updateCalculator();
    if (!chosenEstimate) return;
    reservationForm.querySelector('.form-result').hidden = true;
    document.querySelector('#reservation-estimate').textContent = `${chosenEstimate.students} student(s) and ${chosenEstimate.companions} companion(s) · ${aed(chosenEstimate.total)} total · ${aed(chosenEstimate.savings)} saved.`;
    document.querySelector('#reservation').scrollIntoView({behavior:'smooth'});
});
reservationForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!reservationForm.reportValidity()) return;
    if (!chosenEstimate) {
        const result = reservationForm.querySelector('.form-result');
        result.textContent = 'Select “Use this estimate in reservation” in the calculator before continuing.';
        result.hidden = false;
        return;
    }
    const data = new FormData(reservationForm);
    showDemoResult(reservationForm, 'Simulated reservation created', [
        'Proposed Al Mugheirah day experience',
        `Preferred date: ${data.get('reservation-date')} · ${data.get('reservation-time')}`,
        `${chosenEstimate.students} student(s), ${chosenEstimate.companions} companion(s)`,
        `Illustrative group total: ${aed(chosenEstimate.total)}`,
        `Illustrative savings: ${aed(chosenEstimate.savings)}`
    ], true);
});
updateCalculator();
