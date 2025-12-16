function getLastElement(array) {
    return array[array.length - 1];
}

const arr = [1, 2, 3, 4, 5];

document.getElementById("result").textContent =
    "Последний элемент: " + getLastElement(arr);
