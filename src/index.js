const rangevalue = document.querySelector(".slider .price-slider");
const rangeInputvalue = document.querySelectorAll(".range-input input");

let priceGap = 500;

//event listeners for price inputs

const priceInputValue = document.querySelectorAll(".price-field input");

for (let i=0; i< priceInputValue.length; i++){
    priceInputValue[i].addEventListener("input", e =>{
        //get min and max values
        let minprice = parseInt(priceInputValue[0].value);
        let maxprice = parseInt(priceInputValue[1].value);
        let diff = maxprice - minprice

        if (minprice < 0){
            alert("Minimum price cannot be less than 0");
            priceInputValue[0].value = 0;
            minprice = 0
        }

        if(maxprice > 10000){
            alert("Maximum price cannot be greater than 10000");
            priceInputValue[1].value = 10000;
            maxprice = 10000;
        }

        if(minprice > maxprice - priceGap){
            priceInputValue[0].value = maxprice - priceGap;
            minprice = maxprice - priceGap;

            if(minprice < 0) {
                priceInputValue[0].value = 0;
                minprice = 0;
            }
        }

        // Check if the price gap is met and max price is within the range
        if (diff >= priceGap && maxprice <= rangeInputvalue[1].max) {
            if (e.target.className === "min-input") {
                rangeInputvalue[0].value = minprice;
                let value1 = rangeInputvalue[0].max;
                rangevalue.style.left = `${(minprice / value1) * 100}%`;
            }
            else {
                rangeInputvalue[1].value = maxprice;
                let value2 = rangeInputvalue[1].max;
                rangevalue.style.right = `${100 - (maxprice / value2) * 100}%`;
            }
        }
    });

    // Add event listeners to range input elements
    for (let i = 0; i < rangeInputvalue.length; i++) {
        rangeInputvalue[i].addEventListener("input", e => {
            let minVal = parseInt(rangeInputvalue[0].value);
            let maxVal = parseInt(rangeInputvalue[1].value);

            let diff = maxVal - minVal
            
            // Check if the price gap is exceeded
            if (diff < priceGap) {
            
                // Check if the input is the min range input
                if (e.target.className === "min-range") {
                    rangeInputvalue[0].value = maxVal - priceGap;
                }
                else {
                    rangeInputvalue[1].value = minVal + priceGap;
                }
            }
            else {
            
                // Update price inputs and range progress
                priceInputValue[0].value = minVal;
                priceInputValue[1].value = maxVal;
                rangevalue.style.left = `${(minVal / rangeInputvalue[0].max) * 100}%`;
                rangevalue.style.right = `${100 - (maxVal / rangeInputvalue[1].max) * 100}%`;
            }

    });
}
}