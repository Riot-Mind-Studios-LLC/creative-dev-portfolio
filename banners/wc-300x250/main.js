/*
White Castle I3 Display
Adrian Velazquez
Creative Developer
2022
Email: adrian.velazquez@merkleyandpartners.com
For: White Castle
*/

/* Setup - size, preload assets
================================================= */
var machine = machine || {};
machine.main = function() {
  var width = 300,
      height = 250,
      images = [
        "bg.jpg", 
        "slot_machine.png", 
        "slot_items.png", 
        "slot_machine_lever.png", 
        "slot_machine_billboard.png", 
        "product.png", 
        "txt_1.png", 
        "txt_2.png", 
        "txt_3.png", 
        "txt_3_1.png", 
        "txt_4.png", 
        "txt_4_1.png", 
        "txt_legal.png", 
        "cta.png"
      ];

  /* Create Elements
	=============================================================== */
  machine.preloadImages(images, function() {

    // banner container element
    var banner = machine.createElement({id: "banner", width: width, height: height, backgroundColor: "#000", overflow: "hidden", cursor: "pointer", boxSizing: "border-box", parent: document.body});

    // create banner elements in here
    var bg = machine.createElement({id: "bg", backgroundImage: "bg.jpg", parent: banner});
    var slot_machine = machine.createElement({id: "slot_machine", backgroundImage: "slot_machine.png", left: 26, top: 71, retina: true, parent: banner});
        var slot_machine_box = machine.createElement({id: "slot_machine_box", overflow: "hidden", left: 17, top: 16, width: 184, height: 98, parent: slot_machine});
            var slot_item_1 = machine.createElement({id: "slot_item_1", backgroundImage: "slot_items.png", left: 1, top: -984, retina: true, parent: slot_machine_box});
            var slot_item_2 = machine.createElement({id: "slot_item_2", backgroundImage: "slot_items.png", left: 63, top: -911, retina: true, parent: slot_machine_box});
            var slot_item_3 = machine.createElement({id: "slot_item_3", backgroundImage: "slot_items.png", left: 124, top: -839, retina: true, parent: slot_machine_box});
    var slot_machine_lever = machine.createElement({id: "slot_machine_lever", backgroundImage: "slot_machine_lever.png", left: 260, top: 44, retina: true, parent: banner});
    // billboard
    var slot_machine_billboard = machine.createElement({id: "slot_machine_billboard", backgroundImage: "slot_machine_billboard.png", left: 70, top: 31, retina: true, parent: banner});
        var slot_machine_billboard_box = machine.createElement({id: "slot_machine_billboard_box", overflow: "hidden", left: 15, top: 4, width: 99, height: 26, parent: slot_machine_billboard});
            var txt_1 = machine.createElement({id: "txt_1", backgroundImage: "txt_1.png", top: 6, retina: true, parent: slot_machine_billboard_box});
            var txt_2 = machine.createElement({id: "txt_2", backgroundImage: "txt_2.png", top: 6, left: 8, retina: true, parent: slot_machine_billboard_box});
    var product = machine.createElement({id: "product", backgroundImage: "product.png", left: 15, top: 10, retina: true, parent: banner});
    var txt_3 = machine.createElement({id: "txt_3", backgroundImage: "txt_3.png", retina: true, parent: banner});
    var txt_3_1 = machine.createElement({id: "txt_3_1", backgroundImage: "txt_3_1.png", retina: true, parent: banner});
    var txt_4 = machine.createElement({id: "txt_4", backgroundImage: "txt_4.png", left: 139, top: 25, retina: true, parent: banner});
    var txt_4_1 = machine.createElement({id: "txt_4_1", backgroundImage: "txt_4_1.png", retina: true, parent: banner});
    var txt_legal = machine.createElement({id: "txt_legal", backgroundImage: "txt_legal.png", retina: true, parent: banner});
    var cta = machine.createElement({id: "cta", backgroundImage: "cta.png", left: 150, top: 171, retina: true, parent: banner});
    // create banner elements in here

    // hit, border, studio enabler exit element
    var hit = machine.createElement({id: "hit", width: width, height: height, border: "solid 1px #ccc", boxSizing: "border-box", parent: banner});

    /* Element Workers - vars, const, obj, arrays
	  =============================================================== */
    var frame_1_assets = [slot_machine, slot_machine_lever, slot_machine_billboard];
    var frame_2_assets = [txt_3, txt_3_1];

    /* Asset Adjustments - set elements for animation
	  =============================================================== */
    TweenMax.set([txt_3, txt_3_1, txt_4, txt_4_1, txt_legal, cta, product], {opacity: 0});
    TweenMax.set([txt_3, txt_3_1, txt_4, product], {scale: 1.5});
    TweenMax.set(txt_2, {y: -slot_machine_billboard_box.get("height"), scale: 0.5});

    /* Animations - individual timelines for aminations
	  =============================================================== */
    var pull_lever = function(obj){
      return new builderTimeLine()
        .to(obj, 1.5, {rotationX: (180), transformOrigin: "bottom center", y: -7, ease: Power2.easeInOut});
    };

    var spin_items = function(slot_1, slot_2, slot_3){
      return new builderTimeLine()
        .to(slot_1, 2, {y: 933, ease: Power2.easeInOut})
        .offset(0.25)
        .to(slot_2, 2, {y: 502, ease: Power2.easeInOut})
        .offset(0.25)
        .to(slot_3, 2, {y: 430, ease: Power2.easeInOut});
    };

    var billboard_txt_out = function(obj){
      return new builderTimeLine()
        .to(obj, 0.75, {y: -slot_machine_billboard_box.get("height"), scale: 0, ease: Power2.easeInOut});
    };

    var billboard_txt_in = function(obj){
      return new builderTimeLine()
        .to(obj, 0.75, {y: 0, scale: 1, ease: Power3.easeInOut});
    };

    var billboard_txt_flash = function(obj){
      return new builderTimeLine({repeat: 2, yoyo: true, onComplete: frame_1_out})
        .to(obj, 0.25, {opacity: 0, ease: Power2.easeInOut})
        .chain(0)
        .to(obj, 0.25, {opacity: 1, ease: Power2.easeInOut});
    };
        var frame_1_out = function(){
          return new builderTimeLine()
            .to(frame_1_assets, 1, {x: -width, ease: Power2.easeInOut});
        };

    var element_in = function(obj){
      return new builderTimeLine()
        .to(obj, 0.5, {scale: 1, opacity: 1, ease: Power2.easeInOut});
    };

    var element_out = function(obj){
      return new builderTimeLine()
        .to(obj, 1, {scale: 0, opacity: 0, ease: Power2.easeInOut});
    };

    /* Main timeline - chain of animations
	  =============================================================== */
    main_tl = new builderTimeLine({onComplete: run_cta})
      // frame 1
      .add(pull_lever(slot_machine_lever))
      .offset(0.75)
      .add(spin_items(slot_item_1, slot_item_2, slot_item_3))
      .offset(2.15)
      .add(billboard_txt_out(txt_1))
      .offset(0)
      .add(billboard_txt_in(txt_2))
      .chain(0)
      .add(billboard_txt_flash(txt_2))
      .chain(1.5)

      // frame 2
      .add(element_in(txt_3))
      .offset(0.5)
      .add(element_in(txt_3_1))
      .chain(1)
      .add(element_out(frame_2_assets))
      .offset(0.5)

      // end frame
      .add(element_in(product))
      .offset(0.5)
      .add(element_in(txt_4))
      .offset(0.5)
      .add(element_in(txt_4_1))
      .offset(0.5)
      .add(element_in([cta, txt_legal]))
      ; // main_tl

      // scrubber(main_tl);

    /* User Interactions - clickthroughs, exits, events
	  =============================================================== */
    function run_cta(){
      // cta animation on over
      hit.addEventListener("mouseenter", function(){
        return new builderTimeLine()
          .to(cta, 0.35, {scale: 1.05, ease: Power3.easeOut});
      });

    // cta animation on out
      hit.addEventListener("mouseleave", function(){
        return new builderTimeLine()
          .to(cta, 0.15, {scale: 1, ease: Power3.easeIn});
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
