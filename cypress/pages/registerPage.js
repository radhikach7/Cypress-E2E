//const cypress = require("cypress")

export class registerPage{
//https://naveenautomationlabs.com/opencart/index.php?route=account/register

weblocators={

firstName:'#input-firstname',
lastName:'#input-lastname',
email:'#input-email',
telephone:'input#input-telephone',
password:'input[name="password"]',
passwordConfirm:'#input-confirm',
//newsLetter:'input[value="1"]',
policyCheckbox: 'input[type="checkbox"]',
continue :'.btn.btn-primary'
}
openURL(){
cy.visit(Cypress.env('URL'))

}
enterfirstName(FName){
cy.get(this.weblocators.firstName).type(FName)
}
enterLastName(LName){
cy.get(this.weblocators.lastName).type(LName)
}
enterEmailID(emailId){
cy.get(this.weblocators.email).type(emailId)
}
enterPhoneNo(telephone){

    cy.get(this.weblocators.telephone).type(telephone)
}
enterPassword(passWord){
cy.get(this.weblocators.password).type(passWord)
cy.get(this.weblocators.passwordConfirm).type(passWord)
}

selectPolicyCheckBox(){
cy.get(this.weblocators.policyCheckbox).check()
}

clickOnContinueBtn(){
cy.get(this.weblocators.continue).click()
}
}