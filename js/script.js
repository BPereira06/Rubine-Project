gsap.registerPlugin(ScrollTrigger);

let tlIntro = gsap.timeline();

tlIntro.to('.logo',{
    scale: 1,
    duration:1,
    rotate:-360,
});

tlIntro.to('.logo',{
    left:'12px',
    top:'12px',
    duration:1,
    rotate:360,
    delay:0.6
});

tlIntro.from('.intro span',{
    opacity:0,
    scale:5,
    x:-100,
    duration: 1
});

tlIntro.from('.intro p',{
    scale:1.2,
    opacity: 0,
    duration: 1.5,
    repeat: -1,
    yoyo: true,
});

//---------------------------------------------------

let tlHero = gsap.timeline({
    scrollTrigger:{
        trigger: '.hero',
        start: 'top top',
        end:'+=2500', //animação termina apos rolar 2500px
        scrub:1, //timeline roda a partir do scroll
        //markers: true,
        pin:true //Fixa a seção enquantoa animação está acontecendo
    }
});


tlHero.from('.title span', {
    opacity:0,
    x:-100,
    stagger:2
});

tlHero.from('.title h1', {
    opacity:0,
    x:-100
},'<1');

tlHero.from('.lata', {
    opacity:0,
    rotate: -360,
    x: '-100vh',
    ease: "bounce.out",
    duration: 2.5
});

tlHero.from('.hero h2', {
    opacity:0,
    y:100
})

tlHero.from('.info', {
    opacity:0,
    y:100,
    stagger:1
})

tlHero.from('.cta .btn', {
    opacity:0,
    y:-100,
    stagger:1
});

//-------------------------------------------------------------

let tlSobre = gsap.timeline({
    scrollTrigger:{
        trigger: '.sobre',
        start: 'top top',
        end:'+=2000', //animação termina apos rolar 2500px
        scrub:1, //timeline roda a partir do scroll
        //markers: true,
        pin:true //Fixa a seção enquantoa animação está acontecendo
    }
});

tlSobre.from('.sobre',{
    maskSize: '30px'
})

tlSobre.from('.copo',{
    opacity:0,
    scale:0
})

tlSobre.from('.sobre h2, .sobre h3, .sobre p, .sobre h4, .sobre .btn',{
    x:'-100px',
    opacity:0,
    stagger:1
})