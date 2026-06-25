const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); 
app.use(express.json());

// Hardcoded pricing rules based on the assignment criteria
const PRICING_RULES = {
    "75028": 1499,
    "10001": 1699,
    "90210": 1799
};

app.post('/api/estimate-price', (req, res) => {
    const { zipCode, productId } = req.body;
    
    if (!zipCode) {
        return res.status(400).json({ error: "ZIP code is required" });
    }

    // Default base price if ZIP isn't matched in our engine
    let calculatedPrice = 1500; 

    if (PRICING_RULES[zipCode]) {
        calculatedPrice = PRICING_RULES[zipCode];
    }

    return res.json({
        productId: productId,
        zipCode: zipCode,
        price: `$${calculatedPrice.toLocaleString()}`
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server successfully running on port ${PORT}`));