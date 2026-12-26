(function () {
    const imagePaths = [
        'header/header-background.jpg',
        'header/header-background.jpeg',
        'header/header-background.png'
    ];

    function loadImage(index) {
        if (index >= imagePaths.length) {
            console.warn('Header background image not found (.jpg, .jpeg, or .png).');
            return;
        }

        const path = imagePaths[index];
        const image = new Image();
        image.onload = function () {
            const imageUrl = `url("${path}")`;
            document.documentElement.style.setProperty('--header-background-image', imageUrl);

            const banner = document.querySelector('.app-banner img');
            if (banner) banner.src = path;
        };
        image.onerror = function () {
            loadImage(index + 1);
        };
        image.src = path;
    }

    loadImage(0);
})();
