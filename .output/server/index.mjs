globalThis.__nitro_main__ = import.meta.url;
import { n as serve, t as NodeResponse } from "./_libs/srvx.mjs";
import { i as toEventHandler, n as defineHandler, o as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { i as withoutTrailingSlash, n as joinURL, r as withLeadingSlash, t as decodePath } from "./_libs/ufo.mjs";
import { promises } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
// #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
// node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
// #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/google692770fa59601da2.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"35-428TOJ/HkWhfQ+y57KMdmqfX+M8\"",
		"mtime": "2026-12-23T22:52:46.880Z",
		"size": 53,
		"path": "../public/google692770fa59601da2.html"
	},
	"/grand-auto-luxe-dz-v1.2.0.zip": {
		"type": "application/zip",
		"etag": "\"80000-TJCaMxv9Gut+s26pSctoZ/rSxcQ\"",
		"mtime": "2026-12-23T22:52:46.881Z",
		"size": 524288,
		"path": "../public/grand-auto-luxe-dz-v1.2.0.zip"
	},
	"/assets/AnalyzeWithGrandouButton-BhPYNAUm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd8-a6uO2PDseP7Nk/kkN2krT45g/gY\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 3032,
		"path": "../public/assets/AnalyzeWithGrandouButton-BhPYNAUm.js"
	},
	"/assets/PremiumPaywallModal-m9-PVHtz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2be8-//xapwSJtbPtOWdGYXws1tfRTBk\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 11240,
		"path": "../public/assets/PremiumPaywallModal-m9-PVHtz.js"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"32a-pzr8i7UmzYGQ3JOwgirjplzuKjc\"",
		"mtime": "2026-12-23T22:52:46.880Z",
		"size": 810,
		"path": "../public/sitemap.xml"
	},
	"/assets/arrow-left-CZ4xxz_9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"195-BjOVwwPa/7cFY8Ppi3pGr9I4JrA\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 405,
		"path": "../public/assets/arrow-left-CZ4xxz_9.js"
	},
	"/assets/arrow-right-BQ9FPCIo.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"197-f7bCSdpZc5iG+De77IkLSz0nJtg\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 407,
		"path": "../public/assets/arrow-right-BQ9FPCIo.js"
	},
	"/assets/bookmark-DqtOS-q0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cb-hGMi/HcM/8m0PwhstwVoArMxe2A\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 459,
		"path": "../public/assets/bookmark-DqtOS-q0.js"
	},
	"/assets/auth-BkLLtgBN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5238-C7MIGbQh8DhGxrV3yVkeE2vNsJA\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 21048,
		"path": "../public/assets/auth-BkLLtgBN.js"
	},
	"/assets/brands-DawE0bmC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"837e-GmxgBYCK07d8YsQXqXr8S4OP6Y8\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 33662,
		"path": "../public/assets/brands-DawE0bmC.js"
	},
	"/assets/car-B7NYyo03.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2af-NADP7rTBiWo6N0ry3U+Jbb3vLBM\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 687,
		"path": "../public/assets/car-B7NYyo03.js"
	},
	"/assets/admin-Dg4LZAFV.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2d686-x93SBAE3NFne6KCZx2EGhyVyyjY\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 185990,
		"path": "../public/assets/admin-Dg4LZAFV.js"
	},
	"/assets/calendar-D3603q2W.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"223-vsCN5zJIM4g0Jj3rmzmC4jSKWss\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 547,
		"path": "../public/assets/calendar-D3603q2W.js"
	},
	"/assets/chevron-right-WFITquRI.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"16f-SKoNvd31oxL0AGERrEL04NR5A6k\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 367,
		"path": "../public/assets/chevron-right-WFITquRI.js"
	},
	"/assets/checkout-CeNsmXgZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c59-BSP3wu2eKtb/B2sJTguEZbjPd14\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 3161,
		"path": "../public/assets/checkout-CeNsmXgZ.js"
	},
	"/assets/circle-HDLJWT3I.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"169-OiZ3FbbWjWIgzW+rrunUuZUE09c\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 361,
		"path": "../public/assets/circle-HDLJWT3I.js"
	},
	"/assets/circle-alert-VM9iR_Ag.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"225-YJ1x5WUPNHLTTvBfaYp9eX4ZXYw\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 549,
		"path": "../public/assets/circle-alert-VM9iR_Ag.js"
	},
	"/assets/circle-check-C2NGqqMp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ac-aYJ9kZiJOOuiGPWKMLtPsocfv8U\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 428,
		"path": "../public/assets/circle-check-C2NGqqMp.js"
	},
	"/assets/clock-wLRpvyGM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"197-VXc54t6PoJf5EZL9ixhOPoEOWdo\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 407,
		"path": "../public/assets/clock-wLRpvyGM.js"
	},
	"/assets/cloudinary-DDCw24Jw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"842-pKpAvamPNkt3CtsVKWYitm+iJ6M\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 2114,
		"path": "../public/assets/cloudinary-DDCw24Jw.js"
	},
	"/assets/copy-Yu-Mvi8k.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e1-ktE1zjnviEaNHTl0WyD+h9LJ5sM\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 481,
		"path": "../public/assets/copy-Yu-Mvi8k.js"
	},
	"/assets/check-BNZ-nzem.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15b-EGwbd/b7UxznpHNDj5SZJzKpXUo\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 347,
		"path": "../public/assets/check-BNZ-nzem.js"
	},
	"/assets/carousel-q8FusTaz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"cdf9-NnDexKfvuCw2GxfnMD43sb50nDw\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 52729,
		"path": "../public/assets/carousel-q8FusTaz.js"
	},
	"/assets/ChatDialog-w2TFZwVC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ce7-7kreQzDwI7J2JHfgjKYayb2NYjM\"",
		"mtime": "2026-12-23T22:52:43.285Z",
		"size": 7399,
		"path": "../public/assets/ChatDialog-w2TFZwVC.js"
	},
	"/my-logo.png.PNG": {
		"type": "image/png",
		"etag": "\"8118c-VbrAjmF4AIDib4lbxwCd47qbQKU\"",
		"mtime": "2026-12-23T22:52:46.881Z",
		"size": 528780,
		"path": "../public/my-logo.png.PNG"
	},
	"/assets/dist-BV_fkGZC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"271b-4X6u9It+LE/B60GDW24PKumdIlQ\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 10011,
		"path": "../public/assets/dist-BV_fkGZC.js"
	},
	"/assets/eye-2cyaNQ_7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1ea-afpsYWAiCdnRpZwd8e+/4dX5Ow4\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 490,
		"path": "../public/assets/eye-2cyaNQ_7.js"
	},
	"/assets/flag-D0TPrGMp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1db-EYHwIpSbLbqbwx6ybJOeBhqw2Kk\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 475,
		"path": "../public/assets/flag-D0TPrGMp.js"
	},
	"/assets/dist-BNRDSde8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"502c-2PrRSfGnR3kYpH/s87mMJ0ppKMk\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 20524,
		"path": "../public/assets/dist-BNRDSde8.js"
	},
	"/assets/heart-CcejAIMT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e1-WHfpngl+zh1hU6Gpvrv+Cb2KwAI\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 481,
		"path": "../public/assets/heart-CcejAIMT.js"
	},
	"/assets/es-Cdhfastm.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"61fd-3F6TvNxSzCX0jvqcuYxAnJEqfIM\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 25085,
		"path": "../public/assets/es-Cdhfastm.js"
	},
	"/assets/inbox-B-u4ToKG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"206-KIlqqeYZhcTCjWGJfb19FDypPnI\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 518,
		"path": "../public/assets/inbox-B-u4ToKG.js"
	},
	"/assets/loader-5sWdKBdz.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2dd-/JTBUEchrPyzhG3WKOpJwtAP3O8\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 733,
		"path": "../public/assets/loader-5sWdKBdz.js"
	},
	"/assets/lock-BiOXXuYK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1c3-ZdnvSLklCn2AoFNH0T+pJj0xSuk\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 451,
		"path": "../public/assets/lock-BiOXXuYK.js"
	},
	"/assets/map-pin-Dhi_jYku.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f3-ffkfoxs42jJvxIk4B3M5bKtv04Y\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 499,
		"path": "../public/assets/map-pin-Dhi_jYku.js"
	},
	"/assets/messages-5Rff-7cS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"22e6-d0XJwvIJVMPpKCl2l1LCp8N3vN4\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 8934,
		"path": "../public/assets/messages-5Rff-7cS.js"
	},
	"/assets/my-appointments-Dp5hXsU2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2c7f-4bPYDvgQldqBqy6o45r8947i4fc\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 11391,
		"path": "../public/assets/my-appointments-Dp5hXsU2.js"
	},
	"/assets/my-listings-rempPYve.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e3bd-xEsFIdgxVvZx/rCpLQSlyCejNSg\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 58301,
		"path": "../public/assets/my-listings-rempPYve.js"
	},
	"/assets/pencil-C5ktLCh3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1fe-nWPdQFpWNEXg1z2+Q/4l0vJc/VA\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 510,
		"path": "../public/assets/pencil-C5ktLCh3.js"
	},
	"/assets/label-Dw8rM-9Z.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4fe-H5KgUCbLwJf7XgiTGjzDJsPJzVM\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 1278,
		"path": "../public/assets/label-Dw8rM-9Z.js"
	},
	"/assets/listing-interactions-gbWLCqy3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"262-0EXErB+2Rcgbid1UcYVxCa+cZgE\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 610,
		"path": "../public/assets/listing-interactions-gbWLCqy3.js"
	},
	"/assets/play-ZnEaJDjr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"19b-ZTY38V9W6DR4hfjuQhm16vTIn78\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 411,
		"path": "../public/assets/play-ZnEaJDjr.js"
	},
	"/assets/edit-listing._id-mX8SCVNN.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2dba-P3mdNKXeTq0zRgDf6EgbVfzcg3Q\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 11706,
		"path": "../public/assets/edit-listing._id-mX8SCVNN.js"
	},
	"/assets/post-reel-CW0lPlhZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3658-TJGKjjOnZodZVys8pKWuTLIwNE8\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 13912,
		"path": "../public/assets/post-reel-CW0lPlhZ.js"
	},
	"/assets/post-o0gnxBkk.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"be4f-1vVp/KeM5/Z1OEXGcvnfK1+lgCw\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 48719,
		"path": "../public/assets/post-o0gnxBkk.js"
	},
	"/assets/plans-Bi08Vasq.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"42de-PHsufpnUlXCo/eDsLttlJ5yXODo\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 17118,
		"path": "../public/assets/plans-Bi08Vasq.js"
	},
	"/assets/pin-DQ3oF8ch.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23e-vad2lNiIB1Pg8otgei6W53HrLQc\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 574,
		"path": "../public/assets/pin-DQ3oF8ch.js"
	},
	"/assets/external-link-DAsZS2_2.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"208-GA9tUityLLeP4iPdhhHb1NUVSNQ\"",
		"mtime": "2026-12-23T22:52:43.286Z",
		"size": 520,
		"path": "../public/assets/external-link-DAsZS2_2.js"
	},
	"/assets/post-story-D-2-LWqa.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3623-I+D2Jsxi6PlN4quHSTAVqYkzqVE\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 13859,
		"path": "../public/assets/post-story-D-2-LWqa.js"
	},
	"/assets/reels-Df2NDUWC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a87-MQzV8lMJ+4enojKxaWobX0L1iOU\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 27271,
		"path": "../public/assets/reels-Df2NDUWC.js"
	},
	"/assets/select-B1RJxbTK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"d150-ln+ACL1foIEVsA01LZPqk7h+HAU\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 53584,
		"path": "../public/assets/select-B1RJxbTK.js"
	},
	"/assets/progress-R5hWBDVt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"131e-Ad90Q4vQqRih7eBoBJuM3oOR87s\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 4894,
		"path": "../public/assets/progress-R5hWBDVt.js"
	},
	"/assets/rotate-ccw-Df2XVcsF.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b8-qUGjZ6N5aik4SQwRDdpX4a0umpI\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 440,
		"path": "../public/assets/rotate-ccw-Df2XVcsF.js"
	},
	"/assets/unified-inbox-DWweAKUx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"28d8-/TewYr4xkv5AWRihQ+Xo7HT+I4g\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 10456,
		"path": "../public/assets/unified-inbox-DWweAKUx.js"
	},
	"/assets/tabs-8H4l8TLp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1cc6-SdOZjaOWAo9nKd61WpiIXSUCVKE\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 7366,
		"path": "../public/assets/tabs-8H4l8TLp.js"
	},
	"/assets/seller._id-DMSCI-wh.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"bd5b-2IyTqNfDG1w0I4k+WaFpE7Q34CY\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 48475,
		"path": "../public/assets/seller._id-DMSCI-wh.js"
	},
	"/assets/vehicle-engagement-CQoxSAcb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"113c-62X8eaL6JLjzajfdc19G1VtYny8\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 4412,
		"path": "../public/assets/vehicle-engagement-CQoxSAcb.js"
	},
	"/assets/wilayas-c74E6ws_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"c2f-truh2wl4U6ObCDSMNJnzP2EK+0k\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 3119,
		"path": "../public/assets/wilayas-c74E6ws_.js"
	},
	"/assets/routes-Clu1qbuU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"134af-+NAOW8v3auNj60E9IouMYFeU558\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 79023,
		"path": "../public/assets/routes-Clu1qbuU.js"
	},
	"/assets/shield-check-CRcRhcso.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"234-OK/082p9qVSCEzl1egcuQsRHAo4\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 564,
		"path": "../public/assets/shield-check-CRcRhcso.js"
	},
	"/assets/styles-DdDT85Fo.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"28ec0-iuMYtd6g5RQXa0Q2Fs2ScJ7mE8w\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 167616,
		"path": "../public/assets/styles-DdDT85Fo.css"
	},
	"/assets/vehicle._id-BVkTEFGZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"ef8e-lDFK/nuwDc1+HRLISreDjtanlq8\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 61326,
		"path": "../public/assets/vehicle._id-BVkTEFGZ.js"
	},
	"/assets/privacy-DKxHksic.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"29c1-vlvxCgzDbCK8J2SjnwnasPL11Qg\"",
		"mtime": "2026-12-23T22:52:43.287Z",
		"size": 10689,
		"path": "../public/assets/privacy-DKxHksic.js"
	},
	"/assets/aistudio/Screenshot_20261223_231021_Chrome_d8143354.jpg": {
		"type": "image/jpeg",
		"etag": "\"363ae-uMmFVkcjz58h0IJct9ohWmU4tnM\"",
		"mtime": "2026-12-23T22:52:46.880Z",
		"size": 222126,
		"path": "../public/assets/aistudio/Screenshot_20261223_231021_Chrome_d8143354.jpg"
	},
	"/assets/aistudio/Screenshot_20261223_232615_Chrome_9f83ef21.jpg": {
		"type": "image/jpeg",
		"etag": "\"927a7-5cpMy49QwdaLAzdydPxglQcU0wA\"",
		"mtime": "2026-12-23T22:52:46.881Z",
		"size": 599975,
		"path": "../public/assets/aistudio/Screenshot_20261223_232615_Chrome_9f83ef21.jpg"
	},
	"/assets/index-Bj2UtqPW.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2fa26d-ze5mClZLEZogyBJ+WETL1qHdt4s\"",
		"mtime": "2026-12-23T22:52:43.285Z",
		"size": 3121773,
		"path": "../public/assets/index-Bj2UtqPW.js"
	}
};
// #nitro/virtual/public-assets-node
function readAsset(id) {
	const serverDir = dirname(fileURLToPath(globalThis.__nitro_main__));
	return promises.readFile(resolve(serverDir, public_assets_data_default[id].path));
}
// #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
function getAsset(id) {
	return public_assets_data_default[id];
}
// node_modules/nitro/dist/runtime/internal/static.mjs
var METHODS = /* @__PURE__ */ new Set(["HEAD", "GET"]);
var EncodingMap = {
	gzip: ".gz",
	br: ".br",
	zstd: ".zst"
};
var static_default = defineHandler((event) => {
	if (event.req.method && !METHODS.has(event.req.method)) return;
	let id = decodePath(withLeadingSlash(withoutTrailingSlash(event.url.pathname)));
	let asset;
	const encodings = [...(event.req.headers.get("accept-encoding") || "").split(",").map((e) => EncodingMap[e.trim()]).filter(Boolean).sort(), ""];
	for (const encoding of encodings) for (const _id of [id + encoding, joinURL(id, "index.html" + encoding)]) {
		const _asset = getAsset(_id);
		if (_asset) {
			asset = _asset;
			id = _id;
			break;
		}
	}
	if (!asset) {
		if (isPublicAssetURL(id)) {
			event.res.headers.delete("Cache-Control");
			throw new HTTPError({ status: 404 });
		}
		return;
	}
	if (encodings.length > 1) event.res.headers.append("Vary", "Accept-Encoding");
	if (event.req.headers.get("if-none-match") === asset.etag) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	const ifModifiedSinceH = event.req.headers.get("if-modified-since");
	const mtimeDate = new Date(asset.mtime);
	if (ifModifiedSinceH && asset.mtime && new Date(ifModifiedSinceH) >= mtimeDate) {
		event.res.status = 304;
		event.res.statusText = "Not Modified";
		return "";
	}
	if (asset.type) event.res.headers.set("Content-Type", asset.type);
	if (asset.etag && !event.res.headers.has("ETag")) event.res.headers.set("ETag", asset.etag);
	if (asset.mtime && !event.res.headers.has("Last-Modified")) event.res.headers.set("Last-Modified", mtimeDate.toUTCString());
	if (asset.encoding && !event.res.headers.has("Content-Encoding")) event.res.headers.set("Content-Encoding", asset.encoding);
	if (asset.size > 0 && !event.res.headers.has("Content-Length")) event.res.headers.set("Content-Length", asset.size.toString());
	return readAsset(id);
});
// #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_0jRgqU = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_0jRgqU
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
var globalMiddleware = [toEventHandler(static_default)].filter(Boolean);
// node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new NodeResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
// #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
// #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~middleware"].push(...globalMiddleware);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		middleware.push(...h3App["~middleware"]);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
// node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
// node_modules/nitro/dist/runtime/internal/error/hooks.mjs
function _captureError(error, type) {
	console.error(`[${type}]`, error);
	useNitroApp().captureError?.(error, { tags: [type] });
}
function trapUnhandledErrors() {
	process.on("unhandledRejection", (error) => _captureError(error, "unhandledRejection"));
	process.on("uncaughtException", (error) => _captureError(error, "uncaughtException"));
}
// #nitro/virtual/tracing
var tracingSrvxPlugins = [];
// node_modules/nitro/dist/presets/node/runtime/node-server.mjs
var _parsedPort = Number.parseInt(process.env.NITRO_PORT ?? process.env.PORT ?? "");
var port = Number.isNaN(_parsedPort) ? 3e3 : _parsedPort;
var host = process.env.NITRO_HOST || process.env.HOST;
var cert = process.env.NITRO_SSL_CERT;
var key = process.env.NITRO_SSL_KEY;
var nitroApp = useNitroApp();
serve({
	port,
	hostname: host,
	tls: cert && key ? {
		cert,
		key
	} : void 0,
	fetch: nitroApp.fetch,
	plugins: [...tracingSrvxPlugins]
});
trapUnhandledErrors();
var node_server_default = {};
export { node_server_default as default };
