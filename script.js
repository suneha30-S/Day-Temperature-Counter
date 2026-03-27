let celsius = document.getElementById("celsius");
let fahrenheit = document.getElementById("Fahrenheit");
let kelvin = document.getElementById("Kelvin");

celsius.addEventListener("change", () => {
  let inputValue = celsius.value;
  fahrenheit.value =( (inputValue * 9) / 5 + 32).toFixed(2);
  kelvin.value = (inputValue + 273.15).toFixed(2);
});

kelvin.addEventListener("change", () => {
  let valueInput = kelvin.value;
  celsius.value = (valueInput - 273.15).toFixed(2);
  fahrenheit.value = (((valueInput - 273.15) * 9) / 5 + 32).toFixed(2);
});

fahrenheit.addEventListener("change", () => {
  let mainValue = fahrenheit.value;
 celsius.value = ((mainValue - 32) * 5 / 9).toFixed(2);
  kelvin.value = ((mainValue - 32) * 5 / 9 + 273.15).toFixed(2);
});