// #ifndef VUE3
import Vue from 'vue';
import App from './App';
import store from './store/index.js';
import Utils from "./utils/index.js";
import Https from "./https/https.js";
import Apis from "./https/apis.js";
import Common from './common/index.js';

Vue.prototype.$onLaunched = new Promise(resolve => {
	Vue.prototype.$isResolve = resolve
})

//引入returnTop组件
import returnTop from './components/returnTop/returnTop.vue';
Vue.component('u-returnTop',returnTop)


Vue.config.productionTip = false

App.mpType = 'app'
Vue.prototype.$util = Utils;
Vue.prototype.$http = Https;
Vue.prototype.$api = Apis;
Vue.prototype.$com = Common;


const app = new Vue({
	store,
  ...App
})
app.$mount()
// #endif