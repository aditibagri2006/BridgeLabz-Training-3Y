// Q8. Movie Ticket Booking System (Inheritance + Prototype Chain)

class MovieTicket {
    constructor(movieName, seatNo, price) {
        this.movieName = movieName;
        this.seatNo = seatNo;
        this.price = price;
    }
}

// Add printTicket() to MovieTicket's prototype.
MovieTicket.prototype.printTicket = function () {
    console.log("----- MOVIE TICKET -----");
    console.log(`Movie: ${this.movieName}`);
    console.log(`Seat: ${this.seatNo}`);
    console.log(`Ticket Price: Rs. ${this.price}`);
};

class OnlineTicket extends MovieTicket {
    constructor(movieName, seatNo, price, convenienceFee) {
        super(movieName, seatNo, price);
        this.convenienceFee = convenienceFee;
    }

    getTotalAmount() {
        return this.price + this.convenienceFee;
    }
}

const onlineTicket1 = new OnlineTicket("The Adventure", "A10", 250, 30);
const onlineTicket2 = new OnlineTicket("The Adventure", "A11", 250, 30);

onlineTicket1.printTicket();
console.log("Convenience Fee: Rs.", onlineTicket1.convenienceFee);
console.log("Total Amount: Rs.", onlineTicket1.getTotalAmount());

console.log("\\nSecond ticket:");
onlineTicket2.printTicket();
console.log("Total Amount: Rs.", onlineTicket2.getTotalAmount());

console.log(
    "Prototype chain check:",
    MovieTicket.prototype.isPrototypeOf(onlineTicket1)
); // true: OnlineTicket inherits from MovieTicket.
