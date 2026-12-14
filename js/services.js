const container = document.querySelector(".service-card-container");

const services = [

    {
        name: "Simple potrait",
        img: "small",
        size: "14.8 × 21.0 cm",
        price: "129.99",
        colour: "#BA50FF"
    },
    {
        name: "Full Picture",
        img: "regular",
        size: "21.0 × 29.7 cm",
        price: "179.99",
        colour: "#FF7518"
    },
    {
        name: "Large picture",
        img: "large",
        size: "29.7 × 42.0 cm",
        price: "199.99",
        colour:"#4A9C09"
    }
]


services.forEach(service => {
    
    const card= document.createElement("div");
    card.classList.add("service-card");

    card.innerHTML = `

        <div class="img-holder">
        
        </div>

        <span class="card-info">
        <h2>${service.name}</h2>
        <p><em>${service.size}</em></p>
        <p><strong>ZAR: ${service.price}</strong></p>
        <span>
    
    `

    const imgHolder = card.querySelector(".img-holder");


    imgHolder.style.setProperty(
        "background-image",
        `url("../media/service_images/${service.img}.jpeg")`
    )

    const tl = gsap.timeline({paused: true});

    tl.to(card, {
        backgroundColor: "#F2F2F2",
        color: "#121212"
    },0).fromTo(imgHolder, 

        { backgroundSize : "100%" },
        { backgroundSize: "105%"},0
    )

    card.addEventListener("mouseenter", ()=>{

        tl.restart();
    })

    card.addEventListener("mouseleave", ()=>{

        tl.reverse();
    })

    container.appendChild(card);
});