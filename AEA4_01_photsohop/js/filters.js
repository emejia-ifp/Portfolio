const filterFunctions = {
    blur: value => `blur(${value / 5}px)`,
    grayscale: value => `grayscale(${value * 2}%)`,
    shadow: value => `drop-shadow(${value / 5}px ${value / 5}px ${value / 10}px #000)`,
    sepia: value => `sepia(${value * 2}%)`,
    brightness: value => `brightness(${100 + value}%)`,
    contrast: value => `contrast(${value * 4}%)`,
    hue: value => `hue-rotate(${value * 1.8}deg)`,
    invert: value => `invert(${value * 2}%)`,
    saturate: value => `saturate(${value * 4}%)`,
    opacity: value => `opacity(${value}%)`
};

document.querySelectorAll('.fruta').forEach(card => {
    const image = card.querySelector('.imagen');
    const input = card.querySelector('input[type="range"]');
    const createFilter = input && filterFunctions[input.dataset.filter];

    if (!image || !input || !createFilter) {
        console.error('Cada tarjeta debe tener una imagen y un slider con un filtro válido.');
        return;
    }

    const updateFilter = () => {
        image.style.filter = createFilter(Number(input.value));
    };

    input.addEventListener('input', updateFilter);
    updateFilter();
});
