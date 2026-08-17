const uploadForm = document.getElementById("uploadForm");

uploadForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const file = document.getElementById("clipFile").files[0];

    const character =
        document.getElementById("character").value;

    const anime =
        document.getElementById("anime").value;

    const quality =
        document.getElementById("quality").value;

    const fps =
        document.getElementById("fps").value;


    if (!file) {
        alert("Please select a video.");
        return;
    }


    alert(
        "Clip information received!\n\n" +
        "Character: " + character + "\n" +
        "Anime: " + anime + "\n" +
        "Quality: " + quality + "\n" +
        "FPS: " + fps
    );

});
const clipFile = document.getElementById("clipFile");
const videoPreview = document.getElementById("videoPreview");

clipFile.addEventListener("change", function () {

    const file = clipFile.files[0];

    if (!file) {
        videoPreview.style.display = "none";
        return;
    }

    const videoURL = URL.createObjectURL(file);

    videoPreview.src = videoURL;
    videoPreview.style.display = "block";
});