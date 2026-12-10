/* Banner Info
------------------
Dexcom Ad Hoc - Medicare
2025
------------------
For: Dexcom
------------------ */

/*
Setup - size, preload assets
================================================= */
var machine = machine || {};
machine.main = function() {
  var width = 300,// change banner width
      height = 250,// change banner height
      images = [// preload image assets
      	"frame_1_hero.png", 
        "frame_1_txt.png",
        "frame_2_hero.png", 
        "frame_2_txt.png",
        "frame_3_txt.png",
        "frame_4_hero.png",
        "frame_4_txt.png",
        "frame_5_hero.png", 
        "frame_5_txt.png",
      	"logo.png",
        "cta.png"
      ];

  /* Create Elements
	=============================================================== */
  machine.preloadImages(images, function() {
    // banner container element
    var banner = machine.createElement({id: "banner", width: width, height: height, backgroundColor: "#30ab0d", overflow: "hidden", cursor: "pointer", boxSizing: "border-box", parent: document.body});
        // create banner elements in here
            var bg_white = machine.createElement({id:"bg_white", width: width*2, height: height*2, backgroundColor: "#ffffff", parent: banner});
            var frame_1_hero = machine.createElement({id:"frame_1_hero", backgroundImage: "frame_1_hero.png", retina: false, parent: banner});
                var frame_1_txt = machine.createElement({id:"frame_1_txt", backgroundImage: "frame_1_txt.png", retina: true, parent: banner});
            var frame_2_hero = machine.createElement({id:"frame_2_hero", backgroundImage: "frame_2_hero.png", retina: false, parent: banner});
                var frame_2_txt = machine.createElement({id:"frame_2_txt", backgroundImage: "frame_2_txt.png", retina: true, parent: banner});
     /*!!*/ var frame_3_hero = machine.createElement({id:"frame_3_hero", backgroundImage: "frame_2_hero.png", retina: false, parent: banner});
                var frame_3_txt = machine.createElement({id:"frame_3_txt", backgroundImage: "frame_3_txt.png", retina: true, parent: banner});
            var frame_4_hero = machine.createElement({id:"frame_4_hero", backgroundImage: "frame_4_hero.png", retina: false, parent: banner});
                var frame_4_txt = machine.createElement({id:"frame_4_txt", backgroundImage: "frame_4_txt.png", retina: true, parent: banner});
            var frame_5_hero = machine.createElement({id:"frame_5_hero", backgroundImage: "frame_5_hero.png", retina: false, parent: banner});
                var frame_5_txt = machine.createElement({id:"frame_5_txt", backgroundImage: "frame_5_txt.png", retina: true, parent: banner});
            var logo = machine.createElement({id:"logo", backgroundImage: "logo.png", retina: true, parent: banner});
            var cta = machine.createElement({id:"cta", backgroundImage: "cta.png", left: 15, top: 158, retina: true, parent: banner});
            // hit, border, studio enabler exit element
            var hit = machine.createElement({id: "hit", width: width, height: height, border: "solid 1px #ccc", boxSizing: "border-box", parent: banner});
        // create banner elements in here

    /* Asset Adjustments - set attributes to elements for animation
	  =============================================================== */
    // set attributes to elements for animation
    TweenMax.set(bg_white, {transformOrigin: "center center", rotation: -70, x: -330, y: -300})
    TweenMax.set([frame_2_hero, frame_2_txt, frame_3_hero, frame_3_txt, frame_4_hero, frame_4_txt, frame_5_hero, frame_5_txt, cta], {opacity: 0});

    /* Animations - individual timelines for aminations
	  =============================================================== */
    // fade in animation
    var fade_in = function(obj){
      return new builderTimeLine()
        .to(obj, 1, {opacity: 1, ease: Power2.easeInOut});
    };

    // fade out animation
    var fade_out = function(obj){
      return new builderTimeLine()
        .to(obj, 0.75, {opacity: 0, ease: Power1.easeInOut});
    };

    // bg white animation
    var bg_white_wipe = function(obj){
      return new builderTimeLine()
        .to(obj, 0.75, {x: 90, y: -460, rotation: 70, ease: Power1.easeInOut});
    };

    /* Main timeline - chain of animations
	  =============================================================== */
    main_tl = new builderTimeLine({onComplete: run_cta})
      // offset
      .offset(2)
      // frame 1
        .add(fade_out([frame_1_hero, frame_1_txt]))
        .offset(0.75)
        .add(fade_in([frame_2_hero, frame_2_txt]))
        .chain(2)
      // frame 2
        .add(fade_out(frame_2_txt))
        .offset(0.75)
        .add(fade_in([frame_3_txt]))
        .chain(2)
        // frame 3
        .add(fade_out([frame_2_hero, frame_3_txt]))
        .offset(0.75)
        .add(fade_in([frame_4_hero, frame_4_txt]))
        .chain(2)
      // frame 4
        .add(fade_out([frame_4_hero, frame_4_txt]))
        .offset(0.5)
        .add(bg_white_wipe(bg_white))
        .offset(-0.25)
      // frame 5
        .add(fade_in([frame_5_hero, frame_5_txt]))
        .offset(0.5)
        .add(fade_in(cta));

      // un-comment debug & scrubber for production
        // scrubber(main_tl);
        // console.log("==========================================");
        // console.log("MAIN TIMELINE: ");
        // console.log(main_tl);

    /* User Interactions - cta functionality
	  =============================================================== */
    // cta animation
    function run_cta(){
      hit.addEventListener("mouseenter", function(){
        return new builderTimeLine({repeat: 1, yoyo: true})
          .to(cta, 0.5, {scale: 1.05, ease: Power3.easeInOut});
      });
    }

  }); // preloadImages()
}; // main()

/* DeBugger - uncomment for production
=============================================================== */
// var local_host = "http://localhost:8080",
//     local_file = "file://",
//     staging_server = "https://banners.merkleyandpartners.com/";

// if (window.location.origin == local_host || window.location.origin == local_file){
//     console.log("==========================================");
//     console.log("INCLUDES: ");
//     machine.include(["../deBug.min.js"]);
// }
