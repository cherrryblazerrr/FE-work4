const addButton = document.getElementById('add-button');
const increaseButton = document.getElementById('increase-button');
const decreaseButton = document.getElementById('decrease-button');
const deleteButton = document.getElementById('remove-button');

const editedImage = document.getElementById('edited-image');
const imageSource = document.getElementById('image-source');

const defaultImageParams = {
    width: "30em",
    height: "auto"
}

addButton.addEventListener('click', () => {
    editedImage.src = imageSource.value;
});

increaseButton.addEventListener('click', () => {
    let currentWidth = editedImage.width;
    currentWidth += 50;
    editedImage.style.width = currentWidth + 'px';
});

decreaseButton.addEventListener('click', () => {
    let currentWidth = editedImage.width;
    currentWidth -= 50;
    currentWidth = Math.max(currentWidth, 100);
    editedImage.style.width = currentWidth + 'px';
});

deleteButton.addEventListener('click', () => {
    editedImage.src = "img/cropped_photo.jpg";
    editedImage.style.width = defaultImageParams.width;
    editedImage.style.height = defaultImageParams.height;
});