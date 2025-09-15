function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

function lcm(a, b) {
    if (a === 0 || b === 0) return 0;
    return Math.abs(a * b) / gcd(a, b);
}

function calculateLCM() {
    let inputs = document.querySelectorAll('#lcmInputs input');
    let numbers = Array.from(inputs).map(input => parseInt(input.value)).filter(num => !isNaN(num));

    if (numbers.length < 2) {
        document.getElementById('lcmResult').innerHTML = `<div class="result-box">
        Enter at least two numbers. 
        </div>
        <button class="btn btn-success btn-lg-calc" onclick="calculateLCM()">Calculate</button>`;
        // document.getElementById('lcmResult').style.justifyContent = 'space-between';
        return;
    }

    let result = numbers.reduce((a, b) => lcm(a, b));
    document.getElementById('lcmResult').innerHTML = `<div class="result-box">
    <div class="result">LCM: ${result}</div>
    </div>
    <button class="btn btn-success btn-lg-calc" onclick="calculateLCM()">Calculate</button>`;
    // document.getElementById('lcmResult').style.justifyContent = 'space-between';
}

function addInput() {
    let container = document.getElementById("lcmInputs");

    let wrapper = document.createElement('div');
    wrapper.className = 'number-input animated-input';
    wrapper.style.opacity = '0';
    wrapper.style.maxHeight = '0';
    wrapper.style.overflow = 'hidden';

    let input = document.createElement('input');
    input.type = 'number';
    input.placeholder = 'Enter a value';
    input.className = 'form-control mt-4';

    wrapper.appendChild(input);
    container.appendChild(wrapper);

    // Trigger animation
    setTimeout(() => {
        wrapper.style.transition = 'max-height 0.3s ease-out, opacity 0.3s ease-out';
        wrapper.style.maxHeight = '70px';
        wrapper.style.opacity = '1';
    }, 10);
}

function removeNumberInput() {
    const numberInputs = document.querySelectorAll('#lcmInputs .number-input');
    if (numberInputs.length > 2) {
        let lastInput = numberInputs[numberInputs.length - 1];
        lastInput.style.transition = 'max-height 0.3s ease-in, opacity 0.3s ease-in';
        lastInput.style.opacity = '0';
        lastInput.style.maxHeight = '0';
        lastInput.style.overflow = 'hidden';
        setTimeout(() => {
            lastInput.remove();
        }, 300);
    } else {
        alert('At least two numbers are required for LCM.');
    }
}

//////////////////////////// Ratio
function calculateRatio() {
    const inputs = document.querySelectorAll('#lcmInputs input');
    const val1 = parseInt(inputs[0].value);
    const val2 = parseInt(inputs[1].value);

    if (isNaN(val1) || isNaN(val2)) {
        document.querySelector('.ratioResult1').innerText = '-';
        document.querySelector('.ratioResult2').innerText = '-';
        return;
    }

    let divisor = gcd(val1, val2);
    let simplified1 = val1 / divisor;
    let simplified2 = val2 / divisor;

    document.querySelector('.ratioResult1').innerText = simplified1;
    document.querySelector('.ratioResult2').innerText = simplified2;
}


///////////////////// Proportion
function calculateProportion() {
    const a = parseFloat(document.getElementById('prop1').value); // known left
    const c = parseFloat(document.getElementById('prop3').value); // known right left
    const d = parseFloat(document.getElementById('prop4').value); // known right right

    const resultEl = document.querySelector('.ratioResult2');

    if (isNaN(a) || isNaN(c) || isNaN(d)) {
        resultEl.innerText = 'Please enter all values.';
        return;
    }

    if (c === 0) {
        resultEl.innerText = 'Value "c" cannot be 0.';
        return;
    }

    const x = (a * d) / c;

    resultEl.innerText = x % 1 === 0 ? x : x.toFixed(4);  // Show up to 4 decimals
}

///////////////////// Form Converting
function convertForm() {
    const selectedType = document.querySelector('input[name="formtype"]:checked').value;
    const formNumerator = parseInt(document.getElementById("formNumerator").value);
    const formDenominator = parseInt(document.getElementById("formDenominator").value);
    const formSide = parseInt(document.getElementById("formSideNumber").value);
    const resultElement = document.getElementById("formResult");

    if (isNaN(formNumerator) || isNaN(formDenominator) || formDenominator === 0) {
        resultElement.innerText = "Please enter valid numerator and denominator.";
        return;
    }

    let result;

    if (selectedType === "improper") {
        const whole = Math.floor(formNumerator / formDenominator);
        const remainder = formNumerator % formDenominator;
        result = remainder === 0 ? `${whole}` : `${whole} ${remainder}/${formDenominator}`;
    } else if (selectedType === "mixed") {
        if (isNaN(formSide)) {
            resultElement.innerText = "Please enter a valid side number.";
            return;
        }
        const improperNumerator = (formSide * formDenominator) + formNumerator;
        result = `${improperNumerator}/${formDenominator}`;
    } else if (selectedType === "mixedProper") {
        if (isNaN(formSide)) {
            resultElement.innerText = "Please enter a valid side number.";
            return;
        }
        const improperNumerator = (formSide * formDenominator) + formNumerator;
        const whole = Math.floor(improperNumerator / formDenominator);
        const remainder = improperNumerator % formDenominator;
        result = remainder === 0 ? `${whole}` : `${whole} ${remainder}/${formDenominator}`;
    }

    resultElement.innerText = `Result: ${result}`;
}

// Reset dropdown and toggle side input field
document.querySelectorAll('input[name="formtype"]').forEach(input => {
    input.addEventListener('change', () => {
        const labelMap = {
            "improper": "Improper to Proper",
            "mixed": "Mixed to Improper",
            "mixedProper": "Mixed to Proper"
        };

        const labelSpan = document.getElementById("formTypeSelectedLabel");
        labelSpan.textContent = labelMap[input.value];

        // Close dropdown
        document.getElementById("dropdown3").checked = false;

        // Toggle side input
        const sideInput = document.getElementById("formSideInput");
        if (input.value === "mixed" || input.value === "mixedProper") {
            sideInput.style.display = "flex";
        } else {
            sideInput.style.display = "none";
        }
    });
});




document.addEventListener('keydown', function (event) {
    if (event.key === 'Enter') {
        event.preventDefault(); // prevent form submission or default behaviors
        calculateProportion();
    }
});




// Page Transition
// function pageTransition() {
//     let tl = gsap.timeline();

//     tl.to("transition", {
//         duration: 1,
//         scaleY: 1,
//         transformOrigin: "bottom",
//         ease: "power4.inOut",
//     });

//     tl.to("transition", {
//         duration: 1,
//         scaleY: 0,
//         transformOrigin: "top",
//         ease: "power4.inOut",
//         delay: .2,
//     });
// };


// function contentAnimation() {
//     let tl = gsap.timeline();

//     tl.to("h4", {
//         top: 0,
//         duration: 1,
//         delay: .75,
//         ease: "power3.inOut",
//     });

// };

// function delay(n) {
//     n = n || 0;
//     return new Promise((done) => {
//         setTimeout(() => {
//             done();
//         }, n)
//     })
// };

// barba.init({
//     sync: true,
//     transition: [
//         {
//             async leave(data) {
//                 const done = this.async;

//                 pageTransition();
//                 await delay(1000);
//                 done();
//             },

//             async enter(data) {
//                 contentAnimation();
//             },

//             async once(data){
//                 contentAnimation();
//             }
//         },
//     ],
// })