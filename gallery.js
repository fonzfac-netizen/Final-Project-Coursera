const ORIGINAL_TEXT = "Hover over an image below to display here.";
const ORIGINAL_BG = "url('')";

function upDate(previewPic) {
    console.log("upDate triggered!");
    console.log("alt:", previewPic.alt);
    console.log("src:", previewPic.src);

    const imageDiv = document.getElementById("image");

    imageDiv.textContent = previewPic.alt;
    imageDiv.style.backgroundImage = `url('${previewPic.src}')`;

    const img = new Image();

    img.onload = function () {
        const aspectRatio = img.height / img.width;
        const boxWidth = imageDiv.clientWidth;
        const newHeight = boxWidth * aspectRatio;

        imageDiv.style.height = `${newHeight}px`;
        console.log("Image loaded OK. New height:", newHeight);
    };

    img.onerror = function () {
        console.log("Image failed to load (hotlink blocked?). Using default height.");
        imageDiv.style.height = "300px";
    };

    img.src = previewPic.src;
}

function unDo() {
    const imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = ORIGINAL_BG;
    imageDiv.style.height = "300px";
    imageDiv.textContent = ORIGINAL_TEXT;
}

document.addEventListener("DOMContentLoaded", addTabFocus);

function addTabFocus() {
    console.log("addTabFocus triggered!");

    const previews = document.querySelectorAll(".preview");

    for (let i = 0; i < previews.length; i++) {
        const img = previews[i];

        img.setAttribute("tabindex", "0");

        img.addEventListener("focus", function () {
            upDate(img);
        });

        img.addEventListener("blur", function () {
            unDo();
        });
    }
}