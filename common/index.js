//封装公共

import Loading from "./loading.js";
import Modal from "./modal.js";
import Toast from "./toast.js";
import Sso from "./sso.js";
import InterceptFn from "./intercept-fn.js";
import SubscribeStateFn from "./subscribe.js";
import Xcxname from "./xcx_name.js";



export default {
	...Loading,
	...Modal,
	...Toast,
	...Sso,
	...InterceptFn,
	...SubscribeStateFn,
	...Xcxname
}