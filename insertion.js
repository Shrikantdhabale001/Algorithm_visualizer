// ------------------------- AUDIO INITIALIZATION -------------------------
var beep = new Audio('beep3.mp3')             // Beep sound during swaps
var mouseclick = new Audio('Mouseclick.mp3')  // Sound when button is clicked
var done = new Audio('wrong.mp3')             // Sound when sorting is complete

// ------------------------- EVENT LISTENER FOR INSERTION SORT BUTTON -------------------------
const InsertionSortButton = document.querySelector(".InsertionSort");

// When user clicks the Insertion Sort button
InsertionSortButton.addEventListener('click', async function () {
    // Update heading text
    selectText.innerHTML = `Insertion Sort..`;

    // Play mouse click sound
    mouseclick.play();

    // Display the description section
    const description = document.querySelector('#description');
    description.style.display = 'flex';

    // Adjust section height for better visibility
    const section = document.querySelector('#fullbody');
    section.style.height = '184vh';

    // Load algorithm description and code into the UI
    await descriptionText_insertion();

    // Disable controls while sorting
    disableSortingBtn();
    disableSizeSlider();
    disableNewArrayBtn();

    // Start the sorting animation
    await InsertionSort();

    // Re-enable array generation button after sorting is done
    enableNewArrayBtn();
});


// ------------------------- INSERTION SORT DESCRIPTION LOADER -------------------------
async function descriptionText_insertion() {
    const section = document.querySelector('#fullbody');
    section.style.height = `184vh`;

    const description = document.querySelector('#description');
    description.style.display = 'flex';

    // Set Java code of insertion sort in code block
    const code = document.querySelector('#code_java');
    code.innerHTML = `// Java program for implementation of Insertion Sort
public class InsertionSort {
/*Function to sort array using insertion sort*/
void sort(int arr[])
{
    int n = arr.length;
    for (int i = 1; i < n; ++i) {
        int key = arr[i];
        int j = i - 1;

        /* Move elements of arr[0..i-1], that are
        greater than key, to one position ahead
        of their current position */
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];
            j = j - 1;
        }
        arr[j + 1] = key;
    }
}

/* A utility function to print array of size n*/
static void printArray(int arr[])
{
    int n = arr.length;
    for (int i = 0; i < n; ++i)
        System.out.print(arr[i] + " ");

    System.out.println();
}

// Driver method
public static void main(String args[])
{
    int arr[] = { 12, 11, 13, 5, 6 };

    InsertionSort ob = new InsertionSort();
    ob.sort(arr);

    printArray(arr);
}
};
`;

    // Set time complexity explanation
    const time = document.querySelector('#time');
    time.innerHTML = `The worst-case (and average-case) complexity of the insertion sort algorithm is O(n²). Meaning that, in the worst case, the time taken to sort a list is proportional to the square of the number of elements in the list. 
The best-case time complexity of insertion sort algorithm is O(n) time complexity.

Time Complexity: O(N^2)
`;

    // Set space complexity explanation
    const space = document.querySelector('#space');
    space.innerHTML = `The space complexity of insertion sort is <b>O (1)</b>.
It is because, in insertion sort, an extra variable is required for swapping.

Auxiliary Space: O(1)
    `;
}


// ------------------------- INSERTION SORT VISUALIZATION FUNCTION -------------------------
async function InsertionSort() {
    const element = document.querySelectorAll('.bar');  // Select all visual array bars

    element[0].style.background = 'cyan';  // Highlight the first bar

    for (let i = 1; i < element.length; i++) {
        let j = i - 1;
        let p = element[i].style.height;  // Store the current bar's height
        element[i].style.background = 'rgb(250, 5, 54)'; // Mark the current key bar in red
        await waitforme(delay); // Delay for visualization

        // Move all elements greater than 'key' to one position ahead
        while (j >= 0 && (parseInt(element[j].style.height) > parseInt(p))) {
            element[j].style.background = 'rgb(9, 102, 2)'; // Mark compared bar in greenish
            element[j + 1].style.height = element[j].style.height; // Shift the height visually
            j--;
            beep.play(); // Play beep during movement
            await waitforme(delay); // Delay for visual clarity

            // Color all compared bars
            for (let k = i; k >= 0; k--) {
                element[k].style.background = 'rgb(3, 252, 11)'; // Green bars for elements in place
            }
        }

        element[j + 1].style.height = p; // Place key in correct position
        element[i].style.background = 'rgb(3, 252, 11)'; // Mark it as sorted
    }

    // Sorting complete message
    selectText.innerHTML = `Sorting Complete!`;
    done.play(); // Play completion sound
}
