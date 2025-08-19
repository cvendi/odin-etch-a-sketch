
const grid = document.getElementById('grid-container');
let size = 16 * 16;

grid.style.width = (Math.floor(Math.sqrt(size)) * 50) + 'px'; // Not even sure why this needs to be here for resizing to work properly

let createGrid = (size) => {
    for (let i = 0; i < size; i++) {

        const colors = ['red', 'green', 'blue', 'yellow', 'purple', 'orange'];
        const square = document.createElement('div');

        square.classList.add('grid-item');

        let gridSize = parseInt(grid.style.width, 10);
        let squareSize = parseInt(square.style.width, 10);

        square.style.width = `${Math.floor(gridSize / Math.sqrt(size))}px`;
        square.style.height = `${Math.floor(gridSize / Math.sqrt(size))}px`;

        grid.style.width = (Math.floor(Math.sqrt(size)) * squareSize) + 'px'; 

        // console.log(`Grid size: ${grid.style.width}`);
        // console.log(`Square size: ${square.style.width} x ${square.style.height}`);

        square.addEventListener('mouseover', () => {
            square.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        });

        grid.appendChild(square);
    };
};

const resetButton = document.getElementById('resetButton');
resetButton.addEventListener('click', () => {
    size = prompt("Squares per side (1-100):", "16");
    if (size < 1 || size > 100) {
        alert("Please enter a number between 1 and 100.");
        return;
    }
    grid.innerHTML = ''; // Clear the grid

    createGrid(size * size);
});

createGrid(size);