const container = document.querySelector(".image-container")
const galleryContainer = document.querySelector(".gallery-img-container")
let imgIndex = 1;

/*

const totalImages = 96;

for(let i = 1; i <= totalImages ; i++){

    container.innerHTML += `
        <img class="gallery-img" id = "img-${i}" src="../media/artwork_images/image_01 (${i}).jpeg">

    `

}

const images = document.querySelectorAll(".gallery-img");

images.forEach(img => {

    img.addEventListener("mouseenter", ()=>{
        
        gsap.to(img, {
            scaleX: 1.03
        })
    })

    img.addEventListener("mouseleave", ()=>{
        
        gsap.to(img, {
            scaleX: 1
        })
    })
    
});
*/

async function createCollage(imgCount, folderName, imgName, imgContainer){
    
    let html = "";
    
    for(let i = 1; i <= imgCount ; i++){

        if (!imgContainer) return;

    html+= `
        <img class="gallery-img" id = "img-${i}" src="../media/${folderName}/${imgName} (${i}).jpeg" loading="lazy">

    `
    }

    imgContainer.innerHTML = html;

    const images = document.querySelectorAll(".gallery-img");

    images.forEach(img => {

        img.addEventListener("mouseenter", ()=>{
            
            gsap.to(img, {
                scaleX: 1.03
            })
        })

        img.addEventListener("mouseleave", ()=>{
            
            gsap.to(img, {
                scaleX: 1
            })
        })
        
    });

}

createCollage(28,"gallery_images", "gallery_img", galleryContainer);
createCollage(96, "artwork_images", "image", container)

