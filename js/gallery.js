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
const loadingArea = document.querySelector(".loading-area");

loadingArea.innerHTML =
    `
        <svg width="24" height="24" viewBox="0 0 120 120">
            <circle class="loading-circle" cx="60" cy="60" r="50" />
        </svg>

        <svg width="24" height="24" viewBox="0 0 120 120">
            <circle class="loading-circle" cx="60" cy="60" r="50" />
        </svg>

        <svg width="24" height="24" viewBox="0 0 120 120">
            <circle class="loading-circle" cx="60" cy="60" r="50" />
        </svg>
    `


const loadingBubbles = document.querySelectorAll(".loading-circle");

const loadingTl = gsap.timeline({paused: true});

loadingTl.to(loadingBubbles, {
    fill: "#f0f8ff",
    scale: 1.02,
    stagger: 0.1,
    repeat: -1,
    yoyo: true,
    duration: 0.1
   

})

async function createCollage(imgCount, folderName, imgName, imgContainer){
    
    let html = "";
    loadingTl.restart()
    
    for(let i = 1; i <= imgCount ; i++){

        if (!imgContainer) return;

    html+= `
        <img class="gallery-img" id = "img-${i}" src="../media/${folderName}/${imgName} (${i}).jpeg">

    `
    }


    imgContainer.innerHTML = html;

    //const images = document.querySelectorAll(".gallery-img");

    // GOOGLE CODE

        const images = Array.from(imgContainer.querySelectorAll(".gallery-img"));

        // 2. Create a Promise for every image that resolves when it finishes loading (or fails)
        const imagePromises = images.map(img => {
            return new Promise((resolve) => {
                if (img.complete) {
                    resolve(); // Already cached/loaded
                } else {
                    img.addEventListener("load", resolve, { once: true });
                    img.addEventListener("error", resolve, { once: true }); // Prevents 1 broken image from hanging the whole collage
                }
            });
        });

        // 3. Pause here until ALL images are completely loaded
        await Promise.all(imagePromises);

        // 4. Reveal the images smoothly and attach hover animations

        loadingTl.pause()
        //loadingArea.textContent = ""
        
        loadingArea.style.display = "none"

        gsap.to(imgContainer, {
            opacity: 1,
            duration: 0.2,
            
        });
    
    // END OF GOOGLE CODE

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

