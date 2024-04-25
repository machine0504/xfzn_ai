<!-- 账号注册页 -->
<template>
	<view class="example">
		<!-- 基础用法，不包含校验规则 -->
		<uni-forms ref="form" :modelValue="baseFormData" labelPosition="left">
			<uni-forms-item name="yhzh" required label="银行卡号">
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.yhzh" type="number" placeholder="请输入"/>
				</view>
			</uni-forms-item>
		</uni-forms>
		<button class="fww-btn-primary" type="primary" @click="save">保存</button>
	</view>
</template>

<script>
	import pickRegions from '../components/pick-regions/pick-regions.vue';
	export default {
		components: {
			pickRegions
		},
		data() {
			return {
				// 基础表单数据
				baseFormData: {
					yhzh: '',
				},
				grInfo: {},
				ywbh: '',
				eventChannel: null
			};
		},
		onReady() {
			this.$refs.form.setRules({
				yhzh: this.$util.rules({
					label: '银行卡号',
					rules: ['required']
				}),
			});
		},
		onLoad(option) {
			this.baseFormData.yddhhm = option.yddhhm
			this.ywbh = option.ywbh
			this.eventChannel = this.getOpenerEventChannel();
		},
		async onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			if (this.grInfo.grqch != this.grInfo.zjhm) {
				this.baseFormData.yhzh = this.grInfo.yhzh
			}
		},
		methods: {
			//获取手机号
			getPhoneNumber(e) {
				if (e.detail.errMsg === 'getPhoneNumber:ok') {
					this.$http.get('/zt/gr/getPhonenumberByWx', {
						code: e.detail.code
					}).then(res => {
						this.baseFormData.yddhhm = res.phoneNumber
					})
				}
			},
			async save() {
				await this.validate().then(async res => {
					if (res) {
					await this.$http
						.post('/zt/gr/addGrBankCardInfo', {
							yhzh: this.baseFormData.yhzh,
						}).then(async res1 => {
							await this.$api.getLoginedUserInfo().then(async res2 => {
								res2.userinfo.dqdwlb = res2.dwinfo.dwlb
								this.$store.commit('moduleGrInfo/setGrInfo', res2);
								await this.eventChannel.emit('emitDeploymentFn', {
									ywbh: this.ywbh
								});
							})
						})
					}
				});
			},
			//校验
			validate() {
				return new Promise((resolve, reject) => {
					this.$refs.form
						.validate()
						.then(res => {
							resolve(1);
						})
						.catch(err => {
							resolve(0);
						});
				});
			},
		}
	};
</script>
<style>
	page {
		background-color: #ffffff;
	}
</style>
<style lang="scss">
	.example {
		padding: 15px;
	}

	/* 使用深度选择器来更改uni-easyinput内部input的字体大小 */
	.custom-input-wrapper /deep/ input {
		font-size: 16px;
		/* 设置为需要的字体大小 */
	}
	.custom-input-wrapper-picker /deep/ input {
		background-color: #fff;
	}
</style>