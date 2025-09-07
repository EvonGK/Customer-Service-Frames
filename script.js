// Mapping messages to images
const images = {
    1: "images/image1.jpeg",
    2: "images/image2.jpg",
    3: "images/image3.jpg",
    4: "images/image4.jpg",
    5: "images/image5.jpg",
    6: "images/image6.jpg",
    7: "images/image7.jpg",
    8: "images/image8.jpg",
    9: "images/image9.jpg"
};

// Select elements
const messageSelector = document.getElementById("messageSelector");
const messageDisplay = document.getElementById("messageDisplay");
const displayedImage = document.getElementById("displayedImage");
const downloadButton = document.getElementById("downloadButton");

// Update message and image when a new option is selected
messageSelector.addEventListener("change", function() {
    const selectedValue = messageSelector.value;
    const messageText = messageSelector.options[messageSelector.selectedIndex].text;

    // Update message display
    messageDisplay.textContent = messageText;

    // Update image source
    displayedImage.src = images[selectedValue];
});

// Allow user to download the displayed image
downloadButton.addEventListener("click", function() {
    const imageSrc = displayedImage.src;
    const link = document.createElement("a");
    link.href = imageSrc;
    link.download = imageSrc.split("/").pop();  // Extract file name from path
    link.click();
});
