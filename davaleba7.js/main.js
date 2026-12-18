const container = document.getElementById('container');
const button = document.getElementById('button');




const request = new  XMLHttpRequest();
request.open('GET','https://randomuser.me/api/');
request.send();


request.addEventListener('load',function(){
    const data = JSON.parse(request.responseText);
    console.log(data);

    const user = data.results[0];

    const html = `  <ul>
                        <img src="${user.picture.large}">
                        <li>${user.name.first} ${user.name.last}</li>
                        <li>${user.location.country}${user.location.city} </li>
                        <li>${user.email}</li>
                        <li>${user.dob.age}</li>
                 </ul>`;

                 container.innerHTML = html ;  
 
});


button.addEventListener('click', function(){
    request.open('GET', 'https://randomuser.me/api/');
    request.send();
});

button.addEventListener('click',function(){
    getUser();
});








