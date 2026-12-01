        
        document.getElementById("rollButton").addEventListener("click", rollDice);
        function rollDice() {
    // Generate two random integers from 1 to 6
    let roll1 = Math.floor(Math.random() * 6) + 1;
    let roll2 = Math.floor(Math.random() * 6) + 1;

    // Update both dice images
    document.getElementById("dice1").src = "Dice_Pics/Dice_" + roll1 + ".png";
    document.getElementById("dice2").src = "Dice_Pics/Dice_" + roll2 + ".png";

    // Calculate and display the sum
    let sum = roll1 + roll2;
    document.getElementById("diceSum").textContent = "Sum of the two dices is " + sum;
        }
        