function storeCatalogue(arr) {
    let products = {};

    for (let entry of arr) {
        let [name, price] = entry.split(' : ');
        price = Number(price);
        products[name] = price;
    }

    let sortedProducts = Object.entries(products).sort((a, b) =>
        a[0].localeCompare(b[0])
    );

    let currentLetter = '';

    for (let [name, price] of sortedProducts) {
        let firstLetter = name[0];

        if (firstLetter !== currentLetter) {
            currentLetter = firstLetter;
            console.log(currentLetter);
        }

        console.log(`  ${name}: ${price}`);
    }
}

storeCatalogue();