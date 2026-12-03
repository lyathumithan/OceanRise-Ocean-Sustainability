// Get all cards
const cards = document.querySelectorAll('.card');

// Track selected cards
let selectedCount = 0;
let impactScore = 0;

// Add click event to each card
cards.forEach(function(card) {
    card.addEventListener('click', function() {

        // Toggle selected class
        if (card.classList.contains('selected')) {
            // Deselect card
            card.classList.remove('selected');
            selectedCount--;
            impactScore -= parseInt(card.getAttribute('data-impact'));
        } else {
            // Select card
            card.classList.add('selected');
            selectedCount++;
            impactScore += parseInt(card.getAttribute('data-impact'));
        }

        // Update display
        document.getElementById('selectedCount').textContent = selectedCount;
        document.getElementById('impactScore').textContent = impactScore;

        // Update impact level
        updateImpactLevel(impactScore);

        // Change background based on impact level
        changeBackground(impactScore);
    });
});

// Impact level function
function updateImpactLevel(score) {
    let level = '';
    if (score === 0) {
        level = 'None yet - select an action';
    } else if (score <= 4) {
        level = 'Low Impact';
    } else if (score <= 9) {
        level = 'Medium Impact';
    } else {
        level = 'High Impact';
    }
    document.getElementById('impactLevel').textContent = level;
}

// Change background based on impact level
function changeBackground(score) {
    const body = document.getElementById('aisBody');
    if (score === 0) {
        body.style.backgroundImage = "url('images/bg.jpg')";
    } else if (score <= 4) {
        body.style.backgroundImage = "url('images/ocean.jpg')";
    } else if (score <= 9) {
        body.style.backgroundImage = "url('images/coral.jpg')";
    } else {
        body.style.backgroundImage = "url('images/fish.jpg')";
    }
}