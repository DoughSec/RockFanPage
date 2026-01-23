// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    // Cache elements using getElementById
    const mainTitle = document.getElementById('main-title');
    const subtitle = document.getElementById('subtitle');
    const mainContent = document.getElementById('main-content');

    //select all description elements and change the font style to italic
    const descriptions = document.querySelectorAll('.description');
    descriptions.forEach(desc => {
        desc.style.fontStyle = 'italic';
    });

    // Array of genres matching the band order
    const genres = [
        "Alternative Rock", //Linkin Park
        "Hard/Alternative Rock", //Shinedown
        "Punk Rock", //One Ok Rock
        "Metalcore/Hard Rock", //I Prevail
        "Rock"//Skillet
    ];

    // Get all band info sections
    const bandInfoSections = document.querySelectorAll('.band-info');

    // Loop through each band info section and add genre
    bandInfoSections.forEach((bandInfo, index) => {
        // Create the genre paragraph element
        const genreParagraph = document.createElement('p');
        genreParagraph.className = 'genre';
        genreParagraph.textContent = 'Genre: ' + genres[index];

        // Insert after the h2 element
        const h2 = bandInfo.querySelector('h2');
        h2.insertAdjacentElement('afterend', genreParagraph);
    });

    //Make a form using DOM manipulation to submit favorite band
    const form = document.createElement('form');
    form.id = 'favorite-band-form';
    const label = document.createElement('label');
    label.for = 'favorite-band';
    label.textContent = 'Enter your favorite band(no judgements): ';
    label.placeholder = 'Your favorite band';

    // Create input element and set attributes
    const input = document.createElement('input');
    input.type = 'text';
    input.id = 'favorite-band';
    input.name = 'favorite-band';
    input.required = true;
    input.placeholder = 'Your favorite band';

    // Create error message element
    const errorMessage = document.createElement('span');
    errorMessage.style.color = 'red';
    errorMessage.style.marginLeft = '10px';
    errorMessage.style.display = 'none';

    // Create submit button
    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.textContent = 'Submit';

    // Use DocumentFragment to build form elements efficiently
    const fragment = document.createDocumentFragment();
    fragment.appendChild(label);
    fragment.appendChild(input);
    fragment.appendChild(errorMessage);
    fragment.appendChild(submitButton);
    form.appendChild(fragment);
    mainContent.appendChild(form);

    // Use firstChild to style the first child of the form (the label)
    form.firstChild.style.fontWeight = 'bold';

    // Event-based validation on input
    input.addEventListener('input', () => {
        // Simple validation: at least 2 characters
        if (input.value.trim().length < 2) {
            errorMessage.textContent = 'Must be at least 2 characters';
            errorMessage.style.display = 'inline';
        } else {
            errorMessage.style.display = 'none';
        }
    });

    // Add event listener to the form
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent form submission
        const favoriteBand = input.value;
        window.alert('Your favorite band is: ' + favoriteBand);
        window.console.log('Favorite Band Submitted: ' + favoriteBand);
        form.reset(); // Reset the form
        errorMessage.style.display = 'none';
    });
});


