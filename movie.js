// 1. Movie List Storage
let movies = [
    { name: "Dude" },
    { name: "Kantara" },
    { name: "Titanic" },
    { name: "Jurassic Park" }
];

function userInputMovie(movieName) {
    return movieName; 
}

function isMovieAvailable(movieName) {
    return movies.some(movie => movie.name.toLowerCase() === movieName.toLowerCase());
}

function bookTicket(movieName) {
    if (isMovieAvailable(movieName)) {
        console.log(`Ticket booked successfully for "${movieName}"!`);
    } else {
        console.log(`Movie not available!`);
    }
}

let movieToBook = userInputMovie("Kantara");
bookTicket(movieToBook);

movieToBook = userInputMovie("Dude");
bookTicket(movieToBook);