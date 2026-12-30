const vehicleType = document.getElementById("vehicle-type");
const vehicleModel = document.getElementById("vehicle-model");

vehicleType.addEventListener("change", function () {

    const selectedType = vehicleType.value;

    vehicleModel.innerHTML =
        '<option value="">Select Vehicle Model</option>';

    if (vehicleModels[selectedType]) {

        vehicleModels[selectedType].forEach(function (model) {

            const option = document.createElement("option");

            option.value = model;
            option.textContent = model;

            vehicleModel.appendChild(option);
        });

    }

});

const quoteForm = document.getElementById("quote-form");

quoteForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const value = Number(
        document.getElementById("vehicle-value").value
    );

    const plan = document.getElementById("insurance-plan").value;

    const duration = Number(
        document.getElementById("policy-duration").value
    );

    const covers = Array.from(
        document.querySelectorAll(
            'input[type="checkbox"]:checked'
        )
    ).map(function (checkbox) {
        return checkbox.value;
    });

    const premium = calculatePremium(
        value, plan, duration, covers
    );

    document.getElementById("premium-amount").textContent =
        "₹" + premium.toLocaleString("en-IN");

    document.getElementById("quote-result").hidden = false;

});