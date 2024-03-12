import Http from '@/https/https.js';
const pythonBaseurl ='';
const accountInfo = uni.getAccountInfoSync();
if(accountInfo.miniProgram.envVersion=='release'){
	//小程序正式版
	pythonBaseurl = 'https://u113409-ac76-d25f80c2.westx.seetacloud.com:8443/uploadFile4exeModel';
}else{
	//pythonBaseurl = 'https://u113409-8015-ff46004b.westx.seetacloud.com:8443/uploadFile4exeModel';
	pythonBaseurl = 'https://u113409-8015-ff46004b.westx.seetacloud.com:8443/uploadFile4exeModel';
}
export default {
	/**
	 * 获取手机验证码
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	sendUserVerifyCode:(data,config) => Http.post('/user/sendUserVerifyCode', data, config),
	/**
	 * 手机验证码快捷登录
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	login:(data,config) => Http.post('/zt/gr/loginByWxxcx', data, config),
	/**
	 * 获取登录用户的个人信息
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	getLoginedUserInfo:(data,config) => Http.get('/zt/gr/getSession', data, config),
	/**
	 * 更新用户信息
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	updateLoginedUserInfo:(data,config) => Http.post('/user/updateLoginedUserInfo', data, config),
	/**
	 * 绑定用户
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	linkAccount:(data,config) => Http.post('/user/assignWxUserToLxdh', data, config),
	/**
	 * 获取faceid实名认证的token biz_id
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	getFaceIDtoken:(data,config) => Http.post('/appfaceication/getFaceIDtoken', data, config),
	/**
	 * 获取认证的结果
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	getResult:(data,config) => Http.post('/appfaceication/getFaceIDResult', data, config),
	/**
	 * 获取vip信息
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	getVip:(data,config) => Http.get('/user/get/vip/info', data, config),
	/**
	 * 获取vip服务列表
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	getVipList:(data,config) => Http.get('/sfzj/member/package', data, config),
	/**
	 * 创建订单
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	createVipOrder:(data,config) => Http.post('/sfzj/member/topup', data, config),
	/**
	 * 查询订单状态
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	getOrderStatus:(data,config) => Http.get('/sfzj/member/status', data, config),
	/**
	 * 查询消息模板
	 * @author 王小天
	 */
	queryMsgTmplates:(data,config) => Http.get('/message/queryMsgTmplates', data, config),
	
	/**
	 * 模型预测上传数据
	 * @author 王小天
	 */
	uploadFile4exeModelV2:(data,config) => Http.post(pythonBaseurl+'/sfzj/member/topup', data, config),
}