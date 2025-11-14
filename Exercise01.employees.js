function empoleeys(arr) {
    for(let personName of arr){
        let personObj = {
            name: personName,
            personNumber: personName.length
        };
        
        console.log(`Name: ${personObj.name} -- Personal Number: ${personObj.personNumber}`);
        
    }

}

empoleeys([

'Silas Butler',

'Adnaan Buckley',

'Juan Peterson',

'Brendan Villarreal'

]);