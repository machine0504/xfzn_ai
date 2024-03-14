<template>
	<view class="service-view" v-if="isShow">
		<!-- user -->
		<view class="user-view uni-px-7 uni-pt-7">
			<view class="fww-user-l">
				<view class="user-img">
					<image style="width: 100%;height: 100%;" lazy-load src="~@/static/mine/avtar.png" mode="scaleToFill"></image>
				</view>
				<view class="user-text font-18">
					用户ID:{{grInfo.grxh}}
				</view>
			</view>
			<view class="fww-user-r">
<!-- 				<view>
					<text class="font-14">购买记录></text>
				</view> -->
				<view>
					<template v-if="vipinfo.isvip=='1'">
						<!-- <text class="font-14">有效期至:{{vipinfo.zgsxsj2}}</text> -->
					</template>
<!-- 					<template v-else-if="!vipInfo.isVip&&vipInfo.expire">
						<text class="font-14">于{{vipInfo.expireTime}}已过期</text>
					</template> -->
					<template v-else>
						<text class="font-14">您尚未开通VIP服务</text>
					</template>
				</view>
			</view>
		</view>
		<!-- list -->
		<view class="list-view uni-px-7">
			<uni-card class="vip-service-card" title="请选择您要购买的VIP服务">
				<view class="services-view">
					<view class="services-items">
						<template v-for="(item,index) in vipList">
							<view class="services-item" :key="index" @click="selectedChang(index)">
								<view class="item-view" :class="{'selected':selectedIndex==index}">
									<view class="item-recommend">
										<text v-if="item.recommend">推荐</text>
										<text v-else>限时</text>
									</view>
									<view class="item-1">
										<text>{{item.qx}}</text>
									</view>
									<view class="item-2">
										<text class="item-2-1">￥</text><text class="item-2-2">{{item.je}}</text>
									</view>
									<view class="item-3">
										<text>原价:￥{{item.yj}}</text>
									</view>
								</view>
							</view>
						</template>
					</view>
				</view>
			</uni-card>
		</view>
		<!-- describe -->
		<view class="describe-view uni-px-15">
			<view class="code-login-t">
				<view class="text-st font-15">
					<text v-if="vipInfo.isVip">您可享受的服务:</text>
					<text v-else>您将享受到的服务:</text>
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">1.</text>
					<text>使用所有功能。</text>
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">2.</text>
					<text>AI智能为您提供一系列服务。</text>			
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">3.</text>
					<text>24小时客服服务。</text>			
				</view>
			</view>	
		</view>
		<!-- placeholder -->
		<view class="placeholder-view" :style="{'--fixed-bottom':btnBottom}">
		</view>
		<fww-popup ref="popup" @success="paySuccessFn" @fail="payFailFn"></fww-popup>
		<!-- btn -->
		<view class="btn-view uni-px-7 fixed-bottom" :style="{'--fixed-bottom':btnBottom}">
			<button v-if="vipinfo.isvip=='1'" class="fww-btn-primary" type="primary" @click="goPayFn">立即续费</button>
			<button v-else class="fww-btn-primary" type="primary" @click="goPayFn">立即开通</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				btnBottom:'0',
				isShow:false,
				vipInfo:{},
				vipList:[],
				grInfo:{},
				vipinfo:{},
				selectedIndex:0
			}
		},
		async onLoad() {
			// await this.getVipAndList();
			await this.$api.getVipList('/sfzj/member/package').then(res=>{
				console.log(res)
				this.vipList=res
				this.isShow = true;
			})
		},
		onReady() {
			this.btnBottom = this.$util.ENV.safeBottom +'px';
		},
		async onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			console.log(this.grInfo)
			await this.$http.get('/zt/gr/getVipInfo').then(res=>{
				console.log(res)
				this.vipinfo=res
			})
		},
		methods: {
			//获取vip信息和vip列表
			async getVipAndList(isShow = false){
				this.isShow = isShow;
				await this.$com.showLoading();
				await this.$http.all([this.$api.getVip,this.$api.getVipList]).then(async resArr=>{
					this.vipInfo = {...resArr[0]};
					this.vipList = {...resArr[1]};
					this.isShow = true;
					this.$store.commit('moduleGrInfo/setVipInfo',resArr[0]);
					await this.$com.hideLoading();
				}).catch(async errArr=>{
					await this.$com.hideLoading();
					console.log(errArr)
					await this.$com.showModal('获取vip信息失败！',['返回','重试']).then(async btn=>{
						if(btn.btnIndex===0){
							uni.navigateBack();
						}else if(btn.btnIndex===1){
							await this.getVipAndList();
						}
					})
				})
			},
			selectedChang(index){
				this.selectedIndex = index;
			},
			//去支付
			async goPayFn(){
				// let orderObj = {
				// 	yx:'',
				// 	vipLevel:this.vipList[this.selectedIndex],
				// 	openId:this.$store.getters['moduleLogin/getOpenid']
				// }
				// await this.$refs.popup.open({type:'invoice',data:orderObj});
				//目前下单不直接开票
				// await uni.navigateTo({
				// 	url:`/pages/subPackages/syt/syt?vipLevel=${JSON.stringify(this.vipList[this.selectedIndex])}`
				// })	
				
				let orderObj={}
				orderObj={
					vipLevel:this.vipList[this.selectedIndex],
					openid:this.$store.getters['moduleLogin/getOpenid'],
					paytype:'wxpay'
				}
				await this.$api.createVipOrder(orderObj,{method:'POST'}).then(async order=>{
					await this.$util.pay(order).then(async res=>{
						await uni.showModal({
							title:'提示',
							content:res,
							showCancel:false,
							success: (res) => {
								if(res.confirm){
									uni.switchTab({
										url:'/pages/mine/mine'
									})
								}
							}
						})
					}).catch(err=>{
						uni.showToast({
							title:err,
							icon:'error',
						})
					})
				})
			},
			//支付成功
			async paySuccessFn(data){
				console.log(data);
				await uni.showToast({
					title:'购买vip服务成功!',
					duration:3000
				})
			},
			//支付失败
			async payFailFn(err){
			await uni.showToast({
					title:err,
					duration:3000
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
.service-view{
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	selectedIndex:0
}
.user-view{
	background-color: $primary;
	width: 100%;
	box-sizing: border-box;
	display: flex;
	justify-content: space-between;
	align-items: center;
	flex-wrap: nowrap;
	color: #fff;
	padding-bottom: 84px;
	border-bottom-left-radius: 20px;
	border-bottom-right-radius: 20px;
	.fww-user-l{
		display: flex;
		justify-content: flex-start;
		align-items: center;
		.user-img{
			background-color: #fff;
			border-radius: 50%;
			display: flex;
			justify-content: center;
			align-items: center;
			width: 30px;
			height: 30px;
			padding: 5px;
		}
		.user-text{
			margin-left: 10px;
			font-size: 17px;
			font-weight: 600;
		}
	}
	.fww-user-r{
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
		align-items: flex-end;
	}
}
.list-view{
	box-sizing: border-box;
	width: 100%;
	margin-top: -54px;
	.services-view{
		display: flex;
		justify-content: center;
		align-items: center;
		overflow: hidden;
		width: 100%;
		height: 170px;
	}
	.services-items{
		display: flex;
		justify-content: space-around;
		align-items: center;
		flex-wrap: nowrap;
		overflow-x: scroll;
		width: 100%;
		height: 185px;
		.services-item{
			margin: 7px;
			.item-view{
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;
				position: relative;
				white-space: nowrap;
				padding: 30px 7px 20px;
				border-radius: 10px;
				border: 2px solid #dedede;
				&.selected{
					scale: 1.1;
					border: 2px solid #4baffe;
					background: rgba(75,175,254,0.1);
				}
				.item-recommend{
					position: absolute;
					top: -1px;
					left: -1px;
					font-size: 12px;
					color: yellow;
					background-color: red;
					padding: 5px 10px;
					min-width: 60px;
					line-height: 14px;
					border-top-left-radius: 10px;
					border-bottom-right-radius: 24px;
					box-sizing: border-box;
					display: flex;
					justify-content: center;
					align-items: center;
					letter-spacing: 3px;
					text-indent: -2px;
				}
				.item-1{
					font-size: 24px;
					font-weight: 600;
					margin-bottom: 14px;
					letter-spacing: 2px;
				}
				.item-2{
					font-size: 16px;
					display: flex;
					justify-content: center;
					align-items: flex-end;
					margin-bottom: 8px;
					line-height: 20px;
					.item-2-1{
						font-size: 14px;
						line-height: 18px;
						letter-spacing: -2px;
					}
					.item-2-2{
						font-size: 32px;
						line-height: 30px;
						color: red;
					}
				}
				.item-3{
					font-size: 16px;
					text-decoration: line-through;
					display: flex;
					justify-content: center;
					align-items: flex-end;
					color: #999;
				}
			}
		}
	}
}

.describe-view{
	box-sizing: border-box;
	width: 100%;
	margin-top: 30px;
	.code-login-t {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: flex-start;
		.text-t {
			line-height: 30px;
			font-weight: 500;
		}
		.text-st {
			line-height: 24px;
			color: #999;
			display: flex;
			justify-items: flex-start;
			align-items: flex-start;
			letter-spacing: 0.5px;
			.text-xh{
				font-weight: 500;
				display: inline-block;
				min-width: 16px;
				color: #666;
			}
		}
	}
}
.placeholder-view{
	width: 100%;
	box-sizing: border-box;
	height: calc(var(--fixed-bottom) + 61px);
}
.btn-view{
	position: fixed;
	left: 0;
	right: 0;
	bottom: 0;
	padding-top: 5px;
	padding-bottom: calc(var(--fixed-bottom) + 10px);
	background-color: #fff;
	z-index: 3;
}
</style>
