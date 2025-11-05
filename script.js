function showPopup(text, imagePath, videoPath) {
    const popup = document.getElementById("popup");
    const popupText = document.getElementById("popupText");
    const popupImage = document.getElementById("popupImage");
    const popupVideo = document.getElementById("popupVideo");

    // النص
    if (text) {
        popupText.textContent = text;
        popupText.style.display = "block";
    } else {
        popupText.style.display = "none";
    }

    // الصورة
    if (imagePath) {
        popupImage.src = imagePath;
        popupImage.style.display = "block";
    } else {
        popupImage.style.display = "none";
    }

    // الفيديو
    if (videoPath) {
        popupVideo.src = videoPath;
        popupVideo.style.display = "block";
    } else {
        popupVideo.style.display = "none";
        popupVideo.pause();
        popupVideo.currentTime = 0;
    }

    popup.style.display = "block";
    setTimeout(() => {
        popup.style.opacity = 1;
    }, 10);
}

function closePopup() {
    const popup = document.getElementById("popup");
    const popupVideo = document.getElementById("popupVideo");

    popup.style.opacity = 0;
    setTimeout(() => {
        popup.style.display = "none";
        popupVideo.pause();
        popupVideo.currentTime = 0;
    }, 300);
}
