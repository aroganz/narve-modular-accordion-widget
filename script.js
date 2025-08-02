document.addEventListener('DOMContentLoaded', () => {
    const leftDiv = document.getElementById('leftDiv');
    const accordionButtons = document.querySelectorAll('.accordion-button');

    // Map tab names to image URLs
    const imageMap = {
        "Home Interiors": "https://narvemodular.com/wp-content/uploads/2025/07/home-interiors-slide.jpg",
        "Office Interiors": "https://narvemodular.com/wp-content/uploads/2025/07/office-interiors-slide.jpg",
        "School Interiors": "https://narvemodular.com/wp-content/uploads/2025/07/school-interiors-slide.jpg",
        "Commercial Interiors": "https://narvemodular.com/wp-content/uploads/2025/07/commercial-interiors-slide.jpg"
    };

    let currentActiveButton = null; // To keep track of the currently active button

    // Function to activate a tab
    const activateTab = (button) => {
        const tabName = button.getAttribute('data-image-key');
        const imageUrl = imageMap[tabName];
        const content = button.nextElementSibling; // Get the accordion-content div

        if (imageUrl) {
            // Update background image
            leftDiv.style.backgroundImage = `url('${imageUrl}')`;
            // The leftDiv is now always visible, so no 'show-left-div' class needed

            // Deactivate previously active button and its content
            if (currentActiveButton && currentActiveButton !== button) {
                currentActiveButton.classList.remove('active');
                currentActiveButton.nextElementSibling.style.maxHeight = 0; // Collapse previous content
                currentActiveButton.nextElementSibling.style.padding = '0 15px'; // Reset padding
            }

            // Activate current button
            button.classList.add('active');
            currentActiveButton = button;

            // Expand content
            if (content) {
                content.style.maxHeight = content.scrollHeight + 'px'; // Set max-height to content's actual height
                content.style.padding = '15px'; // Add padding when expanded
            }
        } else {
            console.warn(`No image found for tab: ${tabName}`);
        }
    };

    // Function to deactivate the current tab (for double-click)
    const deactivateCurrentTab = () => {
        if (currentActiveButton) {
            // No need to remove 'show-left-div' as leftDiv is always present
            currentActiveButton.classList.remove('active');
            const content = currentActiveButton.nextElementSibling;
            if (content) {
                content.style.maxHeight = 0;
                content.style.padding = '0 15px';
            }
            currentActiveButton = null;
            // Optionally, you could set a default image when no tab is active
            // leftDiv.style.backgroundImage = 'none';
        }
    };

    // Event Listeners for each button
    accordionButtons.forEach(button => {
        button.addEventListener('click', () => {
            // If the clicked button is already active, deactivate it
            if (button === currentActiveButton) {
                deactivateCurrentTab();
            } else {
                // Otherwise, activate the clicked button
                activateTab(button);
            }
        });
    });

    // Load the first image and activate the first tab by default
    if (accordionButtons.length > 0) {
        activateTab(accordionButtons[0]);
    }
});