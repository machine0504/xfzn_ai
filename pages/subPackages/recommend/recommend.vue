<template>
	<view class="container">
		<image src="../../../static/uni-center/invite_banner.png" style="width: 100%;height: 120px;" v-if="status==1">
		</image>
		<view class="content">
			<view class="item">
				<view class="sharecontent" v-if="status==1">
					<view class="sharebtns" style="position: relative;">
						<image src="../../../static/uni-center/invite_person.png"
							style="width: 100%;height: 44px;position: absolute;top: -12px;"></image>
						<view class="share-cloumn">
							<button class="circle-button" open-type="share">
								<uni-icons type="weixin" size="36" color="#ffffff" />
							</button>
							<view class="item-wx">微信好友</view>
							<view class="item-btn">分享给好友/群聊</view>
						</view>
					</view>
					<view class="sharesection">
						<image src="../../../static/uni-center/invite_steps.png" style="width: 100%;height: 140px;"></image>
					</view>
					<view class="invite-list">
						<view class="item">
							<image src="../../../static/uni-center/invite_list.png" style="width: 100px;height: 24px;"></image>
						</view>
						<view class="item-gr">
							<view class="num">
								<text class="common" style="font-size: 28px;font-weight: bold;margin-bottom: 6px;">{{invite_num}}
									<text style="font-size: 12px;">人</text>
								</text>
								<text class="common" style="color: #ccc;font-size: 14px;">共邀请好友</text>
							</view>
							<view class="money">
								<text class="common" style="font-size: 28px;font-weight: bold;margin-bottom: 6px;">{{invite_money}}
									<text style="font-size: 12px;">元</text>
								</text>
								<text class="common" style="color: #ccc;font-size: 14px;">已获得奖励</text>
							</view>
						</view>
					</view>
				</view>
				<view class="mutline" v-if="status!=1">
					<text
						style="font-weight: bold;">提示</text>:请点击立即签约按钮(请您签约的目的:您和灵活用工平台签约后,本系统才能通过灵活用工平台把您推荐用户付费金额的70%自动打入您预留的银行卡号)
				</view>
				<view class="mutline">
					<text style="font-weight: bold;">当前签约状态:</text>
					<uni-tag v-if="status==0" text="未签约" type="error" />
					<uni-tag v-if="status==1" text="已签约" type="success" />
					<text v-if="status==1" style="display: block;margin-top: 8px;font-weight: bold;">当前签约时间:{{signed_at}}</text>
				</view>
				<button v-if="status!=1" type="primary" @click="openPopup" style="margin: 16px 0;">立即签约</button>
				<view class="" v-else style="display: flex;justify-content: center;">
					<button type="warn" @click="dissignFn" style="margin: 16px 0;" size="mini">立即解约</button>
				</view>
			</view>
			<uni-popup ref="popup" @close="closePopup">
				<view class="popup-content">
					<view class="wrap">
						<text class="wxts">温馨提示</text>
						<text class="gs">感谢您选择{{$com.xcxName()}}!</text>
						<view class="ms">我们对您的个人信息处理将严格按照法律法规进行，为了更好地保障您的合法权益，请您在使用我们的服务前，务必审慎阅读并充分理解<view class="link"
								@click="openWebview">{{signtitle}}</view>内的所有条款。</view>
						<text class="zy">【请您注意】点击“同意”即表示您已充分阅读、理解并接受上述协议的全部内容。</text>
						<view class="btns">
							<view class="disagree" @click="closePopup">
								不同意
							</view>
							<view class="agree" @click="signFn">
								同意
							</view>
						</view>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				grInfo:null,
				url: '',
				invitationCode: '',
				//签约状态
				status: "0",
				//签约时间
				signed_at: '',
				signtitle: '',
				signwx: '',
				showPopup: false,
				fenruiList: [],
				invite_num: 0,
				invite_money: 0,
				pageSize: 2000,
				pageNum: 0
			};
		},
		onLoad(){
			console.log(3)
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		},
		async onShareAppMessage() {
			console.log(1)
			return {
				title: `[${this.grInfo.grqch}]邀请您加入幸福认知智能`,
				path: `/uni_modules/uni-id-pages/pages/login/login-withoutpwd?invitationCode=${this.invitationCode}`,
				imageUrl: 'http://118.195.148.27:30002/images2023/04/27/2023042700002/1682575989125490.jpg'
			}
		},
		async onShow() {
			console.log(2)
			//第一步 获取用户信息 银行卡名称+银行账号
			if (this.grInfo) {
				if (this.grInfo.khyh && this.grInfo.yhzh) {
					//获取签约状态
					await this.$http.get('/query/signing/status').then(res => {
						console.log(res)
						this.status = res.status
						if (res.time) {
							this.signed_at = res.time
						}
					})
					//获取用户协议
					await this.$http.post('/call/adi/common', {
						type: 'get',
						param: {},
						path: '/yzh-hqxyylUrl'
					}).then(res => {
						this.signtitle = res.title
						this.signwx = res.url
					})
					await this.$http.get('/chat/get/InvitationCode').then(res => {
						this.invitationCode = res
					})
					//分润查询
					await this.$http.get('/wxPayInfo/get/share/list', {
						pageSize: this.pageSize,
						pageNum: this.pageNum
					}).then(res => {
						if (res) {
							this.invite_money = 0
							this.fenruiList = res
							this.invite_num = this.fenruiList.length
							this.fenruiList.forEach(v => {
								this.invite_money += v.money
							})
							this.invite_money = parseFloat(this.invite_money.toFixed(2))
						}
					})
				} else {
					uni.showModal({
						title: "温馨提示",
						content: "请维护银行卡基本信息(请您预留银行卡号的目的:当其他用户通过点击您分享的连接,完成小程序注册并付费后,本系统将把您推荐用户付费金额的70%自动打入您预留的银行卡号)",
						showCancel: false,
						success: (res) => {
							if (res.confirm) {
								uni.navigateTo({
									url: '/uni_modules/uni-id-pages/pages/userinfo/yhbind/yhbind'
								})
							}
						}
					})
				}
			} else {
				uni.showModal({
					title: '提示',
					content: '个人信息获取失败,请重新登录',
					showCancel: false,
					success: (res) => {
						if (res.confirm) {
							uni.clearStorageSync()
							uni.redirectTo({
								url: '/uni_modules/uni-id-pages/pages/login/login-withoutpwd'
							})
						}
					}
				})
			}
		},
		methods: {
			//生成海报
			imageFn() {

			},
			openPopup() {
				this.$refs.popup.open();
			},
			async signFn() {
				//发起签约
				await this.$http.get('/sign/contract').then(res => {
					console.log(res)
					this.$refs.popup.close();
					uni.showModal({
						title: '提示',
						content: '签约成功',
						showCancel: false,
						success: (res1) => {
							if (res1.confirm) {
								//获取签约状态
								this.$http.get('/query/signing/status').then(res2 => {
									this.status = res2.status
									if (res2.time) {
										this.signed_at = res2.time
									}
								})
							}
						}
					})
				})
			},
			dissignFn() {
				//解约接口
				uni.showModal({
					title: '提示',
					content: '请确认是否解约?',
					success: (res) => {
						if (res.confirm) {
							this.$http.delete('/delete/contract').then(res => {
								uni.showModal({
									title: "提示",
									content: "解约成功",
									showCancel: false,
									success: (res1) => {
										if (res1.confirm) {
											uni.switchTab({
												url: "/pages/ucenter/ucenter"
											})
										}
									}
								})
							})
						}
					}
				})
			},
			openWebview() {
				const url = encodeURIComponent(this.signwx);
				uni.navigateTo({
					url: `/pages/webview-page/webview-page?url=${url}`
				})
			},
			closePopup() {
				this.$refs.popup.close();
			},
		}
	};
</script>

<style lang="scss" scoped>
	.container {
		background-color: #eeeeee;
		min-height: 100vh;
	}

	.content {
		padding: 16px;

		.sharecontent {
			.sharebtns {
				// display: flex;
				// justify-content: center;
				padding: 48px 0 10px 0;
				border-radius: 5px;
				background-color: #fff;
				box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
				overflow-wrap: break-word;
				word-wrap: break-word;
				word-break: break-all;
				white-space: pre-wrap;
				margin-bottom: 16px;

				.share-cloumn {
					display: flex;
					flex-direction: column;
					align-items: center;

					.circle-button {
						display: flex;
						align-items: center;
						justify-content: center;
						width: 48px;
						height: 48px;
						background-color: #3B94FF;
						border-radius: 50%;
						cursor: pointer;
					}

					.item-wx {
						font-size: 16px;
						font-weight: 500;
						color: #000000;
						margin-top: 10px;
					}

					.item-btn {
						font-size: 14px;
						color: #cccccc;
						margin-top: 6px;
					}
				}
			}

			.sharesection {
				margin-bottom: 16px;
				border-radius: 5px;
			}

			.invite-list {
				border-radius: 5px;
				background-color: #fff;
				box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
				overflow-wrap: break-word;
				word-wrap: break-word;
				word-break: break-all;
				white-space: pre-wrap;
				margin-bottom: 16px;

				.item {
					display: flex;
					justify-content: center;
					padding: 16px 0;
				}

				.item-gr {
					display: flex;
					flex-wrap: nowrap;
					flex-direction: row;
					padding-bottom: 32px;

					.num {
						width: 50%;
						display: flex;
						flex-direction: column;
						align-items: center;
						border-right: 1px solid #cccccc;
						box-sizing: border-box;
					}

					.money {
						width: 50%;
						display: flex;
						flex-direction: column;
						align-items: center;
					}

					.common {
						display: block;
					}
				}
			}
		}

		.mutline {
			font-size: 16px;
			line-height: 1.5;
			text-align: justify;
			color: #333;
			padding: 10px;
			border-radius: 5px;
			background-color: #fff;
			box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
			overflow-wrap: break-word;
			word-wrap: break-word;
			word-break: break-all;
			white-space: pre-wrap;
		}

		.popup-content {
			background-color: #fff;
			width: 80%;
			border-radius: 15px;
			margin: 0 10%;

			.wrap {
				padding: 20px;

				.wxts {
					display: block;
					font-size: 18px;
					font-weight: bold;
					height: 36px;
					line-height: 36px;
					text-align: center;
				}

				.gs {
					display: block;
					word-wrap: break-word;
					word-break: break-all;
					white-space: pre-wrap;
					height: 32px;
					line-height: 32px;
				}

				.ms {
					margin-top: 8px;

					.link {
						color: #1989fa;
						text-decoration: underline;
						display: inline;
					}
				}

				.zy {
					display: block;
					word-wrap: break-word;
					word-break: break-all;
					white-space: pre-wrap;
					margin-top: 16px;
				}

				.btns {
					width: 100%;
					display: flex;
					height: auto;
					margin-top: 32px;

					.disagree {
						font-size: 18px;
						font-weight: bold;
						text-align: center;
						height: 32px;
						line-height: 32px;
						color: #000000;
						width: 50%;
					}

					.agree {
						font-size: 18px;
						font-weight: bold;
						text-align: center;
						height: 32px;
						line-height: 32px;
						color: #1989fa;
						width: 50%;
					}
				}
			}
		}
	}
</style>