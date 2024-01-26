import Vue from 'vue';
const _this = Vue.prototype;

/**
 * 支付 小程序
 * 流程  1.支付 2.查询状态
 * @author 王小天
 * @param {Object} payObj 微信下程序支付
 */
const pay = ( payObj ) => {
	return new Promise( ( resolve, reject ) => {
		uni.requestPayment( {
			provider: 'wxpay',
			timeStamp: `${payObj.extendInfo.tiemStamp}`,
			nonceStr: payObj.extendInfo.randomStr,
			package: `prepay_id=${payObj.extendInfo.prepay_id}`,
			signType: 'MD5',
			paySign: payObj.extendInfo.paySign,
			success: async ok => {
				let getCount = 5, getIndex = 0, time = 500, timer = null;
				let PollFn = async ()=>{
					getIndex++;
					await _this.$api.getOrderStatus( {lsh: payObj.requestId,bitOrdId: payObj.extendInfo.orderNo} ).then( async res => {
						if ( res.status == 1 ) {
							if ( timer ) {
								clearTimeout( timer )
							};
							resolve( '支付成功!' );
						} else {
							if ( getIndex === getCount ) {
								if ( timer ) {
									clearTimeout( timer )
								};
								reject( '查询失败!' );
							} else {
								if ( timer ) {
									clearTimeout( timer )
								};
								timer = setTimeout( async ( ) => {
									await PollFn( payObj )
								}, time )
							}
						}
					} ).catch( async err => {
						if ( getIndex === getCount ) {
							if ( timer ) {
								clearTimeout( timer )
							};
							reject( '查询失败!' );
						} else {
							if ( timer ) {
								clearTimeout( timer )
							};
							timer = setTimeout( async ( ) => {
								await PollFn( payObj )
							}, time )
						}
					} )
				}
				PollFn();
			},
			fail: async fail => {
				reject( '支付失败或取消!' );
			}
		} )
	} )
}

/**
 * 支付 结果查询
 * @author 王小天
 * @param {Object} getObj 
 */
const getOrderStatusFn = async ( getObj ) => {
	
}
export default {
	pay
}
