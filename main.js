import App from './App'
import i18n from './lang/i18n'
import store from './store'

// #ifndef VUE3
import Vue from 'vue'
import {myRequest} from './common/request.js'
import http from "./common/http.js"
Vue.prototype.myRequest=myRequest
Vue.prototype.http=http
Vue.config.productionTip = false
Vue.prototype.$store = store
App.mpType = 'app'
//引入returnTop组件
import returnTop from './components/returnTop/returnTop.vue'
Vue.component('u-returnTop',returnTop)
//公共方法的JS
import fww from './common/index.js'
Vue.prototype.$fww = fww;
const app = new Vue({
	store,
	i18n,
	...App
})
app.$mount()
// #endif


// #ifdef VUE3
import {createSSRApp} from 'vue'

export function createApp() {
	const app = createSSRApp(App)
	app.use(i18n)
	app.use(store)
	return {app}
}
// #endif
