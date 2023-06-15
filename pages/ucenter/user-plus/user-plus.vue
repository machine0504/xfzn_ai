<template>
	<view class="container">
		<view class="item_top">
			<text style="margin-top: 36px;font-size: 24px;color: #fff;font-weight: 400;display: block;">充值</text>
			<text style="margin-top: 24px;font-size: 24px;color: #fff;font-weight: 400;display: block;">幸福智能VIP用户</text>
			<text style="margin-top: 12px;font-size: 14px;color: #ddd;font-weight: 400;display: block;">人工智能问答推荐</text>
		</view>
		<view class="example">
			<text class="title">请根据具体需求选择费用</text>
			<view class="jglist">
				<view class="jzitem" v-for="(item,index) in jglist" :key="index" :class="item.class?item.class:''" @click="clickFn(index,item.vipLevel)">
					<text class="recommend" v-if="item.recommend">推荐</text>
					<text class="top">{{item.year}}年</text>
					<view class="center">
						<text class="rmb">￥</text>
						<text class="mx">{{item.jg}}</text>
					</view>
					<text class="bottom">
						原价{{item.yj}}
					</text>
				</view>
			</view>
		</view>
		<view class="wrap">
			<view class="item_bottom">
				<button class="btn" @click="fdcreateOrder">立即充值</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				vipLevel:1,
				jglist:[]
			}
		},
		onLoad() {

		},
		onPullDownRefresh() {

		},
		onReachBottom() {

		},
		onShow() {
			this.http.get('/wxPayInfo/get/price').then(res=>{
				this.jglist=res
				if(this.jglist&&this.jglist.length>0){
					this.jglist[0].class='setbg'
				}
			})
		},
		methods: {
			clickFn(index,vipLevel){
				this.vipLevel=vipLevel
				this.jglist.forEach((v,m)=>{
					if(m==index){
						v.class='setbg'
					}else{
						if(v.class){
							delete v.class
						}
					}
				})
				this.$forceUpdate()
			},
			fdcreateOrder(){
				this.http.put('/wxPayInfo/create/chat/vip/order',{
					"vipLevel":this.vipLevel,
					"openId":uni.getStorageSync('uni-id-pages-userInfo').grInfo.zw
				}).then(res=>{
						//微信支付
						uni.requestPayment({
							provider: 'wxpay',
							timeStamp: String(res.extendInfo.tiemStamp),
							nonceStr: res.extendInfo.randomStr,
							package:`prepay_id=${res.extendInfo.prepay_id}`,
							signType: 'MD5',
							paySign: res.extendInfo.paySign,
							success: res1=> {
								this.http.get('/wxPayInfo/query/status',{
									lsh:res.requestId,
									bitOrdId:res.extendInfo.orderNo
								},{notime:true}).then(res2=>{
									console.log(res2.status)
									if(res2.status==0){
										uni.showModal({
											title:'提示',
											content:'待支付',
											showCancel:false,
											success: (res3) => {}
										})
									}else if(res2.status==1){
										uni.showModal({
											title:'提示',
											content:'支付成功',
											showCancel:false,
											success: (res3) => {
												if(res3.confirm){
													this.http.get('/wxPayInfo/order/update/fww/vip').then(res4=>{
														uni.switchTab({
															url:'/pages/ucenter/ucenter'
														})
													})
												}
											}
										})
									}else if(res2.status==2){
										uni.showModal({
											title:'提示',
											content:'支付失败',
											showCancel:false,
											success: (res3) => {}
										})
									}else if(res2.status==3){
										uni.showModal({
											title:'提示',
											content:'支付关闭',
											showCancel:false,
											success: (res3) => {
												if(res3.confirm){
													uni.switchTab({
														url:'/pages/ucenter/ucenter'
													})
												}
											}
										})
									}else if(res2.status==5){
										uni.showModal({
											title:'提示',
											content:'支付失败,正在退款中...',
											showCancel:false,
											success: (res3) => {
												if(res3.confirm){
													uni.switchTab({
														url:'/pages/ucenter/ucenter'
													})
												}
											}
										})
									}
								})
							},
							fail: err=> {
								console.log('fail:' + JSON.stringify(err));
								uni.showToast({
									title:'请求取消或失败!',
									icon:'none',
									duration:3000
								})
							}
						})
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container{
		display: flex;
		align-items: center;
		flex-direction: column;
		width: 100%;
		height: 100vh;
		background-color: #f5f5f5;
		.item_top{
			width:100%;
			text-align: center;
			height: 35vh;
			background: linear-gradient(90deg, #00C6FB 0%, #005BEA 100%);
			opacity: 1;
			border-bottom-right-radius: 60px;
			border-bottom-left-radius: 60px;
			position: relative	
		}
		.example{
			width: 90%;
			height: 50vh;
			background-color: #ffffff;
			border-radius: 20px;
			position: absolute;
			top: 25vh;
			
			.title{
				font-size: 16px;
				color: #3b3b3b;
				font-weight: 400;
				font-family: PingFang SC-Regular, PingFang SC;
				display: block;
				margin-top: 30px;
				margin-left: 20px;
			}
			.jglist{
				width: calc(100% - 40px);
				margin: 0 20px;
				height: 111px;
				display: flex;
				justify-content: space-around;
				margin-top: 42px;
				.setbg{
					border: 2px solid #1926e4 !important;
					background-color: #f0f0f0;
				}
				.jzitem{
					width: 32%;
					height: 111px;
					border: 1px solid #E8E8E8;
					box-sizing: border-box;
					border-radius: 10px;
					display: flex;
					align-items: center;
					flex-direction: column;
					.recommend{
						display: block;
						width: 44px;
						height: 24px;
						background-color: #e15241;
						color: #fff;
						text-align: center;
						line-height: 24px;
						font-size: 14px;
						font-family: PingFang SC-Regular, PingFang SC;
						font-weight: 400;
						border-top-left-radius: 10px;
						border-bottom-right-radius: 10px;
						position: absolute;
						left: 20px;
						top: 88px;
					}
					.top{
						display: block;
						font-size: 14px;
						font-family: PingFang SC-Regular, PingFang SC;
						font-weight: bold;
						color: #000026;
						margin-top: 18px;
					}
					.center{
						.rmb{
							color:#243cc4 ;
						}
						.mx{
							font-size: 28px;
							font-family: PingFang SC-Semibold, PingFang SC;
							font-weight: 600;
							color: #243cc4;
						}
					}
					.bottom{
						text-decoration: line-through;
						font-size: 14px;
						font-family: PingFang SC-Regular, PingFang SC;
						font-weight: 400;
						color: #3B3B3B;
					}
				}
			}
		}
		.wrap{
			width: 100%;
			height: 20vh;
			position: fixed;
			bottom: 0;
			.item_bottom{
				width: 100%;
				height: 100%;
				display: flex;
				justify-content: center;
				align-items: center;
				.btn{
					width: 80%;
					height: 50px;
					background: #46B3FE;
					border-radius: 12px 12px 12px 12px;
					opacity: 1;
					font-size: 18px;
					font-family: PingFang SC-Semibold, PingFang SC;
					font-weight: 600;
					color: #FFFFFF;
				}
			}
		}
	}
</style>
