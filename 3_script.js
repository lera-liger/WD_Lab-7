function xor(a, b) {
    return (a || b) && !(a && b);
}

const a = true;
const b = false;

document.getElementById("result").textContent =
    a + " XOR " + b + " = " + xor(a, b);
