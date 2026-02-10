const C =2.9978*10**8

function calculateRelativisticEnergy(){
    let velocity =parseFloat(document.getElementById("input-velocity").value);
    let mass = parseFloat(document.getElementById("input-mass").value);
    let energy = (mass*C**2)/Math.sqrt(1/1-(velocity**2/C**2));
    
    let output = `The Kinetic Energy is ${energy}`;
        document.getElementById("result").innerText = output;
}

