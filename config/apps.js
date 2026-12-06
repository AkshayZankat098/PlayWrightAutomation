/* 

Multi-application configuration – SauceDemo, TodoMVC and Restful Booker.
Application URLs – Stores the base URL of each application.
User role management – Stores four SauceDemo user roles.
Credential management – Provides SauceDemo usernames and password.
Credential retrieval – Returns login credentials based on the selected role.

*/


export const apps = {

  saucedemo: { baseURL: 'https://www.saucedemo.com',},
  todomvc: {baseURL: 'https://demo.playwright.dev/todomvc/',},
  Protected_Inventory_URL : {baseURL: 'https://www.saucedemo.com/inventory.html'},
  'restful-booker': {baseURL: 'https://restful-booker.herokuapp.com',},

};

export function getSauceDemoCredentials(role) {

  const users = {
    standard_user: 'standard_user',
    locked_out_user: 'locked_out_user',
    problem_user: 'problem_user',
    performance_glitch_user: 'performance_glitch_user',

};


  return {
    username: users[role],
    password: 'secret_sauce',
  };
  
}
