//封装工具

import Scan from "./scan.js";
import ObjUrl from "./objUrl.js";
import Face from "./face.js";
import Uuid from "./uuid.js";
import Sha1 from "./sha1.js";
import WxInit from "./wxInit.js";
import Pay from "./pay.js";
import Env from "./env.js";
import Round from "./round.js";
import Rules from "./rules.js";
import Price from "./price.js";
import Arith from "./arith.js";
import IdcardCheck from "./idcardcheck.js"


export default {
	...Scan,
	...ObjUrl,
	...Face,
	...Uuid,
	...Sha1,
	...WxInit,
	...Pay,
	...Env,
	...Rules,
	...Price,
	...Arith,
	...IdcardCheck
}
