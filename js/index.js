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

    const input = document.createElement('input');
    input.type = 'text';
    input.id = 'favorite-band';
    input.name = 'favorite-band';
    input.required = true;

    const submitButton = document.createElement('button');
    submitButton.type = 'submit';
    submitButton.textContent = 'Submit';
    form.appendChild(label);
    form.appendChild(input);
    form.appendChild(submitButton);
    mainContent.appendChild(form);
    // Add event listener to the form
    form.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent form submission
        const favoriteBand = input.value;
        window.alert('Your favorite band is: ' + favoriteBand);
        form.reset(); // Reset the form
    });
});


