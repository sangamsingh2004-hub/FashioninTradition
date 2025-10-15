// Star Rating Functionality
const stars = document.querySelectorAll('.star');
const ratingText = document.getElementById('ratingText');
let selectedRating = 0;

const ratingMessages = {
    1: 'Poor - We\'re sorry to hear about your experience',
    2: 'Fair - Thank you for your honest feedback',
    3: 'Good - We\'re glad you had a decent experience',
    4: 'Very Good - We\'re pleased you enjoyed your saree',
    5: 'Excellent - We\'re thrilled you loved your experience!'
};

stars.forEach((star, index) => {
    star.addEventListener('click', () => {
        selectedRating = index + 1;
        updateStars();
        updateRatingText();
    });

    star.addEventListener('mouseenter', () => {
        highlightStars(index + 1);
    });
});

document.getElementById('starRating').addEventListener('mouseleave', () => {
    updateStars();
});

function highlightStars(rating) {
    stars.forEach((star, index) => {
        if (index < rating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function updateStars() {
    stars.forEach((star, index) => {
        if (index < selectedRating) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

function updateRatingText() {
    if (selectedRating > 0) {
        ratingText.textContent = ratingMessages[selectedRating];
    } else {
        ratingText.textContent = 'Click on a star to rate';
    }
}

// Form Validation and Submission
document.getElementById('feedbackForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    if (selectedRating === 0) {
        alert('Please select a rating before submitting.');
        return;
    }

    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        mobile: document.getElementById('mobile').value,
        rating: selectedRating,
        feedback: document.getElementById('feedback').value
    };

    // Here you would typically send the data to your server
    console.log('Feedback submitted:', formData);
    
    // Show success message (temporary)
    alert('Thank you for your feedback! We appreciate your time and will use your input to improve our products.');
    
    // Reset form
    this.reset();
    selectedRating = 0;
    updateStars();
    updateRatingText();
});

// Input validation
document.getElementById('mobile').addEventListener('input', function(e) {
    // Remove any non-numeric characters
    this.value = this.value.replace(/[^0-9]/g, '');
});
