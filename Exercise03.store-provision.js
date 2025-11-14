function storeProvision(currentStock, orderedProducts) {
    let store = {};

    // Добавяме текущите наличности
    for (let i = 0; i < currentStock.length; i += 2) {
        let product = currentStock[i];
        let quantity = Number(currentStock[i + 1]);
        store[product] = quantity;
    }

    // Добавяме новите доставки
    for (let i = 0; i < orderedProducts.length; i += 2) {
        let product = orderedProducts[i];
        let quantity = Number(orderedProducts[i + 1]);

        if (store.hasOwnProperty(product)) {
            store[product] += quantity;
        } else {
            store[product] = quantity;
        }
    }

    // Принтираме в искания формат
    for (let product in store) {
        console.log(`${product} -> ${store[product]}`);
    }
}

storeProvision();