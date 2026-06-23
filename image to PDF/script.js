let imageInp=document.getElementById('imageinp');
let btn=document.getElementById('convertBtn');
let previewImg=document.getElementById('previewImg');

let imagedata='';

imageInp.addEventListener('change',function(){
    let file=imageInp.files[0];
    let reader=new FileReader();
    reader.readAsDataURL(file);


    
    reader.onload=()=>{
        imagedata=reader.result;
        previewImg.src=imagedata;
        previewImg.style.display='block'
    };

});

btn.addEventListener('click',function(){
    if(!imagedata){
        alert('please Select The File');
        return;
    };
    let {jsPDF}=window.jspdf;
    let pdf=new jsPDF();


    pdf.addImage(imagedata,'JPEG',10,10,180,160);
    pdf.save('image.pdf');
})