// Instructions
// You are working as a developer for a local café that needs a system to track
// customer orders. The café serves drinks and pastries, each of which are stored in
// their own array.
// Your task is to use the .length property to track the number of items in the
// café’s order system dynamically.

// Tasks
// Task 1: Create the Order System
// Create two arrays:
// ● The drinks array stores three drink orders (e.g., “Latte”, “Tea”, “Espresso”).
// ● The pastry array stores three pastry orders (e.g., “Croissant”, “Muffin”,
// “Bagel”).

// Task 2: Log the number of drinks and number of pastries by using .length on each
// row.

// Task 3: Access Orders Using Bracket Notation
// Use bracket notation to log a specific drink and a specific pastry using
// hardcoded numbers. For example, you might want to log the first drink and last
// pastry. Do this for three combinations.

// Task 4: Access Orders Dynamically with Variables

// Task 5: Write a loop that logs all the items in the drink category, ensuring the loop
// dynamically adjusts to the number of items using .length.

// Task 6: Add a New Order & Track Length
// 1
// Suppose a new order has been placed: a customer ordered a flat white. Add “flat
// white” to the drinks category dynamically. Log the updated number of drinks after
// the addition.
// Declare two variables and use them with bracket notation to log the selected order
// dynamically.

// Task 1
let drinks = ["Latte", "Tea", "Espresso"]
let pastries = ["Croissant", "Muffin", "Bagel"]

// Task 2
console.log("Number of Drinks: " + drinks.length + "\n" + "Number of Pastries: " + pastries.length)

// Task 3
console.log("Drink + Pastry Combo 1: " + drinks[0] + ", " + pastries[2])
console.log("Drink + Pastry Combo 2: " + drinks[1] + ", " + pastries[1])
console.log("Drink + Pastry Combo 3: " + drinks[2] + ", " + pastries[0])

// Task 4
let drinkChoice = 0
let pastryChoice = 0

console.log("Drink + Pastry Combo 4: " + drinks[drinkChoice] + ", " + pastries[pastryChoice])

// Task 5
for (let i = 0; i < drinks.length; i++) {
    console.log(drinks[i])
}

// Task 6
drinks.push("Flat White")
console.log("Number of Current Drinks: " + drinks.length)

drinkChoice = 3
pastryChoice = 1

console.log("Drink + Pastry Combo 5: " + drinks[drinkChoice] + ", " + pastries[pastryChoice])


