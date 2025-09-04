let productName = "Stanley cup";
let basePrice = 25.99;
let costPerUnit = 5.25;
let discountRate = 0.15;
let salesTaxRate = 0.07;
let fixedMonthlyCosts = 100;
let discountedPrice = basePrice * (1-discountRate);
let finalPriceWithTax = discountedPrice * (1+salesTaxRate);
let profitPerUnit = finalPriceWithTax - costPerUnit;
let breakEvenUnits = Math.ceil(fixedMonthlyCosts/profitPerUnit);
let isProfitablePerUnit = profitPerUnit>0;

console.log("The product's name is: " + productName + ".");
console.log("The discounted price before tax is " + discountedPrice + ".");
console.log("The final price with tax is " + finalPriceWithTax + ".");
console.log("The profit per unit is " + profitPerUnit + ".");
console.log("The break-even is " + breakEvenUnits + ".");
console.log("It is " + isProfitablePerUnit + " that the product is profitable per unit.");