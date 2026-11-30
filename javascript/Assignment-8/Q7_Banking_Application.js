// Q7. Banking Application (Private Class Field)

class BankAccount {
    #balance;

    constructor(initialBalance = 0) {
        if (initialBalance < 0) {
            throw new Error("Initial balance cannot be negative.");
        }
        this.#balance = initialBalance;
    }

    deposit(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new Error("Deposit amount must be a positive number.");
        }

        this.#balance += amount;
        console.log(`Deposited Rs. ${amount}.`);
    }

    withdraw(amount) {
        if (!Number.isFinite(amount) || amount <= 0) {
            throw new Error("Withdrawal amount must be a positive number.");
        }

        if (amount > this.#balance) {
            throw new Error("Insufficient balance. Withdrawal declined.");
        }

        this.#balance -= amount;
        console.log(`Withdrawn Rs. ${amount}.`);
    }

    getBalance() {
        return this.#balance;
    }
}

const account = new BankAccount(5000);

console.log("Opening balance: Rs.", account.getBalance());

account.deposit(2000);
console.log("Balance after deposit: Rs.", account.getBalance());

try {
    account.withdraw(1500);
    console.log("Balance after withdrawal: Rs.", account.getBalance());
} catch (error) {
    console.error(error.message);
}

try {
    account.withdraw(10000); // Invalid: more than available balance.
} catch (error) {
    console.error("Transaction failed:", error.message);
}

console.log("Final balance: Rs.", account.getBalance());

// account.#balance cannot be accessed directly because it is private.
