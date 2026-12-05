let gallery = document.getElementById("gallery");
let selected = null;

function selectImage(img) {
    if (selected != null) {
        selected.classList.remove("selected");
    }

    selected = img;
    selected.classList.add("selected");

    document.getElementById("width").value = img.width;
    document.getElementById("height").value = img.height;

    document.getElementById("border").value =
        parseInt(getComputedStyle(img).borderWidth);

    document.getElementById("alt").value = img.alt;
}

function moveUp() {
    let previous = selected.previousElementSibling;

    if (previous != null) {
        gallery.insertBefore(selected, previous);
    }
}

function moveDown() {
    let next = selected.nextElementSibling;

    if (next != null) {
        gallery.insertBefore(next, selected);
    }
}

function changeImage() {
    let width = document.getElementById("width").value;
    let height = document.getElementById("height").value;
    let border = document.getElementById("border").value;
    let alt = document.getElementById("alt").value;

    if (width <= 0 || height <= 0 ||
        border < 0 || border == "") {
        alert("Введіть правильні розміри");
        return;
    }

    selected.style.width = width + "px";
    selected.style.height = height + "px";
    selected.style.borderWidth = border + "px";
    selected.alt = alt;
}

selectImage(gallery.firstElementChild);