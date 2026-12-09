/*
Captain D's Combos V2
Adrian Velazquez
Creative Developer
2022
Email: adrian.velazquez@merkleyandpartners.com
For: Captain D's
*/

/* Setup - size, preload assets
================================================= */
var machine = machine || {};
machine.main = function() {
  var width = 300,
      height = 250,
      images = [
        "bg.jpg", 
        "plate_1.png", 
        "plate_2.png", 
        "plate_3.png", 
        "txt_1.png", 
        "txt_2.png", 
        "txt_3.png", 
        "txt_4.png",  
        "txt_5.png", 
        "cta_txt.png", 
        "cta_btn.png", 
        "logo.png"
      ];

  /* Create Elements
	=============================================================== */
  machine.preloadImages(images, function() {

    // banner container element
    var banner = machine.createElement({id: "banner", width: width, height: height, backgroundColor: "#000", overflow: "hidden", cursor: "pointer", boxSizing: "border-box", parent: document.body});

        // create banner elements in here
        var bg = machine.createElement({id: "bg", backgroundImage: "bg.jpg", parent: banner});
        var plate_1 = machine.createElement({id: "plate_1", backgroundImage: "plate_1.png", parent: banner});
        var plate_2 = machine.createElement({id: "plate_2", backgroundImage: "plate_2.png", parent: banner});
        var plate_3 = machine.createElement({id: "plate_3", backgroundImage: "plate_3.png", parent: banner});
        var txt_1 = machine.createElement({id: "txt_1", backgroundImage: "txt_1.png", retina: true, parent: banner});
        var txt_2 = machine.createElement({id: "txt_2", backgroundImage: "txt_2.png", retina: true, parent: banner});
        var txt_3 = machine.createElement({id: "txt_3", backgroundImage: "txt_3.png", retina: true, parent: banner});
        var txt_4 = machine.createElement({id: "txt_4", backgroundImage: "txt_4.png", left: 7, top: 74, retina: true, parent: banner});
        var txt_4_1 = machine.createElement({id: "txt_4_1", backgroundImage: "txt_4.png", left: 153, top: 74, retina: true, parent: banner});
        var txt_4_2 = machine.createElement({id: "txt_4_2", backgroundImage: "txt_4.png", left: 79, top: 37, retina: true, parent: banner});
        var txt_5 = machine.createElement({id: "txt_5", backgroundImage: "txt_5.png", retina: true, parent: banner});
        var cta_btn = machine.createElement({id: "cta_btn", backgroundImage: "cta_btn.png", left: 217, top: 202, overflow: "hidden", retina: true, parent: banner});
            var cta_txt = machine.createElement({id: "cta_txt", backgroundImage: "cta_txt.png", retina: true, parent: cta_btn});
        var logo = machine.createElement({id: "logo", backgroundImage: "logo.png", retina: true, parent: banner});
        // create banner elements in here

        // hit, border, studio enabler exit element
        var hit = machine.createElement({id: "hit", width: width, height: height, border: "solid 1px #ccc", boxSizing: "border-box", parent: banner});

    /* Element Workers - vars, const, obj, arrays
	  =============================================================== */
    var main_txt_elements = [txt_1, txt_2, txt_3, txt_5];
    var sub_txt_elements = [txt_4, txt_4_1, txt_4_2];
    var plate_elements = [plate_1, plate_2, plate_3];

    /* Asset Adjustments - set elements for animation
	  =============================================================== */
    TweenMax.set([main_txt_elements, sub_txt_elements, plate_elements], {opacity: 0});
    TweenMax.set(plate_elements, {y: -150, scale: 1.3, transformOrigin: "center center"});
    TweenMax.set(main_txt_elements, {y: -50});
    TweenMax.set(sub_txt_elements, {y: -20});
    TweenMax.set(txt_4_2, {scale: 2});

    /* Animations - individual timelines for aminations
	  =============================================================== */
    // function animation
      var element_in = function(obj){
        return new builderTimeLine()
          .to(obj, 1.5, {scale: 1, opacity: 1, x: 0, y: 0, ease: Back.easeInOut});
      };
      var element_out = function(obj){
        return new builderTimeLine()
          .to(obj, 1, {y: height, ease: Power3.easeInOut});
      };
      var special_element_in = function(obj){
        return new builderTimeLine()
          .to(obj, 1.5, {opacity: 1, y: 0, ease: Back.easeInOut});
      };

    /* Main timeline - chain of animations
	  =============================================================== */
    main_tl = new builderTimeLine({onComplete: run_cta})
      // frame 1
      .add(element_in(plate_1))
      .offset(0.5)
      .add(element_in(txt_1))
      .chain(0.75)
      .add(element_out(plate_1))
      .offset(0.15)
      .add(element_out(txt_1))
      .offset(0)
      // frame 2
      .add(element_in(plate_2))
      .offset(0.5)
      .add(element_in(txt_2))
      .chain(0.75)
      .add(element_out(plate_2))
      .offset(0.15)
      .add(element_out(txt_2))
      .offset(0)
      // frame 3
      .add(element_in(plate_3))
      .offset(0.5)
      .add(element_in(txt_3))
      .chain(0.75)
      .add(element_out(txt_3))
      .offset(0.25)
      // frame 5
      .add(element_in(txt_4))
      .offset(0.75)
      .add(element_in(txt_4_1))
      .offset(0.75)
      .add(special_element_in(txt_4_2))
      .chain(0.5)
      .add(element_out(sub_txt_elements))
      .offset(0)
      // endframe
      .add(element_in(txt_5))

      ; // main_tl

      // scrubber(main_tl);

    /* User Interactions - clickthroughs, exits, events
	  =============================================================== */
    function run_cta(){
      // cta animation on over
      hit.addEventListener("mouseenter", function(){
        return new builderTimeLine()
          .to(cta_txt, 0.5, {y: cta_btn.get("height"), ease: Back.easeInOut})
          .chain(-0.25)
          .add(function(){
            TweenMax.set(cta_txt, {y: -cta_btn.get("height")});
          })
          .offset(0)
          .to(cta_txt, 0.35, {y: 0, ease: Back.easeInOut}); 
      });

    } // run cta rollover function after main timeline finishes

  }); // preloadImages()
}; // main()

/* Debugger
=============================================================== */
// var local_host = "http://localhost:8080",
//     local_file = "file://",
//     staging_server = "http://work.merkleyandpartners.com/";

// if (window.location.origin == local_host || window.location.origin == local_file){
//     machine.include(["../deBug.js"]);
// }
