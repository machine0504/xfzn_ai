import Http from '@/https/https.js';
import Vue from 'vue'
const _this = Vue.prototype;
// #ifdef MP-WEIXIN
let pythonBaseurl ='';
const accountInfo = uni.getAccountInfoSync();
if(accountInfo.miniProgram.envVersion!='release'){
	//小程序正式版
	//pythonBaseurl = 'https://www.fangwinwin.com.cn:30999/aii';
	if(accountInfo.miniProgram.appId=='wxf4b71bacc76c4783'){//幸福智能
		pythonBaseurl = 'https://u113409-bd74-ebbe170b.westx.seetacloud.com:8443/aiiprod';
	}else if(accountInfo.miniProgram.appId=='wxa09454445f61d8f3'){//胡撸萌宠
		// pythonBaseurl = 'https://u113409-bd74-ebbe170b.westx.seetacloud.com:8443/hlmcprod';
		pythonBaseurl = 'https://u113409-83c6-be541783.westx.seetacloud.com:8443/hlmcprod';
	}	
}else{
	//pythonBaseurl = 'https://www.fangwinwin.com.cn:30999/aii';
	if(accountInfo.miniProgram.appId=='wxf4b71bacc76c4783'){
		pythonBaseurl = 'https://u113409-bd74-ebbe170b.westx.seetacloud.com:8443/aiitest';
	}else if(accountInfo.miniProgram.appId=='wxa09454445f61d8f3'){
		pythonBaseurl = 'https://u113409-83c6-be541783.westx.seetacloud.com:8443/hlmctest';
	}	
	//pythonBaseurl = 'https://34784h32y7.imdo.co';
}
var baseUrl='https://www.fangwinwin.com.cn:30999/hlmc-ui'
if(accountInfo.miniProgram.appId=='wxf4b71bacc76c4783'){//幸福智能
	if(accountInfo.miniProgram.envVersion !='release'){
		baseUrl='https://www.fangwinwin.com.cn/iinew-ui'
	}else{
		baseUrl='https://www.fangwinwin.com.cn:30999/iinew-ui'
	}
}else if(accountInfo.miniProgram.appId=='wxa09454445f61d8f3'){
	if(accountInfo.miniProgram.envVersion !='release'){
		baseUrl='https://www.fangwinwin.com.cn/hlmc-ui'
	}else{
		baseUrl='https://www.fangwinwin.com.cn:30999/hlmc-ui'
	}
}
// #endif
// #ifdef H5|APP
let pythonBaseurl ='https://u113409-bd74-ebbe170b.westx.seetacloud.com:8443/aiiprod';
let baseUrl ='https://www.fangwinwin.com.cn/iinew-ui'
// #endif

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
	getResult:(data,config) => Http.post('/appfaceication/getResult', data, config),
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
	 * 获取订单金额
	 * @author 王小天
	 * @param {Object} data 请求的data
	 * @param {Object} config 配置object
	 */
	getOrderJe:(data,config) => Http.post('/sfzj/member/package', data, config),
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
	 * 模型训练列表
	 * @author 王小天
	 */
	queryTrainList:(data,config) => Http.post('/model/application/queryTrainList', data, config),
	/**
	 * 模型训练
	 * @author 王小天
	 */
	submitTrain:(data,config) => Http.post('/model/application/submitTrain', data, config),
	/**
	 * 模型预测上传数据
	 * @author 王小天
	 */
	uploadFile4exeModelV2:(data,config) => Http.post(pythonBaseurl+'/uploadFile4exeModelV2', data, config),
	/**
	 * 模型预测 
	 * @author 王小天
	 */
	prediction:(data,config) => Http.post('/model/application/prediction', data, config),
	/**
	 * 模型发布
	 * @author 王小天
	 */
	deployment:(data,config) => Http.post('/model/application/updateTrainStatus', data, config),
	/**
	 * 应用修改
	 * @author 王小天
	 */
	upAppName:(data,config) => Http.post('/model/application/upAppName', data, config),
	/**
	 * 应用详情
	 * @author 王小天
	 */
	queryModelAppDetail:(data,config) => Http.post('/model/application/queryModelAppDetail', data, config),
	/**
	 * 删除模型
	 * @param {Object} data 请求的data
	 * @param {String} data.ywbh 业务编号
	 * @param {String} data.modelId 模型ID
	 * @param {Object} config 配置object
	 * @author 王小天
	 */
	delTrainModel:(data,config) => Http.post('/model/application/delTrainModel', data, config),
	/**
	 * 删除应用
	 * @param {Object} data 请求的data
	 * @param {String} data.ywbh 业务编号
	 * @param {Object} config 配置object
	 * @author 王小天
	 */
	delModelApp:(data,config) => Http.post('/model/application/delModelApp', data, config),
	/**
	 * 摄像头绑定应用
	 * @param {Object} data 请求的data
	 * @param {String} data.ywbh 业务编号
	 * @param {String} data.appid 小模型应用id
	 * @param {String} data.equid 设备id
	 * @param {Object} config 配置object
	 * @author 王小天
	 */
	appBindEquipment:(data,config) => Http.post('/model/application/appBindEquipment', data, config),
	/**
	 * 摄像头解除应用
	 * @param {Object} data 请求的data
	 * @param {String} data.ywbh 业务编号
	 * @param {String} data.appid 小模型应用id
	 * @param {String} data.equid 设备id
	 * @param {Object} config 配置object
	 * @author 王小天
	 */
	appRemoveEquipment:(data,config) => Http.post('/model/application/appRemoveEquipment', data, config),
	/**
	 * 查询推理结果
	 * @param {Object} data 请求的data
	 * @param {String} data.ywxlxh 业务细类序号（可以不传，不传就查全部）
	 * @param {String} data.ywbh 业务编号，非必填（一个应用有唯一的编号，实际是查询的这个应用的推理结果）
	 * @param {String} data.equid 设备id(非必填，主要是摄像头抓取的要用到)
	 * @param {String} data.pageNum 分页第几页
	 * @param {String} data.pageSize 分页每页多少条
	 * @param {Object} config 配置object
	 * @author 王小天
	 */
	queryAppResult:(data,config) => Http.post('/model/application/queryAppResult', data, config),
	/**
	 * 查询单个摄像头信息
	 * @param {Object} data 请求的data
	 * @param {String} data.state 个人序号
	 * @param {String} data.deviceSerial 业务序号
	 * @param {String} data.channelNo 设备通道
	 * @param {Object} config 配置object
	 * @author 王小天
	 */
	getDeviceInfo:(data,config) => Http.post('/business/camera/getDeviceInfo', data, config),
	/**
	 * 模型分类上传图片
	 * @author 李成洪
	 */
	// uploadFile4ModelList:(data,config) => Http.post(pythonBaseurl+'/addDataSetsV2', data, config),
	uploadFile4ModelList:(data,config) => Http.post(baseUrl + '/dataSets/addDataSets', data, config),
	/**
	 * 模型分类删除
	 * @author 李成洪
	 */
	DeleteModelList:(data,config) => Http.post(pythonBaseurl+'/delDataSetsV2', data, config),
}