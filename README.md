## Movie Ticket Booking System

The Movie Ticket Booking System allows customers to book tickets for movies showing in a cinema. Customers can select a movie, choose the number of tickets, and make a booking. The system keeps track of available seats and calculates the total cost of tickets purchased

## UML Diagram

![Movie System UML](diagram.puml)

## Classes

### Movie Class

Properties:

- title
- price
- availableSeats
- static totalMovies

Methods:

- bookSeat()
- getDetails()
- static getTotalMovies()

### Customer Class

Properties:

- name
- email
- bookedMovies

Methods:

- bookMovie(movie)
- listBookings()

## OOP Principles Used

### Encapsulation

Properties and methods are grouped inside classes.

### Association

Customer interacts with Movie objects to book tickets.

### Static Members

`totalMovies` is a static property shared by all Movie instances.

## Author

Ebiseni Adetokunbo (FE)
