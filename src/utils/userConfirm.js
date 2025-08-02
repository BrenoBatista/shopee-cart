import readline from 'readline-sync';

async function askYesNo(questionText) {
    while (true){
        const answer = readline.question(`${questionText} (y/n): `).trim().toLowerCase();
        if(answer == "y"){
            return true;
        }else{
            if(answer == "n"){
                return false;
            }else{
                console.log("Invalid answer.\n");
            }
        }
    }
}

export default askYesNo;