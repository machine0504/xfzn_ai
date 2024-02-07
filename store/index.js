import Vue from 'vue'
import Vuex from 'vuex'

import moduleLogin from '@/store/modules/login.js'
import moduleGrInfo from '@/store/modules/grInfo.js'
import moduleFace from '@/store/modules/face.js'
import moduleWebCam from '@/store/modules/webCam.js'

Vue.use(Vuex)
export default new Vuex.Store({
	modules:{
		moduleLogin,
		moduleGrInfo,
		moduleFace,
		moduleWebCam
	}
})
