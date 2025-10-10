// Load audio files
var beep = new Audio('beep3.mp3');               // Played during a swap in sorting
var mouseclick = new Audio('Mouseclick.mp3');    // Played when the sort button is clicked
var done = new Audio('wrong.mp3');               // Played after sorting is complete

// Select the Bubble Sort button
const BubbleSortButton = document.querySelector(".BubbleSort");

// Add click event listener to the button
BubbleSortButton.addEventListener('click', async function () {
    mouseclick.play(); // Play click sound

    selectText.innerHTML = `Bubble Sort..`; // Update UI text to show sorting is starting

    const description = document.querySelector('#description');
    description.style.display = 'flex'; // Show the description section

    const section = document.querySelector('#fullbody');
    section.style.height = '184vh'; // Increase height to accommodate visual content

    console.log('Bubble sort'); // Debug log

    disableSortingBtn();     // Disable sorting buttons while sorting is in progress
    disableSizeSlider();     // Disable the array size slider
    disableNewArrayBtn();    // Disable the new array button

    await BubbleSort();      // Call and wait for the Bubble Sort animation to finish

    enableNewArrayBtn();     // Re-enable the new array button after sorting is done
});

// Main Bubble Sort function with animation
async function BubbleSort() {
    const element = document.querySelectorAll('.bar'); // Select all visual bars representing array elements

    for (let i = 0; i < element.length - 1; i++) { // Outer loop: controls how many passes through the array

        for (let j = 0; j < element.length - i - 1; j++) { // Inner loop: compares adjacent elements

            element[j].style.background = 'rgb(250, 5, 54)';      // Highlight current pair in red
            element[j + 1].style.background = 'rgb(250, 5, 54)';

            if (parseInt(element[j].style.height) > parseInt(element[j + 1].style.height)) {
                await waitforme(delay);                            // Pause for animation effect
                swapping(element[j], element[j + 1]);              // Swap bar heights visually
                beep.play();                                       // Play beep sound during swap
            }

            element[j].style.background = 'rgb(245, 212, 24)';     // Revert bars to yellow after comparison
            element[j + 1].style.background = 'rgb(245, 212, 24)';
        }

        element[element.length - 1 - i].style.background = 'rgb(0,255,0)'; // Mark last sorted element in green
    }

    element[0].style.background = 'rgb(0,255,0)'; // Mark the first element as sorted at the end
    done.play();                                 // Play completion sound
    selectText.innerHTML = `Sorting Complete!`;  // Update UI to show sorting is done
}
