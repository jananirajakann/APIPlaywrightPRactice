import { test, expect,request, type APIRequestContext } from '@playwright/test';

let reqContext2: APIRequestContext;
test.beforeAll(async () => {
   reqContext2 = await request.newContext({
    baseURL: 'https://restful-booker.herokuapp.com',
    extraHTTPHeaders  : {
    'Accept': 'application/json'
  }
  });
  
  const response = await reqContext2.get("/booking");
  console.log(await response.text());
  expect(response.ok()).toBeTruthy();
});





//Method1:create a new context and make a get call using fixture request

test("x-api-get-call", async ({ request }) => {
  const response = await request.get("https://restful-booker.herokuapp.com/booking",{headers: {
    'Accept': 'application/json'
  }});
  console.log(await response.text());
  expect(response.ok()).toBeTruthy();
});


//Method 2:create a new context and make a get call using newContext method
test("x-api-get-call-2", async () => {
const reqContext = await request.newContext({
  baseURL: 'https://restful-booker.herokuapp.com',
  extraHTTPHeaders: {
    'Accept': 'application/json'
  }
});
const response = await reqContext.get("/booking");
console.log(await response.text());
expect(response.ok()).toBeTruthy();
  });




//Method 3: create a new context in beforeAll and make a get call using that context
test("x-api-get-call-3", async () => {
    const response = await reqContext2.get("/booking"); 
  console.log(await response.text());
  expect(response.ok()).toBeTruthy();
  });
//Method 4: create a new context in config file and make a get call using that context
  //fourth way is used in config file to set the baseURL and then we can use the request fixture to make the get call
  test("x-api-get-call-4", async ({ request }) => {
    const response = await request.get("/booking");
    console.log(await response.text());
    expect(response.ok()).toBeTruthy();
  });


  test("x-api-get-call-5 - path parameter", async ({ request }) => {
    const response = await request.get("/booking/1");
    console.log(await response.text());
    expect(response.ok()).toBeTruthy();
  });

  test("x-api-get-call-6 - query parameter", async ({ request }) => {
    const response = await request.get("/booking", {
      params: {
        firstname: "Jim",
        lastname: "Brown"
      }
    });
    console.log(await response.text());
    expect(response.ok()).toBeTruthy();
    expect(response.status()).toBe(200);
  });
