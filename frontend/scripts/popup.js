
function openPopup(id) {
    const popup = document.getElementById(id);

    if (popup) {
        popup.showModal();
    }
}

function closePopup(id) {
    const popup = document.getElementById(id);

    if (popup) {
        popup.close();
    }
}

document.querySelectorAll('.document-popup').forEach(popup => {

    popup.addEventListener('click', (event) => {

        if (event.target === popup) {
            popup.close();
        }

    });

});
