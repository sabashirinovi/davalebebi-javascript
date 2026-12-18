const loader = document.getElementById('loader');
const characters = document.getElementById('characters');


async function getCharacters(){
    loader.style.display = 'block';

    try{
        const response = await fetch('https://rickandmortyapi.com/api/character');
        const data = await response.json();
        renderCharacters(data.results);
    }
    catch(e){
        console.log('error:',e);
    }
    finally{
         loader.style.display = 'none';
    }
}

function renderCharacters(characterArray){
    characters.innerHTML = '';

    characterArray.forEach(element => {
        
        const charactersHtml = `
         <img src="${element.image}">;
        <h1>${element.name}</h1>
        `
        characters.innerHTML += charactersHtml;
    });
}
getCharacters();