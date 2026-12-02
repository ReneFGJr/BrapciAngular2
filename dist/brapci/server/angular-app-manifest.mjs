
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "preload": [
      "chunk-Z4L4U7SG.js"
    ],
    "route": "/"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-URJVBBL5.js"
    ],
    "route": "/501"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-NFTFN7HZ.js",
      "chunk-4NPVSILY.js"
    ],
    "route": "/chat"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-UPXSY24O.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/autoridade"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-2RCTDKOE.js",
      "chunk-XMMUA2OA.js",
      "chunk-75IHTP63.js",
      "chunk-NZHJYLQ4.js",
      "chunk-UYJP47CO.js",
      "chunk-O7COU62E.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/v/*"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-TJY2ANTG.js"
    ],
    "route": "/admin/a/*"
  },
  {
    "renderMode": 2,
    "redirectTo": "/sobre/about/brapci",
    "route": "/sobre/brapci"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DYWPAIOX.js"
    ],
    "route": "/basket/selected"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-OKEX7L4C.js",
      "chunk-O7COU62E.js"
    ],
    "route": "/painel"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-IX4MLJH5.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/about/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-G5PZ3QDA.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/doc"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-WX5376EK.js",
      "chunk-UYJP47CO.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/pq"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-JZAULADJ.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/revistas"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-ZRUKXB74.js",
      "chunk-O7COU62E.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/revistas/avaliation"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-YE2O4L7J.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/revistas/timeline"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-XGCLWN3D.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/eventos"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-H5SNDMQK.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/pensadores"
  },
  {
    "renderMode": 0,
    "preload": [
      "chunk-WHIKCVNU.js",
      "chunk-XMMUA2OA.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/pensadores/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-2UVUTFYV.js",
      "chunk-JYTUMIR6.js",
      "chunk-75IHTP63.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/livros"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-YB4BLBWN.js",
      "chunk-JYTUMIR6.js",
      "chunk-NZHJYLQ4.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/livros/submit"
  },
  {
    "renderMode": 1,
    "preload": [
      "chunk-SF47H45X.js",
      "chunk-JYTUMIR6.js",
      "chunk-NZHJYLQ4.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/books/disclaimer/*/*"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-TA65LUSQ.js",
      "chunk-NZHJYLQ4.js"
    ],
    "route": "/signin"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-NLZHLOQ3.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/perfil"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-BOM6LTKQ.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/tools/txt4net"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DR7WATNW.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/tools/txt4network"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-XW4TYXPP.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/tools/term4net"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-HZDG2LYX.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/tools/normalize_cites"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-WMPUSK2J.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/tools/halflive"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-EYYP35UH.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/tools_bibliografics"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-EEOH2QMK.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/tools_bibliometric"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-K7EPZXNH.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/tools_text"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-2FXTMTNF.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/tools_text/specialist"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-DSVL4GMB.js"
    ],
    "route": "/cited"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-7SCOBZTK.js",
      "chunk-3BNUKCKZ.js"
    ],
    "route": "/small_world"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-NJKGT2U4.js"
    ],
    "route": "/statistics"
  },
  {
    "renderMode": 2,
    "preload": [
      "chunk-KXGDFM3Q.js"
    ],
    "route": "/monitor"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 6520, hash: '61ba0f402630d054149a5b5b8840994b9bcf2eaafdacc32e405c9d9537ab953c', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 2385, hash: '1eec8e38000e81fab29fb44fc3c03dc9ef4741f1d1b5135828c91cd1dee1ff93', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 74937, hash: '9c23bfc73ee7d58bb464228ae08d034d72545ba14a412fbefb800f97a680255e', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    '501/index.html': {size: 80405, hash: 'e9e7f3ac9b5d37f542a8268d108dc1992d8baca65efc7d83dabf5dd51723dd23', text: () => import('./assets-chunks/501_index_html.mjs').then(m => m.default)},
    'eventos/index.html': {size: 87599, hash: 'd9b1777fc72c1efbb628a027ff0d8619daed525617b4083096be849abe53995b', text: () => import('./assets-chunks/eventos_index_html.mjs').then(m => m.default)},
    'livros/index.html': {size: 129645, hash: 'c4e60d80d9ea1dffe0213ebbeea3441898d0c90ed40ec5f63aea447cb3edae65', text: () => import('./assets-chunks/livros_index_html.mjs').then(m => m.default)},
    'pq/index.html': {size: 321046, hash: 'a51bbb9f5b2446061089d90cb783ad3ef9bd08fce84396141d117712974eac87', text: () => import('./assets-chunks/pq_index_html.mjs').then(m => m.default)},
    'signin/index.html': {size: 90151, hash: '5eab7322f7a996aee56b62435b227c3b336f334c021a5db350f6a1bae5e1795e', text: () => import('./assets-chunks/signin_index_html.mjs').then(m => m.default)},
    'tools/txt4net/index.html': {size: 87763, hash: '2f27fdfc7f2c663b4fc07265b2dd930b91764a092d6cd9538720806b80d6bb95', text: () => import('./assets-chunks/tools_txt4net_index_html.mjs').then(m => m.default)},
    'tools/halflive/index.html': {size: 93286, hash: '4cedf5a37e0572f0f7704f677ee9ae8a673a6b768c6be23ce26d6722ea7449f4', text: () => import('./assets-chunks/tools_halflive_index_html.mjs').then(m => m.default)},
    'tools/term4net/index.html': {size: 86038, hash: '17a861d7eb6c8d3fc45886a65dffc3c4e6fb6ba872a8f018958167eba26f1357', text: () => import('./assets-chunks/tools_term4net_index_html.mjs').then(m => m.default)},
    'tools_bibliometric/index.html': {size: 83407, hash: '6f263ae9b5148793f68c5b707d4a1bba42fd0169fcd3344a1e305841a57e00d0', text: () => import('./assets-chunks/tools_bibliometric_index_html.mjs').then(m => m.default)},
    'tools_text/specialist/index.html': {size: 86155, hash: '1e2d65c1c2593824ba48222fd0c3831866381318673b50881668cc23daf3804e', text: () => import('./assets-chunks/tools_text_specialist_index_html.mjs').then(m => m.default)},
    'monitor/index.html': {size: 88979, hash: 'aa46a1e46074679f74054eedd0cc89a98a56a5d5ffdf0f6f7b9782534e5627ee', text: () => import('./assets-chunks/monitor_index_html.mjs').then(m => m.default)},
    'small_world/index.html': {size: 92985, hash: '52842df10476380ee01d87eb287e479909b72e4fe758fbb8cda50339617d2c51', text: () => import('./assets-chunks/small_world_index_html.mjs').then(m => m.default)},
    'basket/selected/index.html': {size: 78347, hash: '5a4fe34e85eede672a7e98297a767ef9bc8656c13ce40fed3cef0c442cca02de', text: () => import('./assets-chunks/basket_selected_index_html.mjs').then(m => m.default)},
    'livros/submit/index.html': {size: 96050, hash: '1ed1bff8e7add24b0ecb2a6cb8c786cffb0344b4067336ff6a0f9094352d30a1', text: () => import('./assets-chunks/livros_submit_index_html.mjs').then(m => m.default)},
    'tools/txt4network/index.html': {size: 87754, hash: 'e89be04eef9d7b4941388da32c63e2f482ef832dd2b9d4d5f6de3836a733d739', text: () => import('./assets-chunks/tools_txt4network_index_html.mjs').then(m => m.default)},
    'revistas/index.html': {size: 187072, hash: 'd7d7ea41fd01c9632cb70a172da296be86453474e0a9032820835edd43bf02c1', text: () => import('./assets-chunks/revistas_index_html.mjs').then(m => m.default)},
    'tools_bibliografics/index.html': {size: 83437, hash: '9146191608b194362d141def2ecc0c57993db5c0029bc621a6462f92c22a607c', text: () => import('./assets-chunks/tools_bibliografics_index_html.mjs').then(m => m.default)},
    'cited/index.html': {size: 81698, hash: '0c7d7b5ce538aeb3ffd3487c3492662f563e082b4f1cd79b1134ecca24ef100b', text: () => import('./assets-chunks/cited_index_html.mjs').then(m => m.default)},
    'autoridade/index.html': {size: 87808, hash: '1d341e451cfe7d6e753d849e5bf745d2eab86c20c80d3d16ef2fb6b7e5509c06', text: () => import('./assets-chunks/autoridade_index_html.mjs').then(m => m.default)},
    'revistas/timeline/index.html': {size: 188914, hash: '679416e0870c38a08e2b62bbe1f58d3aeda54f556173ee84552677075c561084', text: () => import('./assets-chunks/revistas_timeline_index_html.mjs').then(m => m.default)},
    'doc/index.html': {size: 409739, hash: '36c38e11734f4320e23edb2bef0373aab5e8096d4ee344b4697b2f3359d13afb', text: () => import('./assets-chunks/doc_index_html.mjs').then(m => m.default)},
    'perfil/index.html': {size: 96718, hash: 'cebca5c595c2bbc5aabd5839dd58acd6df3567f929bc74749a15afcff908de28', text: () => import('./assets-chunks/perfil_index_html.mjs').then(m => m.default)},
    'revistas/avaliation/index.html': {size: 263536, hash: '6e9bc60fcb95fd62cf5563427e5623a5da6175e77b98eb8a767726cc50ac0c1b', text: () => import('./assets-chunks/revistas_avaliation_index_html.mjs').then(m => m.default)},
    'tools_text/index.html': {size: 82779, hash: '31b3b6b63a173e4399b5319e0f729e75e7ef00cfd4b94ab076277c7bfb0a8946', text: () => import('./assets-chunks/tools_text_index_html.mjs').then(m => m.default)},
    'painel/index.html': {size: 79968, hash: '706015e327c5182ac59455835eb7ac6276f8440b5446a5d8f9ae309687538949', text: () => import('./assets-chunks/painel_index_html.mjs').then(m => m.default)},
    'tools/normalize_cites/index.html': {size: 87792, hash: '94f789ae687a9de293cc50ed5755b54ab16e0f3bc770e2622c8717ef18cabd63', text: () => import('./assets-chunks/tools_normalize_cites_index_html.mjs').then(m => m.default)},
    'statistics/index.html': {size: 87824, hash: '77a394fae505250d0abec77ad1372952fb19a1675a3809b9d8cc9d4467cd6fc4', text: () => import('./assets-chunks/statistics_index_html.mjs').then(m => m.default)},
    'pensadores/index.html': {size: 183092, hash: 'a2e51a63a3ec35908d17753a151887cfd780a6c8d9bc0ce0d393e3c253a3fd78', text: () => import('./assets-chunks/pensadores_index_html.mjs').then(m => m.default)},
    'styles-RNMQ53JV.css': {size: 357305, hash: '6Rc7g5bR3tk', text: () => import('./assets-chunks/styles-RNMQ53JV_css.mjs').then(m => m.default)}
  },
};
