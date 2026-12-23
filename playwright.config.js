const{defineConfig,device, chromium}=require('@playwright/test');
module.exports=defineConfig({
  testDir:'./tests',
  timeout:60000,
  workers:1,
  reporter:[
    ['list'],
    ["html",{open:'never'}],
    ['allure-playwright']
  ],
    use:{
     browserName:'chromium',
     screenshot:'only-on-failure', 

    },
    projects:[{name:'chromium'}],
  
});