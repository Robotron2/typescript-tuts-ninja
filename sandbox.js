var myName = "Theo";
console.log(myName);
var inputs = document.querySelectorAll("input");
inputs.forEach(function (input) {
    console.log(input);
});
var calcCircumference = function (diameter) {
    return diameter * Math.PI;
};
console.log(calcCircumference(2));
