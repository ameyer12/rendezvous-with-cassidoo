/* Given n lanterns and batteries with different lifetimes in minutes, return the maximum number of whole minutes you can keep all the lanterns lit at once. Each lantern needs one battery; you can swap batteries instantly between lanterns, and any unused charge remains available. */

function maxLitTime(n, batteries) {
    if(n > batteries.length || batteries.length < 1){
        return 0;
    }

    let sortedBatteries = batteries.sort((a, b) => b - a);
    let totalCharge = batteries.reduce((a, b) => a + b)
    let i = 0;

    while(batteries[i] > totalCharge / n){
        totalCharge -= batteries[i];
        n--;
        i++;
    }

    return Math.floor(totalCharge / n);
}


console.log(maxLitTime(2, [3, 3, 3]));
console.log(maxLitTime(3, [10, 10, 3, 5]));
console.log(maxLitTime(2, [100, 1, 1]));
console.log(maxLitTime(3, [100, 100]));
