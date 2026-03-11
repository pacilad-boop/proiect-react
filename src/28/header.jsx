// JSX
// JS + XML ( JS + HTML in acelasi fisier )

import { HelloText } from "./hello-text";

export function addTwoNumbers(a, b) {
    return a + b;
}   

export function Header({userName}) {
    
    function buna() {
        console.log('buna ziua' + userName);    
    }   
    const userNameUpdated = userName + '!!!';
    return <HelloText userName={userNameUpdated} />;

}