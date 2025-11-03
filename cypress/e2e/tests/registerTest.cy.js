import { registerPage } from "../../pages/registerPage"
const registerObj= new registerPage()
import registerData from '../../fixtures/registerData.json'


describe('test automation',()=>{
it('registration flow',()=>{

registerObj.openURL()
registerObj.enterfirstName(registerData.firstName)
registerObj.enterLastName(registerData.lastName)
registerObj.enterEmailID(registerData.email)
registerObj.enterPhoneNo(registerData.telephone)
registerObj.enterPassword(registerData.password)
//registerObj.selectSubscriptionNO()
registerObj.selectPolicyCheckBox()
registerObj.clickOnContinueBtn()


})



})




