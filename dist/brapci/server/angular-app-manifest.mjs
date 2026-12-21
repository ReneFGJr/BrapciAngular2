
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "preload": [
      "chunk-W5FTAKMW.js"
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
    'index.csr.html': {size: 6520, hash: '544c9a7c404b1eb727eed87ab69203c694f9061226c73da1cc10af52018ce433', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 2385, hash: '2f9855ee256c16b7001136288026357b19dff04fac135afcc345509bd7e0b3fa', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 74937, hash: 'd6a290f7f18fde0ac9f0f9f3e1c2f1c2272b8eeb500f17e0253ecd57be2c9bbb', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    '501/index.html': {size: 80405, hash: 'b2594b555dc5f815abcca964a9058913ef540b5961319e4de0751089a3e873cb', text: () => import('./assets-chunks/501_index_html.mjs').then(m => m.default)},
    'eventos/index.html': {size: 87608, hash: 'dcf87737d6cce40a67bab28110f4eab3ab831250a78cbd41f1e4acfdf270aabe', text: () => import('./assets-chunks/eventos_index_html.mjs').then(m => m.default)},
    'signin/index.html': {size: 90151, hash: 'c9714a7c9450119e4c371c9c45728ac428393828a2c67f4672be81c8b1558a79', text: () => import('./assets-chunks/signin_index_html.mjs').then(m => m.default)},
    'livros/index.html': {size: 129645, hash: '6e8605d79f27f1fb908413e9ac7bfc424f72e2ebf221588c3b04255c6ded4a68', text: () => import('./assets-chunks/livros_index_html.mjs').then(m => m.default)},
    'tools/txt4net/index.html': {size: 87770, hash: 'e935f20268001dfbd37b0df0c9a97b32731226e9aa93aa731c1f550dfa86ca16', text: () => import('./assets-chunks/tools_txt4net_index_html.mjs').then(m => m.default)},
    'tools/term4net/index.html': {size: 86039, hash: '90aae43702f1342aa928ddbf59840231a195326126ac0da40ebe1582fb9349de', text: () => import('./assets-chunks/tools_term4net_index_html.mjs').then(m => m.default)},
    'pq/index.html': {size: 321597, hash: '41e9ebfe3c17012470d516b3506e2327a901b21001ca7357a18c3e42eeca1c95', text: () => import('./assets-chunks/pq_index_html.mjs').then(m => m.default)},
    'tools/halflive/index.html': {size: 93286, hash: 'ac191221fcf7b2ad10081c6c6ad191fb6ce85e5623ad1a5d7fe9b443d28ecdfa', text: () => import('./assets-chunks/tools_halflive_index_html.mjs').then(m => m.default)},
    'tools_bibliometric/index.html': {size: 83407, hash: '4eab67a59dbf7caeb90552e8f43693ad9d4c998f0a3735f2b7b0caf13155dcea', text: () => import('./assets-chunks/tools_bibliometric_index_html.mjs').then(m => m.default)},
    'tools_text/specialist/index.html': {size: 86147, hash: 'c0ce7ee309124e356a4dfcfd8b9cb04c5d1e5039eb05668ebe4aa857e61c5ecc', text: () => import('./assets-chunks/tools_text_specialist_index_html.mjs').then(m => m.default)},
    'small_world/index.html': {size: 92993, hash: '2a853c7cadba87dcf8b380000c5d7020e4b03e79ae6ceca9004ea21195ab9062', text: () => import('./assets-chunks/small_world_index_html.mjs').then(m => m.default)},
    'monitor/index.html': {size: 88979, hash: '9e037594b80bfef76417aeeb2f64d01f40acd405fb377c6bce70b686e73b3f88', text: () => import('./assets-chunks/monitor_index_html.mjs').then(m => m.default)},
    'basket/selected/index.html': {size: 78348, hash: '17da7288840b0d24a440d5502651c2f3413c354fc7cac3120d947d03b3c774e6', text: () => import('./assets-chunks/basket_selected_index_html.mjs').then(m => m.default)},
    'livros/submit/index.html': {size: 96042, hash: 'a713790d632eac316543242ba691e6ffd2129e89c813d33e14536687d60b8e37', text: () => import('./assets-chunks/livros_submit_index_html.mjs').then(m => m.default)},
    'tools/txt4network/index.html': {size: 87746, hash: '87bb188b87ef4b193d1acf8344ab34166ab4f1ce461a10587c9a293ed757cd8d', text: () => import('./assets-chunks/tools_txt4network_index_html.mjs').then(m => m.default)},
    'revistas/index.html': {size: 187079, hash: '82363ad0cc3ee253bf4a93428f3d7e5c176a9c353b1bb8d530f4490112f64585', text: () => import('./assets-chunks/revistas_index_html.mjs').then(m => m.default)},
    'tools_bibliografics/index.html': {size: 83429, hash: 'ac5de5b013879f6889d849220c2f5430c1c60bd3f639108e51c8380db9eb9cf1', text: () => import('./assets-chunks/tools_bibliografics_index_html.mjs').then(m => m.default)},
    'revistas/timeline/index.html': {size: 188915, hash: '4caaad081faf86a1802bcd161f04f9d6e64165d1ab8c44c7b2b202daa2c85fd3', text: () => import('./assets-chunks/revistas_timeline_index_html.mjs').then(m => m.default)},
    'cited/index.html': {size: 81699, hash: 'f2f1876a2931ef78efef75ab9451c6c2eb98cc022f8103b9a40f48d53471c6c8', text: () => import('./assets-chunks/cited_index_html.mjs').then(m => m.default)},
    'autoridade/index.html': {size: 87800, hash: 'e1b8eb3f3dfa43dfb4f176fc0dd9e2c1cc13681f0c1882d697662a7b0835c2d0', text: () => import('./assets-chunks/autoridade_index_html.mjs').then(m => m.default)},
    'doc/index.html': {size: 409739, hash: '743ccddefdd8b8a2c11075e41700f4e507da8b0cb9d7f3970f251b2601e4d49b', text: () => import('./assets-chunks/doc_index_html.mjs').then(m => m.default)},
    'perfil/index.html': {size: 96718, hash: 'c9bbefabe9c35b94b835e4d26f67aa02e5ad4684b0f608e721be2cc46d53c68d', text: () => import('./assets-chunks/perfil_index_html.mjs').then(m => m.default)},
    'tools_text/index.html': {size: 82779, hash: 'b861d35c0a2b60a2aeb2e9bddaf7f11796238c1a1d69786d0d2bbf86097c7704', text: () => import('./assets-chunks/tools_text_index_html.mjs').then(m => m.default)},
    'painel/index.html': {size: 79968, hash: '4d969212593c4bc10ec4b644503179582c29edd65978e0f70d4c17126cba61ec', text: () => import('./assets-chunks/painel_index_html.mjs').then(m => m.default)},
    'tools/normalize_cites/index.html': {size: 87792, hash: '08991c809450543637e8d24d4d9fdd34fc2fe1711f18b60147c71dda9a4087a4', text: () => import('./assets-chunks/tools_normalize_cites_index_html.mjs').then(m => m.default)},
    'statistics/index.html': {size: 88663, hash: '7caa830754d13481d9bd061e4b2f702aa7d2b6c8a007ba774603941a65e6fa3b', text: () => import('./assets-chunks/statistics_index_html.mjs').then(m => m.default)},
    'revistas/avaliation/index.html': {size: 263536, hash: '622f5561e8b7ad0adfff6636f7407f474666815219ba3caa0c747ecfe86986f1', text: () => import('./assets-chunks/revistas_avaliation_index_html.mjs').then(m => m.default)},
    'pensadores/index.html': {size: 183091, hash: 'f65041dba2b7ac9063394e6121bbc26735cdf2c86d419758c72f22b6ec38998f', text: () => import('./assets-chunks/pensadores_index_html.mjs').then(m => m.default)},
    'styles-RNMQ53JV.css': {size: 357305, hash: '6Rc7g5bR3tk', text: () => import('./assets-chunks/styles-RNMQ53JV_css.mjs').then(m => m.default)}
  },
};
