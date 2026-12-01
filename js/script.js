
/* ===================================================
   HABIMANA GATERA - PHOTO SWITCHING JAVASCRIPT
   =================================================== */

// List of student photographs
const photos = [
    "assets/images/photo1.jpg",
    "assets/images/photo2.jpg"
];

// Get HTML elements
const studentPhoto = document.getElementById("studentPhoto");

const photoCounter = document.getElementById("photoCounter");

const nextButton = document.getElementById("nextBtn");

const previousButton = document.getElementById("previousBtn");

// Starting image
let currentPhoto = 0;


// Function to display photographs
function showPhoto(index) {

    // Keep the index within the available photo range
    currentPhoto = (index + photos.length) % photos.length;

    // Change the image
    studentPhoto.src = photos[currentPhoto];

    // Update photo number
    photoCounter.textContent =
        `Photo ${currentPhoto + 1} of ${photos.length}`;

}


// Next Image button
nextButton.addEventListener("click", function () {

    showPhoto(currentPhoto + 1);

});


// Previous Image button
previousButton.addEventListener("click", function () {

    showPhoto(currentPhoto - 1);

});


// Click on the photograph to display the next one
studentPhoto.addEventListener("click", function () {

    showPhoto(currentPhoto + 1);

});


// Detect missing photographs
studentPhoto.addEventListener("error", function () {

    console.error(
        `Could not load ${photos[currentPhoto]}. 
        Add your photos using the exact filenames photo1.jpg and photo2.jpg.`
    );

});
