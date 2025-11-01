const getData = url => {
    fetch(url)
    .then(response => response.json())
    .then(response => {
        console.log(response);
        return sendData('https://jsonplaceholder.typicode.com/posts', response)
    })
    .catch(error => console.log(error))
}

const sendData = (url, mes) => {
    fetch(url, {
        method: 'POST',
        body: JSON.stringify({
            mes
        }),
        headers: {
            'Content-type': 'application/json; charset=UTF-8',
        },
    })
    .then((response) => response.json())
    .then((json) => console.log(json))
    .catch(error => console.log(error))
}

getData('https://jsonplaceholder.typicode.com/posts/1')
