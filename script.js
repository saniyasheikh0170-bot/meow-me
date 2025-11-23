document.addEventListener('DOMContentLoaded', () => {
    // --- Passcode Logic Variables ---
    const CORRECT_CODE = "170925"; // <-- CHANGE THIS (e.g., 0214 for Feb 14)
    let currentInput = "";
    const maxCodeLength = 6;

    // --- DOM Elements ---
    const passcodeScreen = document.getElementById('passcode-screen');
    const proposalScreen = document.getElementById('proposal-screen');
    const finalScreen = document.getElementById('final-screen');
    const displayCode = document.getElementById('display-code');
    const keypadButtons = document.querySelectorAll('.keypad-btn[data-value]');
    const enterBtn = document.getElementById('enter-btn');
    const clearBtn = document.getElementById('clear-btn');
    
    const envelopeWrapper = document.getElementById('envelope-wrapper');
    const envelopeFlap = document.getElementById('envelope-flap');
    const messageContent = document.getElementById('message-content');
    const actionBtns = document.querySelectorAll('.action-btn');

    // --- Passcode Functionality ---
    const updateDisplay = () => {
        const maskedInput = currentInput.padEnd(maxCodeLength, '_').split('').join(' ');
        displayCode.textContent = maskedInput;
    };

    keypadButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentInput.length < maxCodeLength) {
                currentInput += button.dataset.value;
                updateDisplay();
            }
        });
    });

    clearBtn.addEventListener('click', () => {
        currentInput = "";
        updateDisplay();
    });

    enterBtn.addEventListener('click', () => {
        if (currentInput === CORRECT_CODE) {
            // Success! Transition to the proposal screen
            passcodeScreen.classList.remove('active');
            proposalScreen.classList.add('active');
        } else {
            alert("Incorrect code. Think of our special date!");
            currentInput = "";
            updateDisplay();
        }
    });

    // --- Proposal/Envelope Functionality ---

    // Handle envelope click to open the flap and reveal the letter
    envelopeWrapper.addEventListener('click', () => {
        // Prevent opening if already open
        if (messageContent.classList.contains('hidden')) {
            envelopeFlap.classList.add('envelope-flap-open');
            // Use a slight delay to allow the flap animation to play before showing the content
            setTimeout(() => {
                messageContent.classList.remove('hidden');
                // Scroll down to the message content immediately
                messageContent.scrollTop = 0; 
            }, 500); 
        }
    });

    // Handle Yes/Of Course button clicks (both lead to the final screen)
    actionBtns.forEach(button => {
        button.addEventListener('click', () => {
            // Transition to the final confirmation screen
            proposalScreen.classList.remove('active');
            finalScreen.classList.add('active');
        });
    });

    // Initial display update
    updateDisplay();
});