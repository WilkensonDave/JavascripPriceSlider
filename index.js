'use strict'


const inputValue = document.querySelectorAll(".input-value input");
const rangeInputValue = document.querySelectorAll(".range-input input");

const rangeSlider= document.querySelector(".slider-price .btn-price-slider");

let GapAmounnt = 200;


for(let i = 0; i < inputValue.length; i++){
    inputValue[i].addEventListener("input", (e)=>{
        const minp = parseInt(inputValue[0].value);
        const maxp = parseInt(inputValue[1].value);

        const diff = maxp - minp

        if(minp < 0){
            alert("Please enter a value greater than 0.");
            inputValue[0].value = 0
            minp = 0
        }

        if(maxp > 10000){
            alert("Value can not greater than 10000");
            inputValue[1].value = 10000;
            maxp = 10000;
        }
        if(minp > maxp - GapAmounnt ){
            inputValue[0].value = maxp - GapAmounnt;
            minp = maxp - GapAmounnt;
        }
        
        if(minp < 0 ){
            inputValue[0].value = 0
            minp = 0;
        }


        if(diff >= GapAmounnt && maxp < rangeInputValue[1].max){
        if(e.target.className === "min"){
            rangeInputValue[0].value = minp;
            let value1 = rangeInputValue[0].max;
            rangeSlider.style.left = `${(minp / value1) * 100}%`;
        }else{
            rangeInputValue[1].value = maxp;
            let value2 =  rangeInputValue[1].max;
            rangeSlider.style.right = `${100 - (maxp / value2) * 100}%`;
        }
        }
    });


    for(let i = 0; i < rangeInputValue.length; i++){
        rangeInputValue[i].addEventListener("input", (e) =>{
            let minVal = parseInt(rangeInputValue[0].value);
            let maxVal = parseInt(rangeInputValue[1].value);

            let diff = maxVal - minVal;
            if(diff < GapAmounnt){
                if(e.target.className === "min-range"){
                rangeInputValue[0].value = maxVal - GapAmounnt
                }else{
                    rangeInputValue[1].value = minVal + GapAmounnt
                }
            }else{
                inputValue[0].value = minVal;
                inputValue[1].value = maxVal;
                rangeSlider.style.left =  `
                ${(minVal / rangeInputValue[0].max) * 100}%`;

                rangeSlider.style.right = `
                ${100 - (maxVal / rangeInputValue[1].max) * 100}%`;
            }
            
        });
    }
}