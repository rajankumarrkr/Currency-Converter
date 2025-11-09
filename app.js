const BASE_URL = "https://api.frankfurter.app/latest";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("button");
const msg = document.querySelector(".msg");
for(let select of dropdowns){
    for(let currCode in countryList){
        let newOption=document.createElement("option");
        newOption.innerText=currCode;
        newOption.value=currCode;
        if(select.name==="from" && currCode==="USD"){
            newOption.selected="selected";
        }else{ if(select.name==="to" && currCode==="INR"){
            newOption.selected="selected";
        }

    }
        select.append(newOption);
   
    }

select.addEventListener("change",(evt)=>{
    updateFlag(evt.target);
})
}

const updateFlag=(element)=>{
    let currCode=element.value;
    let countryCode = countryList[currCode].toLowerCase();

    let newSrc=`https://flagcdn.com/16x12/${countryCode}.png`
    let img=element.parentElement.querySelector("img");
    img.src=newSrc;
}

btn.addEventListener("click", async (evt) => {
    evt.preventDefault();
    
    // Disable the button and show loading state
    const originalBtnText = btn.innerText;
    btn.disabled = true;
    btn.innerText = "Converting...";
    
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if (amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
    }
    
    const fromCurr = document.querySelector(".from select").value;
    const toCurr = document.querySelector(".to select").value;
    
    try {
        msg.innerText = "Fetching latest exchange rates...";
        
        // Add a timeout to ensure minimum loading time for better UX
        const [response] = await Promise.all([
            fetch(`${BASE_URL}?from=${fromCurr}&to=${toCurr}&amount=${amtVal}`),
            new Promise(resolve => setTimeout(resolve, 500)) // Minimum 500ms delay
        ]);
        
        const data = await response.json();
        
        if (response.ok) {
            const rate = data.rates[toCurr];
            const formattedRate = new Intl.NumberFormat('en-US', { 
                style: 'decimal',
                minimumFractionDigits: 2,
                maximumFractionDigits: 2 
            }).format(rate);
            msg.innerText = `${amtVal} ${fromCurr} = ${formattedRate} ${toCurr}`;
        } else {
            throw new Error('Conversion failed');
        }
    } catch (error) {
        msg.innerText = "An error occurred while converting. Please try again.";
        console.error("Conversion error:", error);
    } finally {
        // Re-enable the button and restore original text
        btn.disabled = false;
        btn.innerText = originalBtnText;
    }
});