function toLower(str) {
    return str.toLowerCase();
}

const text = "ЗЕФИР";
const result = toLower(text);

document.getElementById("result").textContent = text + " = " + result;

