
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
      "chunk-4BI32VE7.js",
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
    'index.csr.html': {size: 6520, hash: '5d4a9c5728b7530f8fb1e8d7bc2755d6431a072defdee81a8013a11bfa8823fb', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 2385, hash: 'c30fa5edca4fa0f5676ebf50441530c651c45eb3566b3ba710a7750edea4c6a5', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    '501/index.html': {size: 80400, hash: '8e8613549d6616365c53305269de9e97e561ef45723f953a0049f44b112d0735', text: () => import('./assets-chunks/501_index_html.mjs').then(m => m.default)},
    'index.html': {size: 74932, hash: 'e8553b5ef4a7620adb954232159aeba4b45b552f4bc1cba8eff7288f9c77f66b', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'eventos/index.html': {size: 87587, hash: '34029cfeb1e9d01e2294a5b875234ad36e5a91f1b9f8c915d1c400283ca72107', text: () => import('./assets-chunks/eventos_index_html.mjs').then(m => m.default)},
    'signin/index.html': {size: 90145, hash: '58daf0027a27caaf69d0de9124039662c41cd94ef3c977232759bcd0bbe6f36c', text: () => import('./assets-chunks/signin_index_html.mjs').then(m => m.default)},
    'livros/index.html': {size: 129647, hash: 'd95d1c9c68c29b2d6f377fb48479bfc456f385b8eae3becd9711b374c10c683d', text: () => import('./assets-chunks/livros_index_html.mjs').then(m => m.default)},
    'tools/txt4net/index.html': {size: 87758, hash: '316cb6be9784ae0a1598db1c3657797a0357277e17de4291433116ec9caeaf97', text: () => import('./assets-chunks/tools_txt4net_index_html.mjs').then(m => m.default)},
    'pq/index.html': {size: 321041, hash: 'c63d3e71a5d1255b561946aa546ca7d1d58aec0b8131419d7e9ca67ba4cab35e', text: () => import('./assets-chunks/pq_index_html.mjs').then(m => m.default)},
    'tools/term4net/index.html': {size: 86041, hash: '1346dcbbbfb8ccee7a69b553476eb41f79b725346f6d191df3e8de4d00a75035', text: () => import('./assets-chunks/tools_term4net_index_html.mjs').then(m => m.default)},
    'tools/halflive/index.html': {size: 93274, hash: '5c461abf686da8367ede4f1f2e1a26ebec915eac910edb7e69789a94a3202f7d', text: () => import('./assets-chunks/tools_halflive_index_html.mjs').then(m => m.default)},
    'tools_bibliometric/index.html': {size: 83401, hash: '33eca306ff0534355465387088f04044afb0524d041488178e5f646f4b458351', text: () => import('./assets-chunks/tools_bibliometric_index_html.mjs').then(m => m.default)},
    'tools_text/specialist/index.html': {size: 86150, hash: '6922163a678c5bbf4bf9681f0c78e1ab81e01c3effb156b9e193350154659e41', text: () => import('./assets-chunks/tools_text_specialist_index_html.mjs').then(m => m.default)},
    'monitor/index.html': {size: 88976, hash: 'd9b4e5f972ca32529344942f5bb1f482d1c9476f5e8be942e02a9873fe3ddf53', text: () => import('./assets-chunks/monitor_index_html.mjs').then(m => m.default)},
    'small_world/index.html': {size: 92981, hash: '1843bb20da5753045b131c2975ac579e2cdc4954ef1eaca8f38c1c4e266c77fa', text: () => import('./assets-chunks/small_world_index_html.mjs').then(m => m.default)},
    'basket/selected/index.html': {size: 78342, hash: '51c9a73f274ae78607bb3c90ee051b6c49e18134d60f902c33f4547a9a0db3db', text: () => import('./assets-chunks/basket_selected_index_html.mjs').then(m => m.default)},
    'livros/submit/index.html': {size: 96045, hash: 'aa703b1c86b86c6310c09cab52138fbd730bc08aad3d3df71bd895aa722a4948', text: () => import('./assets-chunks/livros_submit_index_html.mjs').then(m => m.default)},
    'tools/txt4network/index.html': {size: 87749, hash: 'd68a28a6a824a847cacd8981b4919aa362a6693941d0aedd8e963a08cf1a7297', text: () => import('./assets-chunks/tools_txt4network_index_html.mjs').then(m => m.default)},
    'revistas/index.html': {size: 187066, hash: '7ff03a93a68f5bfc6b0ddd95256b1b882d41403d17769597f278f2889eaeeefb', text: () => import('./assets-chunks/revistas_index_html.mjs').then(m => m.default)},
    'tools_bibliografics/index.html': {size: 83432, hash: '36b089de8ac53f02d0506ce5ad0cd7237fabaa16cdc17123daa4119316ad0572', text: () => import('./assets-chunks/tools_bibliografics_index_html.mjs').then(m => m.default)},
    'cited/index.html': {size: 81695, hash: '8b8ca3d9c1f91c82c68d4cda4b4ae1c7c8ef94264f7d60f957d1431e4bd35f1f', text: () => import('./assets-chunks/cited_index_html.mjs').then(m => m.default)},
    'revistas/timeline/index.html': {size: 188910, hash: '0a59f2e08af0f469067aac9cb68c0362f0616c99bf0fe6a77bc1a28618c17dd7', text: () => import('./assets-chunks/revistas_timeline_index_html.mjs').then(m => m.default)},
    'autoridade/index.html': {size: 87803, hash: '8878349a4401a5f890a51ba6e155b6061e974cacfa31771fee7b24bd6bff2ecb', text: () => import('./assets-chunks/autoridade_index_html.mjs').then(m => m.default)},
    'perfil/index.html': {size: 96706, hash: 'cd9d0700fbcf6f5a9b306fec81fd72a208d9afcb5060642bdff4d0aa260e9e8e', text: () => import('./assets-chunks/perfil_index_html.mjs').then(m => m.default)},
    'doc/index.html': {size: 409734, hash: '7ef073c42c55d25ca228c82c904ce080fe071604e90a5de0c54d86c4635cded7', text: () => import('./assets-chunks/doc_index_html.mjs').then(m => m.default)},
    'tools_text/index.html': {size: 82782, hash: 'c08cb8f0ce998c676ba60b1e9a5a0f594d08a1c3403be21a0a9f075ee45e5d4f', text: () => import('./assets-chunks/tools_text_index_html.mjs').then(m => m.default)},
    'painel/index.html': {size: 79961, hash: 'aaeb40adcaac577c832d968b67b93972e995835e82f243abbf8ea0acfb43da57', text: () => import('./assets-chunks/painel_index_html.mjs').then(m => m.default)},
    'tools/normalize_cites/index.html': {size: 87779, hash: '682aba8b7c2206c03eecbe346125d83581a30f0645f53f743b965ff830fccfc6', text: () => import('./assets-chunks/tools_normalize_cites_index_html.mjs').then(m => m.default)},
    'statistics/index.html': {size: 87817, hash: '0b5c840572e8e56f435a6fcbcc937adefc6dfa60c6719a1824c2ca220ebe2d44', text: () => import('./assets-chunks/statistics_index_html.mjs').then(m => m.default)},
    'pensadores/index.html': {size: 183094, hash: 'ced1e8ffa8978e9257f25046aba57da22f47df061b9f01d61ead86f21ec4cba7', text: () => import('./assets-chunks/pensadores_index_html.mjs').then(m => m.default)},
    'revistas/avaliation/index.html': {size: 263530, hash: 'e946847576d3ae47b1b9ff5c90ec748ac80a24391793b387940e58ca712d7cf9', text: () => import('./assets-chunks/revistas_avaliation_index_html.mjs').then(m => m.default)},
    'styles-RNMQ53JV.css': {size: 357305, hash: '6Rc7g5bR3tk', text: () => import('./assets-chunks/styles-RNMQ53JV_css.mjs').then(m => m.default)}
  },
};
