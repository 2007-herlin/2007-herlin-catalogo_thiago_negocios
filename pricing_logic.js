/**
 * Precision Pricing Engine
 * Specialized business logic for weight-based price calculations.
 * 
 * Rules:
 * - Base price is always per 1 Kg.
 * - Supports inputs in 'kg' (default) or 'g'.
 * - 1 kg = 1000 g.
 * - Rounds final currency to 2 decimal places.
 */

const PricingEngine = {
    /**
     * Calculates the final price.
     * 
     * @param {number} pricePerKg - Base price of the product (per 1 kg).
     * @param {number} inputWeight - The weight amount entered (e.g., 0.5, 600).
     * @param {string} unit - The unit of the input weight: 'kg' or 'g'.
     * @returns {object} { finalPrice, weightInKg, formattedPrice }
     */
    calculate: function (pricePerKg, inputWeight, unit = 'kg') {
        // 1. Validate Inputs
        if (inputWeight <= 0) {
            console.warn("PricingEngine: Weight must be > 0. Received:", inputWeight);
            return { finalPrice: 0, weightInKg: 0, formattedPrice: "0.00" };
        }
        if (pricePerKg < 0) {
            console.warn("PricingEngine: Price cannot be negative. Received:", pricePerKg);
            return { finalPrice: 0, weightInKg: 0, formattedPrice: "0.00" };
        }

        // 2. Normalize to Kilograms
        let weightInKg = parseFloat(inputWeight);

        if (unit.toLowerCase() === 'g' || unit.toLowerCase() === 'gramos') {
            weightInKg = weightInKg / 1000;
        }

        // 3. Handle Floating Point Precision (e.g. 0.1 + 0.2 != 0.3)
        // Round weight to 4 decimal places to avoid tiny errors before price calc
        weightInKg = Math.round(weightInKg * 10000) / 10000;

        // 4. Calculate Raw Price
        const rawPrice = pricePerKg * weightInKg;

        // 5. Final Rounding (Financial Standard: 2 decimals)
        // Using Number.EPSILON to ensure correct rounding of 1.005 -> 1.01
        const finalPrice = Math.round((rawPrice + Number.EPSILON) * 100) / 100;

        return {
            finalPrice: finalPrice,
            weightInKg: weightInKg,
            formattedPrice: finalPrice.toFixed(2)
        };
    },

    /**
     * Helper to format weight for display.
     * e.g. 0.5 kg -> "500 g" or "0.5 kg" based on preference?
     * For now, returns clean kg string.
     */
    formatWeight: function (kg) {
        return kg % 1 === 0 ? `${kg} un` : `${kg} kg`;
    }
};

// Examples of usage (internal test):
// PricingEngine.calculate(10.00, 1, 'kg');   // { finalPrice: 10.00, weightInKg: 1 }
// PricingEngine.calculate(20.00, 0.5, 'kg'); // { finalPrice: 10.00, weightInKg: 0.5 }
// PricingEngine.calculate(20.00, 600, 'g');  // { finalPrice: 12.00, weightInKg: 0.6 }
