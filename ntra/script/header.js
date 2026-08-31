import van from "vanjs-core";
import {list, reactive} from "vanjs-ext";
import {ChevronsUp,Instagram,Youtube,Link} from "vanjs-feather";
import {htm,Dbounce,throttle,sleep,capCase} from "./utility.js";

var itR8R = 0,
isScrolling,
isCancelled = false;

const desktopBg = window.matchMedia("(min-width: 772px) and (orientation: landscape)"),
pickBg = () => desktopBg.matches ? `./cdn/media/img/bg-desktop.png` : `./cdn/media/img/bg-mobile.png`;

let activeTab = window.location.pathname.substring(1) || "home";
let musicExternallyActive = false;

export function updateNavIcons(pathSwap) {
  if (pathSwap !== undefined && pathSwap !== "music") musicExternallyActive = false;
  if (pathSwap !== undefined) activeTab = pathSwap;
  else activeTab = window.location.pathname.substring(1) || "home";
  const currentPath = activeTab,
  navIcons = document.querySelectorAll("h2 .letter-icon");

  navIcons.forEach(icon => {
    const parentSection = icon.parentElement,
    dataLink = parentSection.dataset.link || "/",
    normalizedLink = dataLink === "/" ? "home" : dataLink;
    if (normalizedLink === currentPath) {
      icon.style.opacity = "1";
      icon.style.filter = "brightness(0) saturate(100%) invert(84%) sepia(100%) saturate(1000%) hue-rotate(0deg)";
      parentSection.style.color = "yellow";
    } else {
      icon.style.opacity = parentSection.classList.contains("nav-top-section") ? "0.5" : "1";
      icon.style.filter = "grayscale(100%)";
      parentSection.style.color = "";
    }
  });
}

window.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") revertNavOnReturn();
});
window.addEventListener("pageshow", () => revertNavOnReturn());

function revertNavOnReturn() {
  if (!musicExternallyActive) return;
  setTimeout(() => {
    if (!musicExternallyActive) return;
    updateNavIcons("music");
    setTimeout(() => {
      musicExternallyActive = false;
      updateNavIcons();
    }, 400);
  }, 0);
}

function TopNav(nav) {
  itR8R = 0;
  const iconname = ["HOME","BOOK","NOTE","SERVICE","MUSIC"];
  return list(nav,reactive(["ome", "ooking","laylists","ervice","usic"]),function (v) {
    let offset = ".75em";
    if (!itR8R) offset = "0";
    let path = ["/","booking","playlists","payment","music"][itR8R],
    section = htm([htm("","img",{class:"letter-icon",src:`./cdn/media/img/svg/${iconname[itR8R]}.svg`})],"h2",{class:"nav-top-section","data-link":path, style:`user-select: none;`});
    section.addEventListener("click", function() {
      let curPath = window.location.pathname.substring(1) || "home";
      let lnk = this.dataset.link;
      if ((lnk === "/" ? "home" : lnk) === curPath) return;
      if (lnk === "music") { musicExternallyActive = true; updateNavIcons("music"); window.open("https://evwave.org","_blank","noopener,noreferrer"); return; }
      if (window.isNavigating) return;
      if (lnk.charCodeAt(0) === 47) history.pushState({ page: "home" }, "Home", "/");
      else history.pushState({ page: lnk }, capCase(lnk), `/${lnk}`);
      window.dispatchEvent(window.docState);
    });
    ++itR8R;
    //van.add(wrapper[5],htm([htm("test","span"),v],"h2"));
    //van.add(contents,htm(undefined,"br"));
    return section;
  });
}

function Menu(dropdown) {
  itR8R = 0;
  const exit = htm("","img",{class:"exit-icon",src:"./cdn/media/img/svg/CRUX.svg"}),
  iconname = ["HOME","BOOK","NOTE","SERVICE","MUSIC"],
  contents = dropdown.firstElementChild;
  exit.addEventListener("touchend", throttle(function () {
    dropdown.addEventListener("transitionend",function(){
      Object.assign(dropdown.style, {display:"none",visibility:"hidden",opacity:"0"});
    },{once:true});
    dropdown.style.opacity = "0";
  },3000));
  exit.addEventListener("click", throttle(function () {
    dropdown.addEventListener("transitionend",function(){
      Object.assign(dropdown.style, {display:"none",visibility:"hidden",opacity:"0"});
    },{once:true});
    dropdown.style.opacity = "0";
  },3000));
  van.add(contents,exit);
  return list(contents,reactive(["ome", "ooking","laylists","ervice","usic"]),function (v) {
    let offset = ".75em";
    if (!itR8R) offset = "0";
    let path = ["/","booking","playlists","payment","music"][itR8R],
    section = htm([htm("","img",{class:"letter-icon",src:`./cdn/media/img/svg/${iconname[itR8R]}.svg`}),v],"h2",{"data-link":path, style:`margin: ${offset} 0 0; user-select: none;`});
    section.addEventListener("click", function() {
      let curPath = window.location.pathname.substring(1) || "home";
      let lnk = this.dataset.link;
      if ((lnk === "/" ? "home" : lnk) === curPath) return;
      exit.dispatchEvent(window.docContact);
      if (lnk === "music") { musicExternallyActive = true; updateNavIcons("music"); window.open("https://evwave.org","_blank","noopener,noreferrer"); return; }
      if (window.isNavigating) return;
      if (lnk.charCodeAt(0) === 47) history.pushState({ page: "home" }, "Home", "/");
      else history.pushState({ page: lnk }, capCase(lnk), `/${lnk}`);
      window.dispatchEvent(window.docState);
    });
    ++itR8R;
    //van.add(wrapper[5],htm([htm("test","span"),v],"h2"));
    van.add(contents,htm(undefined,"br"));
    return section;
  });
}

/*function interaction (e) {
  const elm = e.target,
  parent = elm.parentElement,
  attr = parseInt(parent.parentElement.dataset.index),
  links = ["HTTPS://INSTAGRAM.COM/_DJEV_","HTTPS://WWW.YOUTUBE.COM/@DJEV-MUSIC","HTTPS://LINKTR.EE/EVDMUSIC"];
  if (!attr) return;
  parent.style.transform = "none";
  window.open(links[attr],"EvMusicSocials","noreferrer,noopener");
}*/

export function Header(item) {
  const dendros = htm(htm(undefined,"path",{fill:"url(#gradi-lnk)",d:"m13.7 5.9 4-4.2 2.4 2.4-4.2 4h5.9v3.3h-6l4.3 4.1-2.4 2.4L12 12l-5.7 5.8-2.4-2.4 4.3-4h-6V8h6L3.9 4l2.4-2.4 4 4.2V0h3.4zm-3.4 10.3h3.4V24h-3.4z"}),"svg",{xmlns:"http://www.w3.org/2000/svg",class:"icon"});
  dendros.id = "linktree";
  dendros.setAttributeNS(null,"viewBox","0 0 24 24");
  const drawer = htm(ChevronsUp({class:"icon",id:"drawer"}),"main",{class:"menu"}),
  icon = drawer.firstElementChild,
  img = htm(htm("","img",{src:`./cdn/media/img/LogoEV.svg`,class:"logo-ev"}),"div",{class:"header-img"}),
  menutab = item[5].parentElement,
  socials = [Instagram({class:"icon",id:"instagram"}),Youtube({class:"icon",id:"youtube",stroke:"url(#gradi-yt)"}),dendros],
  //Link({class:"icon",id:"linktree"})
  entity = ["instagram","youtube","linktree"];
  socials[0].children[0].setAttribute("fill", "url(#gradi-ig)");
  socials[0].children[0].setAttribute("stroke", "none");
  socials[0].children[1].setAttribute("fill", "none");
  socials[0].children[1].setAttribute("stroke", "#FFFFFF");
  socials[0].children[2].setAttribute("stroke", "#FFFFFF");
  socials[1].children[1].style.stroke = "#FFFFFF";
  
  icon.children[0].setAttributeNS(null,"pointer-events","none");
  icon.children[1].setAttributeNS(null,"pointer-events","none");

  /*async function hideNSeek() {
    let i = 3,
    alpha = socials[0].parentElement.style.opacity,
    tym = ((Math.random() * 3) | 0) || 0;
    
    if (alpha.charCodeAt(0) === 48) {
     await sleep(tym*500); 
      socials[0].parentElement.style.opacity = "1";
      socials[1].parentElement.style.opacity = "1";
      document.getElementsByClassName("social-linktree")[0].style.opacity = "1";
    }
    else {
      await sleep(tym*500);
      socials[0].parentElement.style.opacity = "0";
      socials[1].parentElement.style.opacity = "0";
      document.getElementsByClassName("social-linktree")[0].style.opacity = "0";
    }*/
    /*for (;i;--i) {
      let tym = ((Math.random() * 3) | 0) || 0;
      await sleep(tym*500);
      alpha = socials[3 - i].parentElement.parentElement.style.opacity;
      if (alpha.charCodeAt(0) === 48) socials[3 - i].parentElement.parentElement.style.opacity = "1";
      else socials[3 - i].parentElement.parentElement.style.opacity = "0";
      ;
    }
  }*/
  
  async function collapser() {
    if (window.isNavigating) return;
    if (isCancelled) {
      isCancelled = false;
      return;
    }
    Object.assign(menutab.style, {display:"initial",visibility:"visible"});
    await sleep(100);
    menutab.style.opacity = "1";
  }

  let i,
  nth;
  
  /*window.addEventListener("touchmove", Dbounce(() => {
    hideNSeek();
    clearTimeout(isScrolling);
    isScrolling = setTimeout(hideNSeek, 80);
    window.addEventListener("touchend", throttle(() => {
      setTimeout(hideNSeek,4000);
    }, 800), {once:true});
  }, 800), false);*/

  
  drawer.addEventListener("click", (e) => {
    if (e.target.classList.contains("aloft")) {

      e.target.classList.add("aloft-b");
      
      e.target.addEventListener("mouseout", (e) => {
        e.target.classList.remove("aloft-b");
      },{once:true});

      e.target.addEventListener("touchend", (e) => {
        e.target.classList.remove("aloft-b");
      },{once:true});


      document.getElementsByClassName("container")[3].scrollTo(
      {
        top: 0,
        behavior: "smooth"
      });
      return;
    }
      
    e.target.addEventListener("transitionend",collapser,{once:true});
  });

  drawer.addEventListener("touchend", (e) => {
    if (e.target.classList.contains("aloft")) {

      /*e.target.addEventListener("touchend", (e) => {
        console.log("aa");
        e.target.classList.remove("aloft-b");
      },{once:true});*/

      e.target.classList.add("aloft-b");
      setTimeout(()=> {
        //document.getElementById("drawer").removeEventListener("transitionend");
        document.getElementById("drawer").classList.remove("aloft-b");
      },1000);

      document.getElementsByClassName("container")[3].scrollTo(
      {
        top: 0,
        behavior: "smooth"
      });
      return;
    }
    
    e.target.addEventListener("transitionend",collapser,{once:true});
  });


  drawer.addEventListener("transitioncancel", () => {
    isCancelled = true;
  });
  drawer.addEventListener("mouseenter", (e) => {
    if (menutab.style.opacity !== "1") e.target.addEventListener("transitionend",collapser,{once:true});
  });

  van.add(img,drawer);
  
  icon.innerHTML += "";

  const linklist = ["HTTPS://INSTAGRAM.COM/_DJEV_","HTTPS://WWW.YOUTUBE.COM/@DJEV-MUSIC","HTTPS://LINKTR.EE/EVDMUSIC"];
  for (i = 3;i;--i) {
    nth = 3 - i;
    van.add(item[nth + 1],htm(socials[nth],"a",{href:linklist[nth],class:`newmedia social-${entity[nth]}`}));
    //document.getElementById(entity[nth]).addEventListener("pointerdown",interaction);
  }
  item[3].innerHTML += "";
  //document.getElementById("linktree").addEventListener("pointerdown",interaction);

  const top_nav = htm(undefined,"div",{class:"top-nav"});
  van.add(img, top_nav);
  TopNav(top_nav);

  const bgImg = htm("","img",{src:`./cdn/media/img/PREVIEW.png`,class:"d-ev-music-image blurry-load","data-large":pickBg()});
  van.add(item[4],bgImg);
  desktopBg.addEventListener("change",() => {
    const url = pickBg();
    bgImg.setAttribute("data-large",url);
    if (!bgImg.classList.contains("blurry-load")) bgImg.src = url;
  });
  Menu(menutab);
  return img;
}