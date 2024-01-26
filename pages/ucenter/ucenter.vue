<template>
	<view class="center">
		<view class="userInfo" @click.capture="toUserInfo">
			
			<view class="defaultAvatarUrl">
				<template v-if="isVip">
					<image src="../../static/uni-center/vip.png" mode="" style="width: 120rpx;height: 120rpx;"></image>
					<!-- <uni-icons color="#ffffff" size="50" type="auth" /> -->
				</template>
				<template v-else>
					<image src="../../static/uni-center/novip.png" mode="" style="width: 120rpx;height: 120rpx;"></image>
					<!-- <uni-icons color="#ffffff" size="50" type="person-filled" /> -->
				</template>
			</view>
			
			<view class="logo-title">
				<text class="uer-name" v-if="hasLogin">{{userInfo.grInfo.grqch||userInfo.grInfo.lxdh}}</text>
				<text class="uer-name" v-else>未登录</text>
			</view>
		</view>
		<uni-grid class="grid" :column="4" :showBorder="false" :square="true">
			<uni-grid-item class="item" v-for="(item,index) in gridList" @click.native="tapGrid(item.text)" :key="index" style="height: 80px;">
				<uni-icons class="icon" :color="item.color?item.color:'#007AFF'" :type="item.icon" size="26"></uni-icons>
				<text class="text">{{item.text}}</text>
			</uni-grid-item>
		</uni-grid>
		<uni-list class="center-list" v-for="(sublist , index) in ucenterList" :key="index">
			<uni-list-item v-for="(item,i) in sublist" :title="item.title" link :rightText="item.rightText" :key="i"
				:clickable="true" :to="item.to" @click="ucenterListClick(item)" :show-extra-icon="true"
				:extraIcon="{type:item.icon,color:'#999'}">
				<template v-slot:footer>
					<view v-if="item.showBadge" class="item-footer">
						<text class="item-footer-text">{{item.rightText}}</text>
						<view class="item-footer-badge"></view>
					</view>
				</template>
			</uni-list-item>
		</uni-list>
	</view>
</template>

<script>
	import {
		store,
		mutations
	} from '@/uni_modules/uni-id-pages/common/store.js'
	export default {
		data() {
			return {
				gridList: [{
						"text": "订阅",
						"icon": "notification"
					},
					{
						"text": "关注",
						"icon": "auth"
					},
					{
						"text": "浏览",
						"icon": "starhalf"
					},
					{
						"text": "管理",
						"icon": "gear-filled"
					}
				],
				ucenterList: [
					[
						{
							"title":"升级会员",
							"to": '/pages/ucenter/user-plus/user-plus',
							"icon": "wallet"
						},
						{
							"title":"个人信息",
							"to": '/uni_modules/uni-id-pages/pages/userinfo/userinfo',
							"icon": "compose"
						}
					],
					[
					// {
					// 	"title": "意见反馈",
					// 	"to": '/uni_modules/uni-feedback/pages/opendb-feedback/opendb-feedback',
					// 	"icon": "help"
					// },
					{
						"title": '关于我们',
						"to": '/pages/ucenter/about/about',
						"icon": "info"
					},
					// {
					// 	"title": '审核列表',
					// 	"to": '/pages/ucenter/sh/list',
					// 	"icon": "settings-filled"
					// },
					// {
					// 	"title":"新增单位",
					// 	"to": '/pages/ucenter/dwregister/dwregister',
					// 	"icon": "staff"
					// },
					// {
					// 	"title": '功能调试',
					// 	"to": '/pages/ucenter/test/test',
					// 	"icon": "gear-filled"
					// },
					]
				],
				isVip:false,
				vipDqTime:''
			}
		},
		onLoad() {
		},
		onShow() {
			this.http.get('/user/get/vip/info').then(res=>{
				console.log(this.isVip)
				this.isVip=res.isVip
				if(this.isVip){
					this.vipDqTime=res.endTime
					this.ucenterList=[
					[
						{
							"title":`会员续费(到期时间:${this.vipDqTime})`,
							"to": '/pages/ucenter/user-plus/user-plus',
							"icon": "vip-filled"
						},	
						{
							"title":"我要推荐",
							"to": '/pages/ucenter/invite/invite',
							"icon": "redo"
						},
						{
							"title":"我的订单",
							"to": '/pages/ucenter/order/order',
							"icon": "gift"
						},
						{
							"title":"我的收益",
							"to": '/pages/ucenter/profit/profit',
							"icon": "wallet"
						},
						{
							"title":"新增单位",
							"to": '/pages/ucenter/dwregister/dwregister',
							"icon": "staff"
						},
						{
							"title":"个人信息",
							"to": '/uni_modules/uni-id-pages/pages/userinfo/userinfo',
							"icon": "compose"
						}
					],
					[
					// {
					// 	"title": "意见反馈",
					// 	"to": '/uni_modules/uni-feedback/pages/opendb-feedback/opendb-feedback',
					// 	"icon": "help"
					// },
					{
						"title": '关于我们',
						"to": '/pages/ucenter/about/about',
						"icon": "info"
					},					
					{
						"title": '审核列表',
						"to": '/pages/ucenter/sh/list',
						"icon": "settings-filled"
					},
					// {
					// 	"title": '功能调试',
					// 	"to": '/pages/ucenter/test/test',
					// 	"icon": "gear-filled"
					// },
					]
				]
				}
			})
		},
		computed: {
			userInfo() {
				return store.userInfo
			},
			hasLogin(){
				return store.hasLogin
			},
		},
		methods: {
			/**
			 * 个人中心项目列表点击事件
			 */
			ucenterListClick(item) {
				if (!item.to && item.event) {
					this[item.event]();
				}
			},
			toUserInfo() {
				uni.navigateTo({
					url: '/uni_modules/uni-id-pages/pages/userinfo/userinfo'
				})
			},
			tapGrid(index) {
				uni.showToast({
					title: this.$t('mine.clicked'),
					icon: 'none'
				});
			},
		}
	}
</script>

<style lang="scss" scoped>
	/* #ifndef APP-NVUE */
	view {
		display: flex;
		box-sizing: border-box;
		flex-direction: column;
	}

	page {
		background-color: #f8f8f8;
	}
	/* #endif*/
	
	.center {
		flex: 1;
		flex-direction: column;
		background-color: #f8f8f8;
	}

	.userInfo {
		// padding: 20rpx;
		padding-top: 60px;
		background-image: url(../../static/uni-center/headers.png);
		flex-direction: column;
		align-items: center;
	}
	.defaultAvatarUrl{
		width: 150rpx;
		height: 150rpx;
		background-color: #fffff;
		border-radius: 100%;
		justify-content: center;
		align-items: center;
	}

	.logo-title {
		flex: 1;
		align-items: center;
		justify-content: space-between;
		flex-direction: row;
	}

	.uer-name {
		height: 100rpx;
		line-height: 100rpx;
		font-size: 38rpx;
		color: #FFFFFF;
	}

	.center-list {
		margin-bottom: 30rpx;
		background-color: #f9f9f9;
	}

	.center-list-cell {
		width: 750rpx;
		background-color: #007AFF;
		height: 40rpx;
	}

	.grid {
		background-color: #FFFFFF;
		margin-bottom: 6px;
	}

	.uni-grid .text {
		font-size: 16px;
		height: 25px;
		line-height: 25px;
		color: #817f82;
	}

	.uni-grid .item ::v-deep .uni-grid-item__box {
		justify-content: center;
		align-items: center;
	}


	/*修改边线粗细示例*/
	/* #ifndef APP-NVUE */
	.center-list ::v-deep .uni-list--border:after {
		-webkit-transform: scaleY(0.2);
		transform: scaleY(0.2);
		margin-left: 80rpx;
	}

	.center-list ::v-deep .uni-list--border-top,
	.center-list ::v-deep .uni-list--border-bottom {
		display: none;
	}

	/* #endif */
	.item-footer {
		flex-direction: row;
		align-items: center;
	}

	.item-footer-text {
		color: #999;
		font-size: 24rpx;
		padding-right: 10rpx;
	}

	.item-footer-badge {
		width: 20rpx;
		height: 20rpx;
		/* #ifndef APP-NVUE */
		border-radius: 50%;
		/* #endif */
		/* #ifdef APP-NVUE */
		border-radius: 10rpx;
		/* #endif */
		background-color: #DD524D;
	}
</style>