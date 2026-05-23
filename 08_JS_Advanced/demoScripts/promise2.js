// Returns a Promise that resolves if the password matches, rejects otherwise.
// The check is delayed by 10 seconds to simulate an async operation (e.g. a server call).
function checkPassword(password) {
    return new Promise((resolve, reject) => {
        console.log("Checking password...");

        setTimeout(() => {
            if (password === "admin123") {
                resolve("Password is correct");
            } else {
                reject("Password is wrong");
            }
        }, 5000); // simulate 10-second network delay
    });
}

// async/await lets us write async code in a synchronous style.
// try/catch/finally mirrors how we handle errors in synchronous code.
async function main() {
    try {
        // await pauses execution here until the Promise settles
        const result = await checkPassword("admin123");
        console.log("Success:");
        console.log(result);
    } catch (error) {
        // reached when the Promise rejects (wrong password)
        console.log("Error:");
        console.log(error);
    } finally {
        // always runs, regardless of success or failure
        console.log("Check complete");
    }
}

main(); // starts the async function — returns immediately, runs in the background
console.log("finished"); // prints BEFORE the password check completes (non-blocking)
