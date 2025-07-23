<template>
	<view>
		<!-- user -->
		<view class="fww-user uni-px-13 uni-pb-5 sticky" :style="{'--sticky-top':'0px'}">
			<view class="fww-user-r">
				<view class="user-img">
					<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/avtar.png" mode="scaleToFill"></image>
				</view>
				<template v-if="grInfo.smrz=='1'">
					<view class="user-span">
						<text>已实名</text>
					</view>
				</template>
				<template v-else>
					<view class="user-span">
						<text>未实名</text>
					</view>
				</template>
			</view>
			<view class="fww-user-l">
				<template v-if="isLogin">
					<view class="c" style="font-size: 14px;color: #fff;">
						用户ID:{{grInfo.grxh}}
					</view>
					<view class="b">
						<view class="b-l">
							<text style="text-indent: -2px;">{{grInfo.dwinfo.dwlb=='有房家庭'?'个人':grInfo.dwinfo.dwqch}}</text>
						</view>
						<view class="b-r" @click="goMyunit">
							<text>点击切换</text>
						</view>
					</view>
				</template>
				<template v-else>
					<view class="t"  @click="goLogin">
						登录/注册
					</view>
				</template>
			</view>
		</view>
		<!-- 常用服务 -->
		<view class="com-services uni-mx-7 uni-mt-4  uni-mb-5">
<!-- 			<view class="com-services-ad uni-px-5 uni-pt-4 uni-pb-11">
				<view class="l">
					<view class="img">
						<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/VIP.png" mode="scaleToFill"></image>
					</view>
					<view class="desc" v-if="vipinfo.isvip=='1'">
						<view class="t">
							VIP服务生效中
						</view>
						<view class="b">
							<text>有效期至:{{vipinfo.zgsxsj2}}</text>
						</view>
					</view>
					<view class="desc" v-else>
						<view class="t">
							您尚未开通VIP服务
						</view>
					</view>
				</view>
				<view class="r">
					<text  v-if="vipinfo.isvip=='1'" class="text-btn" @click="goVipFn">去续费</text>
					<text v-else class="text-btn" @click="goVipFn">去开通</text>
				</view>
			</view> -->
			<view class="com-services-serve uni-px-3 uni-pt-12">
<!-- 				<view class="services-items">
					<view class="services-item">
						<view class="item-view" @click="test1">
							<view class="img com">
								<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/wdfw.png" mode="scaleToFill"></image>
							</view>
							<text class="uni-mt-2">我的房屋</text>
						</view>
					</view>
					<view class="services-item">
						<view class="item-view" @click="test2">
							<view class="img com">
								<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/wdjt.png" mode="scaleToFill"></image>
							</view>
							<text class="uni-mt-2">我的家庭</text>
						</view>
					</view>
					<view class="services-item">
						<view class="item-view" @click="goFace">
							<view class="img com">
								<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/smrz.png" mode="scaleToFill"></image>
							</view>
							<text class="uni-mt-2">实名认证</text>
						</view>
					</view>
					
				</view> -->
				<view class="services-items">
					<view class="services-item">
						<view class="item-view" @click="goMyAssets">
							<view class="img com">
								<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/asstes.png" mode="scaleToFill"></image>
							</view>
							<text class="uni-mt-2">我的应用</text>
						</view>
					</view>
					<view class="services-item">
						<view class="item-view" @click="goOrder">
							<view class="img com">
								<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/wddd.png" mode="scaleToFill"></image>
							</view>
							<text class="uni-mt-2">我的订单</text>
							<text style="color: #ddd;font-size: 12px;">查看电子发票</text>
						</view>
					</view>
					<!-- <view class="services-item">
						<view class="item-view" @click="goCardList">
							<view class="img com">
								<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/wdzz.png" mode="scaleToFill"></image>
							</view>
							<text class="uni-mt-2">我的制作</text>
						</view>
					</view> -->
<!-- 					<view class="services-item">
						<view class="item-view" @click="goRecommendFn">
							<view class="img com">
								<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/fxzq.png" mode="scaleToFill"></image>
							</view>
							<text class="uni-mt-2">分享赚钱</text>
						</view>
					</view> -->
					
				</view>
			</view>
		</view>
		<!-- 系统 -->
		<view class="sys-services uni-mx-7 uni-mb-5">
			<uni-list class="fww-list-1">
<!-- 				<uni-list-item :ellipsis="1" link  @click="goFeedback">
					<template v-slot:body>
						<uni-icons type="star" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">我的收藏</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link  @click="goFeedback">
					<template v-slot:body>
						<uni-icons type="staff-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">邀请成员</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link  @click="goFeedback">
					<template v-slot:body>
						<uni-icons type="help" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">使用帮助</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link  @click="goFeedback">
					<template v-slot:body>
						<uni-icons type="compose" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">意见反馈</text>
					</template>
				</uni-list-item> -->
				<uni-list-item :ellipsis="1" link @click="goGrInfo" v-if="grInfo.dwinfo.dwlb=='有房家庭'">
					<template v-slot:body>
						<uni-icons type="person-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">{{grInfo.smrz==1?'个人信息':'实名认证'}}</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link @click="goThrid" v-if="grInfo.dwinfo.dwlb=='有房家庭'">
					<template v-slot:body>
						<uni-icons type="person-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">三方公司注册</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link @click=" goThridInfo" v-if="grInfo.dwinfo.dwlb=='有房家庭'">
					<template v-slot:body>
						<uni-icons type="person-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">已注册三方公司信息</text>
					</template>
				</uni-list-item>
<!-- 				<uni-list-item :ellipsis="1" link @click="goFace" v-if="grInfo.dwinfo.dwlb=='有房家庭'">
					<template v-slot:body>
						<uni-icons type="person-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">实名认证</text>
					</template>
				</uni-list-item> -->
				<uni-list-item :ellipsis="1" link @click="goBankInfo" v-if="grInfo.dwinfo.dwlb=='有房家庭'||grInfo.js=='法定代表人'||grInfo.js=='总负责人'">
					<template v-slot:body>
						<uni-icons type="gear-filled" style="margin-right: 8px"></uni-icons>
						<text class="slot-box slot-text color-666 font-15"  >银行信息</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link @click="goMyunit">
					<template v-slot:body>
						<uni-icons type="auth" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">我的单位</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link @click="goFzInfo" v-if="grInfo.dwinfo.dwlb=='有房家庭'||grInfo.js=='法定代表人'||grInfo.js=='总负责人'">
					<template v-slot:body>
						<uni-icons type="gift-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">分账入驻</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link @click="goUnitRrgister"  v-if="grInfo.dwinfo.dwlb=='有房家庭'">
					<template v-slot:body>
						<uni-icons type="auth-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">单位注册</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link @click="goSeeYe" v-if="grInfo.dwinfo.dwlb!='有房家庭'&&(grInfo.js=='法定代表人'||grInfo.js=='总负责人')">
					<template v-slot:body>
						<uni-icons type="shop-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666  font-15">{{grInfo.dwinfo.dwlb == '有房家庭'?'我的账户':'单位账户'}}</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link @click="goModelChange">
					<template v-slot:body>
						<uni-icons type="auth-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">模型变化</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link @click="goXsdl" v-if="grInfo.dwinfo.dwlb=='有房家庭'||grInfo.js=='法定代表人'||grInfo.js=='总负责人'">
					<template v-slot:body>
						<uni-icons type="contact" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">销售代理</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link @click="shareWx">
					<template v-slot:body>
						<uni-icons type="weixin" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">邀请好友</text>
					</template>
				</uni-list-item>
<!-- 				<uni-list-item :ellipsis="1" link @click="goVideo">
					<template v-slot:body>
						<uni-icons type="camera-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">摄像头</text>
					</template>
				</uni-list-item> -->
				<uni-list-item :ellipsis="1" link @click="goAbout">
					<template v-slot:body>
						<uni-icons type="phone-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">关于我们</text>
					</template>
				</uni-list-item>
				<uni-list-item :ellipsis="1" link @click="goUnitInfo">
					<template v-slot:body>
						<uni-icons type="phone-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">列表信息</text>
					</template>
				</uni-list-item>
<!-- 				<uni-list-item :ellipsis="1" link @click="lxKf">
					<template v-slot:body>
						<uni-icons type="chat-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">联系客服</text>
					</template>
				</uni-list-item> -->
				<uni-list-item :ellipsis="1" link @click="exitMiniProgram">
					<template v-slot:body>
						<uni-icons type="refreshempty" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">退出登录</text>
					</template>
				</uni-list-item>
<!-- 				<uni-list-item :ellipsis="1" link @click="goTest">
					<template v-slot:body>
						<uni-icons type="phone-filled" style="margin-right: 8px;"></uni-icons>
						<text class="slot-box slot-text color-666 font-15">测试功能</text>
					</template>
				</uni-list-item> -->
<!-- 				<uni-list-item :ellipsis="1" link @click="goShList">
					<template v-slot:body>
						<text class="slot-box slot-text color-666 font-15">审核列表</text>
					</template>
				</uni-list-item> -->
			</uni-list>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isLogin:false,
			grInfo:{},
			current_openid:'',
			vipinfo:{},
			extraIcon: {
				color: '#4cd964',
				size: '22',
				type: 'gear-filled'
			}
		};
	},
	onLoad() {
		
	},
	onReady(){
		
	},
	async onShow() {
		this.isLogin = this.$store.getters['moduleLogin/getLogin'];
		this.current_openid = this.$store.getters['moduleLogin/getOpenid'];
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		console.log(this.isLogin,this.grInfo)
		// await this.$http.get('/zt/gr/getVipInfo').then(res=>{
		// 	console.log(res)
		// 	this.vipinfo=res
		// })
	},
	methods:{
		goThrid(){
			uni.navigateTo({
				url:'/pages/subPackages/thirdInstall/thirdInstall'
			})
		
		},
		goThridInfo(){
			uni.navigateTo({
				url:'/pages/subPackages/thirdInstallInfo/thirdInstallInfo'
			})
		},
		goUnitInfo(){
			uni.navigateTo({
				url:'/pages/subPackages/unitregister/list'
			})
		},
		goModelChange(){
			uni.navigateTo({
				url:'/pages/subPackages/zf/model_change'
			})
		},
		goMyAssets(){
			uni.navigateTo({
				url:'/pages/subPackages/myAssets/index_ai'
			})
		},
		goCardList(){
			uni.navigateTo({
				url:'/pages/subPackages/cardlist/cardlist'
			})
		},
		goSeeYe(){
			uni.navigateTo({
				url:'/pages/subPackages/zf/ye'
			})
		},
		goVideo(){
			uni.navigateTo({
				url:'/pages/subPackages/webCam/list'
			})
		},
		goAbout(){
			uni.navigateTo({
				url:'/pages/subPackages/about/about'
			})
		},
		goXsdl(){
				uni.navigateTo({
					url:'/pages/subPackages/xsdl/xsdl'
				})
		},
		shareWx(){
			uni.navigateTo({
				url:'/pages/subPackages/share/share'
			})
		},
		goTest(){
			uni.navigateTo({
				url:'/pages/subPackages/test/test'
			})
		},
		exitMiniProgram(){
			// #ifdef MP-WEIXIN
						uni.exitMiniProgram()
			// #endif
			// #ifdef APP|H5
					//清除token
					 this.$store.commit('moduleLogin/setToken', '');
					 this.$store.commit('moduleLogin/setLogin', false);
					uni.switchTab({
						url:'/pages/index/index'
					})
			// #endif
		},
		goGrInfo(){
			uni.navigateTo({
				url:'/pages/subPackages/grinfo/idcard'
			})
		},
		goBankInfo(){
			// if(this.grInfo.dwinfo.dwlb!='有房家庭'){
				uni.navigateTo({
					url:'/pages/subPackages/grinfo/bkcard'
				})
			// }else{
			// 	uni.showModal({
			// 		title:'温馨提示',
			// 		content:'个人暂未开通此功能,请注册单位后在维护银行信息',
			// 		cancelText:'暂不',
			// 		confirmText:'立即前往',
			// 		success: (res) => {
			// 			if(res.confirm){
			// 				uni.navigateTo({
			// 					url:'/pages/subPackages/unitregister/unitregister'
			// 				})
			// 			}
			// 		}
			// 	})
			// }
		},
		goFzInfo(){
			// if(this.grInfo.dwinfo.dwlb!='有房家庭'){
				uni.navigateTo({
					url:'/pages/subPackages/grinfo/fzinfo'
				})
			// }else{
			// 	uni.showModal({
			// 		title:'温馨提示',
			// 		content:'个人暂未开通此功能,请注册单位后在开通分账功能',
			// 		cancelText:'暂不',
			// 		confirmText:'立即前往',
			// 		success: (res) => {
			// 			if(res.confirm){
			// 				uni.navigateTo({
			// 					url:'/pages/subPackages/unitregister/unitregister'
			// 				})
			// 			}
			// 		}
			// 	})
			// }
		},
		goUnitRrgister(){
			uni.navigateTo({
				url:'/pages/subPackages/unitregister/unitregister'
			})
		},
		goShList(){
			uni.navigateTo({
				url:'/pages/subPackages/sh/list'
			})
		},
		lxKf(){
			uni.navigateTo({
				url:'/pages/subPackages/share/wxkf'
			})
		},
		goFeedback(){
			uni.navigateTo({
				url:'/pages/subPackages/feedback/feedback'
			})
		},
		goLogin(){
			this.$store.commit('moduleLogin/setOpenid','');
			uni.switchTab({
				url:'/pages/index/index'
			})
		},
		goMyunit(){
			uni.navigateTo({
				url:'/pages/subPackages/myunit/myunit'
			})
		},
		goFace(){
			if(this.grInfo.smrz==1){
				this.$com.showModal('您已实名认证!')
			}else{
				uni.navigateTo({
					url:'/pages/subPackages/face/index'
				})
			}
		},
		goVipFn(){
			if(this.isLogin){
				uni.navigateTo({
					url:'/pages/subPackages/service/service'
				})
			}else{
				this.$com.autoLogin(ok=>{
					uni.navigateTo({
						url:'/pages/subPackages/service/service'
					})
				});
			}
		},
		goRecommendFn(){
			this.$com.interceptCom().then(intercept=>{
				if(this.grInfo.khyh&&this.grInfo.yhzh){
					uni.navigateTo({
						url:'/pages/subPackages/recommend/recommend'
					})
				}else{
					this.$com.showModal('请先绑定银行卡并签约云账户(当其他用户通过点击您分享的连接,完成小程序注册并付费后,本系统将把您推荐用户付费金额的70%自动打入您绑定的银行卡号)',['暂不绑定','去绑定']).then(res=>{
						if(res.btnIndex===1){
							uni.navigateTo({
								url:'/pages/subPackages/recommend/bindCard'
							});
						}
					})
				}
			})
		},
		test2(){
			this.$com.interceptCom().then(intercept=>{
				console.log('mine',intercept)
			})
		},
		goOrder(){
			uni.navigateTo({
				url:'/pages/subPackages/order/order'
			})
		},
		async goPay(){
			await this.$com.showLoading();
		 	await this.$api.createOrder({
				notifyUrl:'http://yth.bit-service.com:30081'+'/wxPayInfo/notifyPrePayCallback',
				openid:this.grInfo.openid,
				llywmc:'用户实名认证'
			}).then(async res=>{
				await this.$com.hideLoading();
				this.$util.pay(res).then(res1 => {
					this.$com.showModal(JSON.stringify(res1))
				}).catch(err => {
					this.$com.showModal(JSON.stringify(err))
				});
			})
		},
		test(){
			uni.navigateTo({
				url:'/pages/subPackages/test/test'
			});
		}
	}
};
</script>

<style lang="scss" scoped>
	::v-deep .uni-list-item__container {
	  flex:initial
	}
	
	::v-deep .uni-icons {
	  margin-right: 8px; /* 图标和文字间距 */
	}
	
	::v-deep .slot-text {
	  margin-left: 0 !important; /* 强制文字无左间距 */
	}
.fww-user {
	background-color: $primary;
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: nowrap;
	.fww-user-l{
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		align-items: flex-end;
		.t{
			font-size: 24px;
			color: #fff;
			font-weight: 600;
			line-height: 30px;
			white-space: nowrap;
			letter-spacing: 2px;
		}
		.b{
			font-size: 14px;
			color: #fff;
			margin-top: 5px;
			display: flex;
			justify-content: center;
			align-items: center;
			.b-l{
				line-height: 20px;
			}
			.b-r{
				display: flex;
				justify-content: center;
				align-items: center;
				padding: 1px 5px;
				border: 1px solid #fff;
				box-sizing: border-box;
				border-radius: 10px;
				line-height: 14px;
				margin-left: 10px;
				font-size: 12px;
				text-align: center;
			}
		}
	}
	.fww-user-r{
		display: flex;
		justify-content: center;
		align-items: center;
		position: relative;
		background-color: #fff;
		border-radius: 50%;
		overflow: hidden;
		margin-top: 5px;
		.user-img{
			display: flex;
			justify-content: center;
			align-items: center;
			width: 58px;
			height: 58px;
			padding: 10px;
		}
		.user-span{
			position: absolute;
			bottom: 0px;
			font-size: 12px;
			line-height: 14px;
			padding: 2px 20px 6px;
			background-color: rgba(0,0,0,0.5);
			color: #fff;
			border-radius: 1px;
			white-space: nowrap;
		}
	}
}
.com-services{
	border-top-left-radius: 5px;
	border-top-right-radius: 5px;
	overflow: hidden;
	z-index: 0;
	.com-services-ad{
		display: flex;
		justify-content: space-between;
		align-items: center;
		background-color: #a09b37;
		min-height: 100px;
		box-sizing: border-box;
		.l{
			display: flex;
			justify-content: flex-start;
			align-items: center;
			.img{
				width: 34px;
				height: 34px;
			}
			.desc{
				margin-left: 10px;
				color: #fff;
				.t{
					font-size: 16px;
					line-height: 26px;
				}
				.b{
					font-size: 12px;
				}
			}
		}
		.r{
			.text-btn{
				color: #fff;
				border: 1px solid #fff;
				font-size: 16spx;
				padding: 5px 16px;
				border-radius: 5px;
			}
		}
	}
}
.com-services-serve{
	background-color: #fff;
	z-index: 1;
	margin-top: -10px;
	border-top-left-radius: 5px;
	border-top-right-radius: 5px;
}
.services-items{
	display: flex;
	justify-content: flex-start;
	align-items: flex-start;
	padding-bottom: 24px;
	.services-item{
		flex: 1;
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
.item-view{
	width: 65px;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	font-size: 14px;
	white-space: nowrap;
	.img{
		width: 28px;
		height: 28px;
		&.com{
			width: 32px;
			height: 32px;
		}
	}
}
</style>
