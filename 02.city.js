function city(object) {
    let keys = Object.keys(object);

    for(let key of keys){
        let value = object[key];

        console.log(`${key} -> ${value}`);
        
    }

}

city({

name: "Plovdiv",

area: 389,

population: 1162358,

country: "Bulgaria",

postCode: "4000"

});