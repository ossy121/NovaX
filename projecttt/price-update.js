// Script to calculate new JD prices
const usdToJd = 0.75; // Approximate exchange rate
const products = [
    { name: "NovaX Silk Blend Blazer", oldPrice: 349.99, oldOrig: 429.99, category: "premium" },
    { name: "NovaX Cashmere Turtleneck", oldPrice: 289.99, oldOrig: 359.99, category: "premium" },
    { name: "NovaX Italian Leather Jacket", oldPrice: 599.99, oldOrig: 749.99, category: "premium" },
    { name: "NovaX Organic Cotton Dress Shirt", oldPrice: 89.99, oldOrig: 119.99, category: "standard" },
    { name: "NovaX Merino Wool Sweater", oldPrice: 149.99, oldOrig: 189.99, category: "standard" },
    { name: "NovaX Linen Summer Trousers", oldPrice: 119.99, oldOrig: 149.99, category: "standard" },
    { name: "NovaX Cotton Poplin Oxford Shirt", oldPrice: 59.99, oldOrig: 79.99, category: "budget" },
    { name: "NovaX Essential Crew Tee", oldPrice: 34.99, oldOrig: 44.99, category: "budget" },
    { name: "NovaX Stretch Chino Pants", oldPrice: 79.99, oldOrig: 99.99, category: "standard" },
    { name: "NovaX Wool Blend Overcoat", oldPrice: 449.99, oldOrig: 549.99, category: "premium" },
    { name: "NovaX Silk Pocket Square Set", oldPrice: 49.99, oldOrig: 69.99, category: "budget" },
    { name: "NovaX Leather Belt Collection", oldPrice: 69.99, oldOrig: 89.99, category: "standard" }
];

products.forEach(p => {
    const newPrice = Math.round(p.oldPrice * usdToJd * 100) / 100;
    const newOrig = Math.round(p.oldOrig * usdToJd * 100) / 100;
    console.log(`${p.name}: $${p.oldPrice} -> ${newPrice} JD, $${p.oldOrig} -> ${newOrig} JD`);
});