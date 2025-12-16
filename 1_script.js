function multiply(a, b) {
    return a * b;
}

const a = 3;
const b = 4;

const result = multiply(a, b);

document.getElementById("result").textContent = a + "*" + b + "=" + result;
