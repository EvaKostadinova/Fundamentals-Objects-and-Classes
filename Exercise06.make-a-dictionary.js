function makeDictionary(jsonArr) {
    let dictionary = {};

    for (let jsonString of jsonArr) {
        let termObj = JSON.parse(jsonString); // парсираме JSON стринга
        let term = Object.keys(termObj)[0];
        let definition = Object.values(termObj)[0];

        // ако съществува, замества старата дефиниция
        dictionary[term] = definition;
    }

    // сортиране по азбучен ред на ключовете
    let sortedTerms = Object.keys(dictionary).sort((a, b) => a.localeCompare(b));

    // отпечатване в желания формат
    for (let term of sortedTerms) {
        console.log(`Term: ${term} => Definition: ${dictionary[term]}`);
    }
}

makeDictionary();