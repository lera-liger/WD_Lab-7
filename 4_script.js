function hasKey(obj, key) {
    return key in obj;
}

const user = { Имя: "Лера", Возраст: 19 };
const key = "Возраст";

document.getElementById("result").textContent =
    key + " in object = " + hasKey(user, key);
