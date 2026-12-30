function calculatePremium(value, plan, duration, covers) {

    const rates = {
        basic: 0.02,
        standard: 0.03,
        premium: 0.05
    };

    const addonRates = {
        "zero-dep": 0.005,
        "engine": 0.004,
        "roadside": 0.002,
        "theft": 0.003
    };

    let basePremium = value * rates[plan];

    let addonCost = 0;

    covers.forEach(function (cover) {
        addonCost += value * addonRates[cover];
    });

    let totalPremium = (basePremium + addonCost) * duration;

    return Math.round(totalPremium);
}