var screen = document.getElementById("screen");

function add(val) {
    if (screen.value == "0") {
        screen.value = val;
    } else {
        screen.value += val;
    }
}

function clearAll() {
    screen.value = "0";
}

function del() {
    screen.value = screen.value.slice(0, -1);
    if (screen.value == "") {
        screen.value = "0";
    }
}

function calc() {
    try {
        screen.value = eval(screen.value);
    } catch {
        screen.value = "Error";
    }
}

document.addEventListener("keydown", function(e) {
    if ((e.key >= "0" && e.key <= "9") || e.key == "+" || e.key == "-" || e.key == "*" || e.key == "/" || e.key == "." || e.key == "%") {
        add(e.key);
    } else if (e.key == "Enter" || e.key == "=") {
        e.preventDefault();
        calc();
    } else if (e.key == "Escape") {
        clearAll();
    } else if (e.key == "Backspace") {
        del();
    }
});