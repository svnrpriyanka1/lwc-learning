import { LightningElement } from 'lwc';

export default class TestComp extends LightningElement {
    chosenStyle;
    age;

    handleAgeChange(event) 
    {
        this.age = event.target.value;
    }
    handleEligibilityCheck(event) {
        if (this.age > 18) {
            this.chosenStyle = 'myDiv';
            this.age = null;
            console.log('Age is greater than 18');
        }
    else
    {
        this.chosenStyle = 'myDiv1';
        this.age = null;
        console.log('Age is less than 18');
    }
}
}