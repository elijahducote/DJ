import { htm, raw } from "../utility.js";
import { ChevronsUp, Loader, Instagram, Youtube, Linktree } from "./icons.js";

const NAV_ITEMS = [
  { link: "/", suffix: "ome", icon: "HOME", href: "/" },
  { link: "booking", suffix: "ooking", icon: "BOOK", href: "/booking" },
  { link: "playlists", suffix: "laylists", icon: "NOTE", href: "/playlists" },
  { link: "payment", suffix: "ervice", icon: "SERVICE", href: "/payment" },
  { link: "music", suffix: "usic", icon: "MUSIC", href: "https://evwave.org" }
];

const SOCIALS = [
  { name: "instagram", href: "HTTPS://INSTAGRAM.COM/_DJEV_" },
  { name: "youtube", href: "HTTPS://WWW.YOUTUBE.COM/@DJEV-MUSIC" },
  { name: "linktree", href: "HTTPS://LINKTR.EE/EVDMUSIC" }
];

const WRAPPER_STYLE = "margin-bottom:0;margin-top:0";

function navAnchor(tags, item, children) {
  const attrs = { class: "nav-link", href: item.href };
  if (item.link === "music") {
    attrs.target = "_blank";
    attrs.rel = "noopener noreferrer";
  }
  return htm(tags, children, "a", attrs);
}

export function TopNav(tags) {
  return htm(tags, NAV_ITEMS.map(item => htm(tags,
    navAnchor(tags, item, htm(tags, undefined, "img", {
      class: "letter-icon",
      src: `/cdn/media/img/svg/${item.icon}.svg`
    })),
    "h2",
    { class: "nav-top-section", "data-link": item.link, style: "user-select: none;" }
  )), "div", { class: "top-nav" });
}

export function Menu(tags) {
  const exit = htm(tags, undefined, "img", {
    class: "exit-icon",
    src: "/cdn/media/img/svg/CRUX.svg"
  });

  const items = [];
  NAV_ITEMS.forEach((item, index) => {
    const offset = index === 0 ? "0" : ".75em";
    items.push(htm(tags,
      navAnchor(tags, item, [
        htm(tags, undefined, "img", {
          class: "letter-icon",
          src: `/cdn/media/img/svg/${item.icon}.svg`
        }),
        item.suffix
      ]),
      "h2",
      { "data-link": item.link, style: `margin: ${offset} 0 0; user-select: none;` }
    ));
    items.push(htm(tags, undefined, "br"));
  });

  return htm(tags, [exit, ...items], "div", {
    id: "menu",
    class: "wrapper",
    style: WRAPPER_STYLE
  });
}

export function Header(tags) {
  return htm(tags, [
    htm(tags, undefined, "img", { src: "/cdn/media/img/LogoEV.svg", class: "logo-ev" }),
    htm(tags, ChevronsUp(tags, { class: "icon", id: "drawer" }), "main", { class: "menu" }),
    TopNav(tags)
  ], "div", { class: "header-img" });
}

export function LoaderMarkup(tags) {
  return htm(tags, Loader(tags, { class: "icon spinner" }), "main", { class: "loader" });
}

export function Socials(tags) {
  const icons = {
    instagram: Instagram(tags, { class: "icon", id: "instagram" }),
    youtube: Youtube(tags, { class: "icon", id: "youtube", stroke: "url(#gradi-yt)" }),
    linktree: Linktree(tags, { class: "icon", id: "linktree" })
  };

  return SOCIALS.map(social => htm(tags,
    htm(tags, icons[social.name], "a", {
      href: social.href,
      class: `newmedia social-${social.name}`
    }),
    "div",
    { class: "wrapper", style: WRAPPER_STYLE }
  ));
}

export function Background(tags) {
  return htm(tags, htm(tags, undefined, "img", {
    src: "/cdn/media/img/PREVIEW.png",
    class: "d-ev-music-image blurry-load",
    "data-large": "/cdn/media/img/bg-desktop.png"
  }), "div", { class: "wrapper bgimg" });
}

export function Navigation(tags) {
  return htm(tags, Menu(tags), "div", {
    id: "nav-ux",
    class: "container",
    style: "margin-bottom:0;margin-top:0;z-index:6"
  });
}

export function PdfModal(tags) {
  return htm(tags, htm(tags, undefined, "div", {
    class: "wrapper",
    id: "pdf-viewer",
    style: "margin-bottom:0;margin-top:0;position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5);"
  }), "div", {
    class: "container",
    id: "pdf-modal",
    style: "display:none;margin-bottom:0;margin-top:0;z-index:6"
  });
}

export function Defs(tags) {
  return [
    raw(`<svg style=visibility:hidden;opacity:0;width:0px;height:0px;border:none;margin:0px;padding:0px>
    <defs>
      <linearGradient id="gradi-ig" data-gradient-angle="45" x1="14.64%" y1="85.36%" x2="85.36%" y2="14.64%"><stop offset="0%" style="stop-color:#405de6;" /><stop offset="20%" style="stop-color:#5851db;" /><stop offset="40%" style="stop-color:#833ab4;" /><stop offset="60%" style="stop-color:#c13584;" /><stop offset="80%" style="stop-color:#e1306c;" /><stop offset="100%" style="stop-color:#fd1d1d;" /></linearGradient>
     </defs>
     <defs>
       <linearGradient id="gradi-yt" data-gradient-angle="120" x1="6.7%" y1="25%" x2="93.30000000000001%" y2="75%"><stop offset="0%" style="stop-color: #ff0000;" /><stop offset="100%" style="stop-color: #282828;" /></linearGradient>
     </defs>
     <defs>
       <linearGradient id="gradi-lnk" data-gradient-angle="27" x1="27.3%" y1="94.55%" x2="72.7%" y2="5.45%"><stop offset="0%" style="stop-color: #acdc5c;" /><stop offset="6.25%" style="stop-color: #acdb5c;" /><stop offset="12.5%" style="stop-color: #aad95b;" /><stop offset="18.75%" style="stop-color: #a8d45a;" /><stop offset="25%" style="stop-color: #a5ce59;" /><stop offset="31.25%" style="stop-color: #a2c757;" /><stop offset="37.5%" style="stop-color: #9dc055;" /><stop offset="43.75%" style="stop-color: #99b753;" /><stop offset="50%" style="stop-color: #94ae51;" /><stop offset="56.25%" style="stop-color: #8ea64f;" /><stop offset="62.5%" style="stop-color: #899e4d;" /><stop offset="68.75%" style="stop-color: #85964c;" /><stop offset="75%" style="stop-color: #80904a;" /><stop offset="81.25%" style="stop-color: #7d8b49;" /><stop offset="87.5%" style="stop-color: #7a8748;" /><stop offset="93.75%" style="stop-color: #798548;" /><stop offset="100%" style="stop-color: #788448;" /></linearGradient>
     </defs>
  </svg>`),
    raw(`<svg style=visibility:hidden;opacity:0;width:0px;height:0px;border:none;margin:0px;padding:0px>
    <defs>
       <filter width="0" height="0" id="f1" x="0" y="0">
         <feGaussianBlur in="SourceGraphic" stdDeviation="15" />
       </filter>
    </defs>
  </svg>`)
  ];
}

export function Content(tags, content, cfg) {
  const wrapper = { class: "wrapper" };
  if (cfg?.wrapper?.id) wrapper.id = cfg.wrapper.id;
  if (cfg?.wrapper?.style) wrapper.style = cfg.wrapper.style;

  return htm(tags,
    htm(tags, content, "div", wrapper),
    "div",
    { class: "container", id: "content", style: "margin-bottom:0;margin-top:0;background:transparent" }
  );
}

export default function Interface(tags, cfg) {
  return {
    top: htm(tags, [
      htm(tags, [Header(tags), LoaderMarkup(tags)], "div", { class: "wrapper", style: WRAPPER_STYLE }),
      ...Socials(tags),
      Background(tags)
    ], "div", {
      class: "container",
      style: "margin-bottom:0;margin-top:0;overflow-y:hidden"
    }),
    nav: Navigation(tags),
    pdf: PdfModal(tags),
    defs: Defs(tags)
  };
}
