function movies(arr) {
    let movies = [];

    for(let command of arr){

        if(command.includes('addMovie')){
            let tokens = command.split('addMovie ');
            let movieName = tokens[1];
            let movieObj = { name: movieName };

            movies.push(movieObj);

        } else if(command.includes('directedBy')){
            let [movieName, directorName] = command.split(' directedBy ');

            let movie = movies.find(movieObj => movieObj.name === movieName);

            if(movie){
                movie.director = directorName;

            }

        } else if(command.includes('onDate')){

            let [movieName, date] = command.split(' onDate ');

            let movie = movies.find(movieObj => movieObj.name === movieName);

            if(movie){
                movie.date = date;
            }

        }
    }

    for(let movieObj of movies){
        if(movieObj.name && movieObj.director && movieObj.date){
            console.log(JSON.stringify(movieObj));
            
        }
    }
}

movies([

'addMovie Fast and Furious',

'addMovie Godfather',

'Inception directedBy Christopher Nolan',

'Godfather directedBy Francis Ford Coppola',

'Godfather onDate 29.07.2018',

'Fast and Furious onDate 30.07.2018',

'Batman onDate 01.08.2018',

'Fast and Furious directedBy Rob Cohen'

]);