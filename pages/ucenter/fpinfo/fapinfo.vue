<template>
	<view class="content">
		<view class="wrap">
			<view class="item">
				<view class="text">
					发票类型
				</view>
				<view class="tag-view">
					电子普通发票
				</view>
			</view>
			<view class="item">
				<view class="text">
					抬头类型
				</view>
				<view :class="item.class" v-for="(item,index) in slist" :key="index" @click="selectType(index)">
					{{item.type}}
				</view>
			</view>
			<view class="item">
				<view class="text">
					邮箱账号
				</view>
				<view class="input">
					<uni-easyinput class="uni-mt-5" trim="all" v-model="yxdz" placeholder="请输入内容" :inputBorder="false" type="number"></uni-easyinput>
				</view>
			</view>
			<view class="item" v-if="dwshow">
				<view class="text">
					抬头名称
				</view>
				<view class="input">
					<uni-easyinput class="uni-mt-5" trim="all" v-model="dwqch" placeholder="请输入内容" :inputBorder="false" type="number"></uni-easyinput>
				</view>
			</view>
			<view class="item" v-if="dwshow">
				<view class="text">
					单位税号
				</view>
				<view class="input">
					<uni-easyinput class="uni-mt-5" trim="all" v-model="zjhm" placeholder="请输入内容" :inputBorder="false" type="number"></uni-easyinput>
				</view>
			</view>
			<view class="item">
				<button type="primary" class="btn" @click="fdcreateOrder">确认</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				slist:[
					{
						type:'个人',
						class:'tag-view'
					},
					{
						type:'单位',
						class:'normal-tag'
					}
				],
				yxdz:'',
				dwqch:'',
				zjhm:'',
				dwshow:false,
				vipLevel:''
			}
		},
		onLoad(option) {
			this.vipLevel=option.vipLevel
		},
		onShow() {
			if(uni.getStorageSync('fpinfo')){
				this.yxdz=uni.getStorageSync('fpinfo').yxdz
				this.dwqch=uni.getStorageSync('fpinfo').dwqch
				this.zjhm=uni.getStorageSync('fpinfo').zjhm
			}
		},
		methods:{
			selectType(index){
				if(index==1){
					this.dwshow=true
				}else{
					this.dwshow=false
				}
				this.slist.forEach((v,m)=>{
					if(m===index){
						v.class='tag-view'
					}else{
						v.class='normal-tag'
					}
				})
			},
			fdcreateOrder(){
				//校验邮箱格式
				var emailReg = /^\w{3,}(\.\w+)*@[A-z0-9]+(\.[A-z]{2,5}){1,2}$/;
				if(emailReg.test(this.yxdz)){
					if(this.dwshow){
						if(this.dwqch&&this.zjhm){
							uni.setStorage({
								key: "fpinfo",
								data:{
									yxdz:this.yxdz,
									dwqch:this.dwqch,
									zjhm:this.zjhm
								}
							})
							this.http.put('/wxPayInfo/create/chat/vip/order',{
								"dwKp":{
									"dwqch":this.dwqch,
									"zjhm":this.zjhm
								},
								"yxdz":this.yxdz,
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
						}else{
							uni.showToast({
								title:'抬头名称或单位税号不能为空',
								duration:3000
							})
						}
					}else{
						uni.setStorage({
							key: "fpinfo",
							data:{
								yxdz:this.yxdz,
								dwqch:this.dwqch,
								zjhm:this.zjhm
							}
						})
						this.http.put('/wxPayInfo/create/chat/vip/order',{
							"yxdz":this.yxdz,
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
				}else{
					uni.showToast({
						title:'邮箱格式不正确',
						duration:3000
					})
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content{
		padding: 16px 0 0 0;
		background-color: #eeeeee;
		min-height: 100vh;
		.wrap{
			background-color: #ffffff;
			padding: 0 16px 16px 16px;
			.item{
				display: flex;
				align-items: center;
				padding: 16px 0 0 0;
				.text{
					color: #ccc;
					margin-right: 8px;
				}
				.tag-view{
					margin-right: 16px;
					width: auto;
					padding: 4px 20px;
					height: 16px;
					border-radius: 12px;
					color: #F44336;
					text-align: center;
					line-height: 16px;
					border: 2px solid #F44336;
					background-color: #FFCDD2;
					font-weight: 500;
					font-size: 12px;
				}
				.normal-tag{
					margin-right: 16px;
					width: auto;
					padding: 4px 20px;
					height: 16px;
					border-radius: 12px;
					color: #000000;
					text-align: center;
					line-height: 16px;
					background-color: #eeeeee;
					font-size: 12px;
				}
				.input{
					min-width: 200px;
					width: 70%;
				}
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