class Movie {
  // Static property to keep track of total movies
  static totalMovies = 0;
  constructor(title, price, availableSeats) {
    this.title = title;
    this.price = price;
    this.availableSeats = availableSeats;

    // increment total movies count whenever a new movie is created
    Movie.totalMovies++;
  }

  // Method to know available Seats for the movie
  bookSeats() {
    if (this.availableSeats > 0) {
      this.availableSeats--;
      console.log(`Seats booked for ${this.title}.`);
    } else {
      console.log(`Not enough seats available for ${this.title}.`);
    }
  }

  // method to get movie details/
  getDetails() {
    return `Title: ${this.title}, Price: $${this.price}, Available Seats: ${this.availableSeats}`;
  }

  // static method to get total movies count
  static getTotalMovies() {
    return Movie.totalMovies;
  }
}

// Customer class to represent a customer who want to book movies
class Customer {
  constructor(name, email) {
    this.name = name;
    this.email = email;
    this.bookedMovies = [];
  }

  // Method to book a movie for the customer
  bookMovies(movie) {
    if (movie.availableSeats > 0) {
      movie.bookSeats();
      this.bookedMovies.push(movie.title);
    } else {
      console.log(`Booking failed for ${movie.title}`);
    }
  }

  listBooking() {
    console.log(`${this.name} booked:, ${this.bookedMovies}`);
  }
}
// Creating movie instances
const movie1 = new Movie("Peaky Blinders", 10, 200);
const movie2 = new Movie("The Godfather", 12, 150);
const movie3 = new Movie("Game of Thrones", 15, 180);
const movie4 = new Movie("The Dark Knight", 8, 220);
const movie5 = new Movie("Ozark", 9, 100);

// Creating customer instances
const customer1 = new Customer("Tkay", "tkay@gmail.com");
const customer2 = new Customer("Zik", "zik@gmail.com");
const customer3 = new Customer("Fade", "fade@gmail.com");

// My testing center to check if the code is working as expected
console.log(movie1.getDetails());
console.log(movie2.getDetails());
console.log(movie3.getDetails());
console.log(movie4.getDetails());

console.log("..........................");
console.log("..........................");
console.log("..........................");
console.log("..........................");

// Booking movies for customers
customer1.bookMovies(movie1);
customer1.bookMovies(movie2);

console.log("..........................");
console.log("..........................");
console.log("..........................");

// List the booked movies for customer1
customer1.listBooking();

console.log("..........................");
console.log("..........................");
console.log("..........................");

// Booking movies for customer2
customer2.bookMovies(movie3);
customer2.bookMovies(movie4);

console.log("..........................");
console.log("..........................");
console.log("..........................");

// List the booked movies for customer2
customer2.listBooking();

console.log("..........................");
console.log("..........................");
console.log("..........................");

// Display total movies count
console.log("Total Movies", Movie.getTotalMovies());
