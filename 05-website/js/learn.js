'use strict';
const tripForm = document.querySelector('#trip-form');
// Example date is used only if it is not already in the past.
const tripDate = document.querySelector('#trip-date');
tripDate.value = '2027-01-07' >= uaeToday() ? '2027-01-07' : uaeToday();
tripForm.addEventListener('submit', event => {
    event.preventDefault();
    if (!tripForm.reportValidity()) return;
    const data = new FormData(tripForm);
    showDemoResult(tripForm, 'Sample academic trip plan generated', [
        `Sample university / department: ${data.get('trip-university')}`,
        `Theme: ${data.get('trip-theme')}`,
        `Learning objectives: ${data.get('trip-objectives')}`,
        `Group size: ${data.get('trip-size')} students`,
        `Preferred date: ${data.get('trip-date')}`,
        'Proposed itinerary: arrival and safety briefing; guided field observations; group discussion; reflection and departure.',
        'Next steps: confirm learning objectives, transport, access, pricing, supervision and permissions with the university and operator.'
    ], true);
});
