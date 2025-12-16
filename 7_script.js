function doubleElements(array) {
    let result = [];
    for (let i = 0; i < array.length; i++) {
        result.push(array[i] * 2);
    }
    return result;
}

const arr = [1, 2, 3];

document.getElementById("result").textContent =
    "Результат: " + doubleElements(arr);
