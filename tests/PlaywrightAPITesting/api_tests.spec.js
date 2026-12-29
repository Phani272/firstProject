const { test, expect } = require('@playwright/test');

test('API GET Request', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users/2');
    expect(response.status()).toBe(200); //toBe is used to compare the expected value with the actual value
    const responseBody = await response.json();
    console.log(responseBody);

    console.log(responseBody.data.first_name);
})

test.only('API POST Request', async ({ request }) => {

    const response = await request.post('https://reqres.in/api/users', {

        data: {
            "name": "morpheus",
            "job": "leader"
        }
    })
    expect(response.status()).toBe(201);
    const responseBody = await response.json();
    console.log(responseBody);

});

test('API PUT Request', async ({ request }) => {

    const response = await request.put('https://reqres.in/api/users/2', {  
        data: {
            "name": "morpheus",
            "job": "zion resident"  
        }
    })
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);

    });

test('API PATCH Request', async ({ request }) => {

    const response = await request.patch('https://reqres.in/api/users/2', {
        data: {
            
            "job": "zion resident"
        }
    })
    expect(response.status()).toBe(200);
    const responseBody = await response.json();
    console.log(responseBody);
});

test('API DELETE Request', async ({ request }) => {

    const response = await request.delete('https://reqres.in/api/users/2');
    expect(response.status()).toBe(204);
    console.log("User deleted successfully");
});
