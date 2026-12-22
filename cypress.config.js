const {defineConfig}=require('cypress');
module.exports=defineConfig({e2e:{baseUrl:process.env.BASE_URL||'http://localhost:3000',specPattern:'cypress/e2e/**/*.cy.js',supportFile:false},video:false,screenshotOnRunFailure:true});
