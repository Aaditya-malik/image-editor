let filterss={
Brightness:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:100
},
Contrast:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:100

},

Saturation:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:100
},
Hue_Rotate:{
    minValue:0,
    value:0,
    maxValue:360,
    unit:"deg",
},
Blur:{
     minValue:0,
    value:0,
    unit:"px",
    maxValue:30,
},
Grayscale:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:0
},
Sepia:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:0
},
Opacity:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:200
},
Invert:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:0
},
}
let imageCanvas=document.querySelector("#imageCanvas") ;
let imageInp=document.querySelector("#image");
const canvasCtx=imageCanvas.getContext("2d");
let filee=null;
let image=null;
let presetss=document.querySelector(".presets");





let filtersContainer = document.querySelector(".filters");

function createFilterElement(name,unit,value,min,max){

        //  let valueLabel = document.createElement("span");
        //  valueLabel.classList.add("sliderValue");

        // valueLabel.innerText = value + unit;         
         
         let h4=document.createElement("h4");
         h4.innerText=name;
         filtersContainer.appendChild(h4);


          let div2=document.createElement("div");
         div2.classList.add("inputField");
         
        
         let inp=document.createElement("input");
        
          inp.setAttribute("type","range");
          inp.setAttribute("min",min);
          inp.setAttribute("max",max);
          inp.setAttribute("value",value);
          
          
          inp.addEventListener("input",(inpp)=>{
           
            filterss[name].value = inp.value;
          //  valueLabel.innerText = inp.value + unit;

            // const percent =(inp.value - inp.min) /(inp.max - inp.min);

            //  valueLabel.style.left =`calc(${percent * 90}% )`;
            applyFilters();
           
          })

         div2.appendChild(inp);
         //div2.appendChild(valueLabel);
        filtersContainer.append(div2);
       // filtersContainer.append(div);

        


// });
}
function creation(){
//object.keys(name), ye jo hai aray mai convert krta hia
 Object.keys(filterss).forEach((key)=>{
createFilterElement(key,filterss[key].unit,filterss[key].value,filterss[key].minValue,filterss[key].maxValue);
     
});
}
creation();

imageInp.addEventListener("change",(event)=>{
 filee=event.target.files[0];//because file can select multiple file together we will get first one
const imageIcon=document.querySelector(".icon-p");
imageIcon.style.display="none";
//console.log(filee);

const img = new Image();
img.src=URL.createObjectURL(filee);

img.onload=()=>{
   image=img;
     // imageCanvas.width=img.width;
     //imageCanvas.height=img.height;ye wala trika hai prr bilkul shi trika ni hai isko use mt krna
     imageCanvas.width = 300;
     imageCanvas.height = 500;

    canvasCtx.drawImage(img,0,0, imageCanvas.width, imageCanvas.height);
}

});

function applyFilters(){
    
    canvasCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height);

    canvasCtx.filter = `
    
    brightness(${filterss.Brightness.value}${filterss.Brightness.unit})

    contrast(${filterss.Contrast.value}${filterss.Contrast.unit})

    saturate(${filterss.Saturation.value}${filterss.Saturation.unit})

    hue-rotate(${filterss.Hue_Rotate.value}${filterss.Hue_Rotate.unit})

    blur(${filterss.Blur.value}${filterss.Blur.unit})

    grayscale(${filterss.Grayscale.value}${filterss.Grayscale.unit})

    sepia(${filterss.Sepia.value}${filterss.Sepia.unit})

    opacity(${filterss.Opacity.value}${filterss.Opacity.unit})

    invert(${filterss.Invert.value}${filterss.Invert.unit})
    
    `;
// console.log(canvasCtx.filter)
    
canvasCtx.drawImage(image,0,0, imageCanvas.width, imageCanvas.height);
}
    


let resetButton=document.querySelector("#reset-button");
resetButton.addEventListener("click",()=>{
     filterss={
Brightness:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:100
},
Contrast:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:100

},

Saturation:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:100
},
Hue_Rotate:{
    minValue:0,
    value:0,
    maxValue:360,
    unit:"deg",
},
Blur:{
     minValue:0,
    value:0,
    unit:"px",
    maxValue:30,
},
Grayscale:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:0
},
Sepia:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:0
},
Opacity:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:200
},
Invert:{
    minValue:0,
    maxValue:200,
    unit:"%",
    value:0
},
}
applyFilters();
filtersContainer.innerHTML="";
creation();



});

let downloadButton=document.querySelector("#download-button");


downloadButton.addEventListener("click",()=>{
    const link=document.createElement("a");
    link.download="edited-image.png";
    link.href=imageCanvas.toDataURL();
    link.click();
})

const presets = {

    Original:{
        Brightness:100,
        Contrast:100,
        Saturation:100,
        Hue_Rotate:0,
        Blur:0,
        Grayscale:0,
        Sepia:0,
        Opacity:100,
        Invert:0
    },

    Vintage:{
        Brightness:110,
        Contrast:120,
        Saturation:80,
        Hue_Rotate:5,
        Blur:1,
        Grayscale:10,
        Sepia:40,
        Opacity:100,
        Invert:0
    },

    Old_School:{
        Brightness:95,
        Contrast:130,
        Saturation:70,
        Hue_Rotate:-10,
        Blur:0,
        Grayscale:25,
        Sepia:35,
        Opacity:100,
        Invert:0
    },

    Black_White:{
        Brightness:100,
        Contrast:140,
        Saturation:0,
        Hue_Rotate:0,
        Blur:0,
        Grayscale:100,
        Sepia:0,
        Opacity:100,
        Invert:0
    },

    Cool_Blue:{
        Brightness:105,
        Contrast:110,
        Saturation:120,
        Hue_Rotate:25,
        Blur:0,
        Grayscale:0,
        Sepia:0,
        Opacity:100,
        Invert:0
    },

    Warm_Sunset:{
        Brightness:115,
        Contrast:110,
        Saturation:130,
        Hue_Rotate:-15,
        Blur:0,
        Grayscale:0,
        Sepia:20,
        Opacity:100,
        Invert:0
    },

    Dreamy:{
        Brightness:120,
        Contrast:90,
        Saturation:110,
        Hue_Rotate:10,
        Blur:3,
        Grayscale:0,
        Sepia:10,
        Opacity:95,
        Invert:0
    },

    Dark_Moody:{
        Brightness:75,
        Contrast:140,
        Saturation:85,
        Hue_Rotate:0,
        Blur:0,
        Grayscale:15,
        Sepia:10,
        Opacity:100,
        Invert:0
    },

    Cyberpunk:{
        Brightness:110,
        Contrast:150,
        Saturation:160,
        Hue_Rotate:40,
        Blur:0,
        Grayscale:0,
        Sepia:0,
        Opacity:100,
        Invert:0
    },

    Horror:{
        Brightness:70,
        Contrast:160,
        Saturation:60,
        Hue_Rotate:-20,
        Blur:1,
        Grayscale:20,
        Sepia:0,
        Opacity:100,
        Invert:10
    }

};


Object.keys(presets).forEach((keey)=>{

   let button=document.createElement("button");

   button.classList.add("btn");

   button.innerText=keey;

   presetss.appendChild(button);

   button.addEventListener("click",()=>{

      let preset = presets[keey];

      let filterString = `
      
      brightness(${preset.Brightness}%)

      contrast(${preset.Contrast}%)

      saturate(${preset.Saturation}%)

      hue-rotate(${preset.Hue_Rotate}deg)

      blur(${preset.Blur}px)

      grayscale(${preset.Grayscale}%)

      sepia(${preset.Sepia}%)

      opacity(${preset.Opacity}%)

      invert(${preset.Invert}%)

      `;

      canvasCtx.clearRect(0,0,imageCanvas.width,imageCanvas.height);

      canvasCtx.filter = filterString;

      canvasCtx.drawImage( image,0,0,imageCanvas.width,imageCanvas.height);

   });

});

