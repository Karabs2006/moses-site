const header = document.querySelector("header");
const footer = document.querySelector("footer");
const head = document.querySelector("head");


head.innerHTML += 
`<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&display=swap" rel="stylesheet">

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet">
`

header.innerHTML = 
`<nav>
    <ul>
        <a href="">Artwork</a>
    </ul>
    <ul>
        <a href="">Gallery</a>
    </ul>
    <ul>
        <a href="">Services</a>
    </ul>



</nav>
`

footer.innerHTML = 
`
    <div class="designer-section">
        <h2>Web Design by:</h2>
        <img src="../media/logo.png">
    </div>

    <button type="button" class="return-btn">Back to top</button>

    <div class="contact-section">
        <h2>Cellphone</h2>
        <p>067 142 7657</p>
        <br>
        <h2>Email</h2>
        <p>Sandile.moses@gmail.com</p>
    
    
    </div>




`

const returnBtn = document.querySelector(".return-btn");

returnBtn.addEventListener("mouseenter", ()=>{

    gsap.to(returnBtn, {
        scaleX: 1.06
    })
})

returnBtn.addEventListener("mouseleave", ()=>{

    gsap.to(returnBtn, {
        scaleX: 1
    })
})

const navLinks = document.querySelectorAll("nav ul");

navLinks.forEach((link)=>{

    link.addEventListener("mouseenter", ()=>{
        gsap.to(link, {
            y: -5
        })
    })

    link.addEventListener("mouseleave", ()=>{
        gsap.to(link, {
            y: 0
        })
    })
})
