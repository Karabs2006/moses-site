const container = document.querySelector(".image-container")
let imgIndex = 1;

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

