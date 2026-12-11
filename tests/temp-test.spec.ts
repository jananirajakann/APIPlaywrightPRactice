import { LoginPage } from '../pages/LoginPage';
//import { CommonUtil } from '../utils/CommonUtil';
import { test } from '../fixtures/common-fixture';

test('Login to HRM',async({page, commonUtil})=>{    
    const loginPage=new LoginPage(page);
   
    //console.log(process.env.BASE_URL);
   // console.log(process.env.USER_NAME);
   // console.log(process.env.PASSWORD);

   // const commonUtil = new CommonUtil();
   //commonUtil.encryptData("admin123");
   const decryptedUserName = commonUtil.decryptData(process.env.USER_NAME as string);
   const decryptedPassword = commonUtil.decryptData(process.env.PASSWORD as string);
  // console.log('Decrypted User Name:', decryptedUserName);
  // console.log('Decrypted Password:', decryptedPassword);


    await loginPage.goToHrmPage();
    await loginPage.loginToHrm(decryptedUserName, decryptedPassword);
});