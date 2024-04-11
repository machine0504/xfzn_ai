<!-- 账号注册页 -->
<template>
	<view class="example">
		<!-- 基础用法，不包含校验规则 -->
		<uni-forms ref="form" :modelValue="baseFormData" labelPosition="left">
			<uni-forms-item name="qc" required>
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.qc" placeholder="请输入银行卡持卡人的全称" :disabled="grInfo.grqch != grInfo.zjhm?true:false"/>
				</view>
			</uni-forms-item>
			<uni-forms-item name="zjmc" required>
				<uni-data-select style="font-size: 16px;" v-model="baseFormData.zjmc" :localdata="zjitems" :disabled="grInfo.grqch != grInfo.zjhm?true:false" :clear="false"
					placeholder="请选择银行卡持卡人的证件名称"></uni-data-select>
			</uni-forms-item>
			<template v-if="baseFormData.zjmc === '居民身份证'">
				<uni-forms-item name="idzjhm" required>
					<view class="custom-input-wrapper">
						<uni-easyinput v-model="baseFormData.zjhm" type="idcard" placeholder="请输入银行卡持卡人的证件号码" :disabled="grInfo.grqch != grInfo.zjhm?true:false"/>
					</view>
				</uni-forms-item>
			</template>
			<template v-else>
				<uni-forms-item name="zjhm" required>
					<view class="custom-input-wrapper">
						<uni-easyinput v-model="baseFormData.zjhm" placeholder="请输入银行卡持卡人的证件号码" :disabled="grInfo.grqch != grInfo.zjhm?true:false"/>
					</view>
				</uni-forms-item>
			</template>
			<uni-forms-item name="zjyxqlx" required>
				<uni-data-select v-model="baseFormData.zjyxqlx" :localdata="zjyxqlxArr"
					placeholder="请选择银行卡持卡人的证件有效期类型"></uni-data-select>
			</uni-forms-item>
			<uni-forms-item name="zjsxrq" required>
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.zjsxrq" type="number"
						placeholder="请输入银行卡持卡人的证件生效日期,例19960801" />
				</view>
			</uni-forms-item>
			<template v-if="baseFormData.zjyxqlx==0">
				<uni-forms-item name="zjsxrq2" required>
					<view class="custom-input-wrapper">
						<uni-easyinput v-model="baseFormData.zjsxrq2" type="number"
							placeholder="请输入银行卡持卡人的证件失效日期,例20220801" />
					</view>
				</uni-forms-item>
			</template>
			<uni-forms-item name="khyh" required>
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.khyh"  placeholder="请输入开户银行" :disabled="grInfo.khyh?true:false"/>
				</view>
			</uni-forms-item>
			<uni-forms-item name="yhkh" required>
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.yhkh" type="number" placeholder="请输入银行卡号" :disabled="grInfo.yhzh?true:false"/>
				</view>
			</uni-forms-item>
			<uni-forms-item name="lxdh" required>
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.lxdh" type="number" placeholder="请输入银行卡持卡人的电话号码" />
				</view>
			</uni-forms-item>
			<uni-forms-item name="xzqhxh" required>
				<pick-regions @getRegion="handleGetRegion">
					<view class="custom-input-wrapper custom-input-wrapper-picker">
						<uni-easyinput v-model="regionName" placeholder="点击选择银行卡所在省/市/区" disabled />
					</view>
				</pick-regions>
			</uni-forms-item>
		</uni-forms>
		<button class="fww-btn-primary" type="primary" @click="save">保存并发布</button>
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
					qc: '',
					zjmc: '居民身份证',
					zjhm: '',
					zjyxqlx: '',
					zjsxrq: '',
					zjsxrq2: '',
					lxdh: '',
					khyh:'',
					yhkh: '',
					xzqhxh: '',
				},
				zjitems: [],
				zjyxqlxArr: [{
						value: 1,
						text: "长期有效"
					},
					{
						value: 0,
						text: "非长期有效"
					},
				],
				region: [],
				grInfo: {},
				ywbh: '',
				eventChannel: null
			};
		},
		computed: {
			regionName() {
				// 转为字符串
				console.log(23, this.region);
				return this.region.map(item => item.dickey).join(' ');
			}
		},
		onReady() {
			this.$refs.form.setRules({
				qc: this.$util.rules({
					label: '个人全称',
					rules: ['required', 'minLength:2']
				}),
				zjmc: this.$util.rules({
					label: '证件名称',
					rules: ['required']
				}),
				idzjhm: this.$util.rules({
					label: '证件号码',
					rules: ['length:18||15', 'idRules']
				}),
				zjhm: this.$util.rules({
					label: '证件号码',
					rules: ['required']
				}),
				zjyxqlx: this.$util.rules({
					label: '证件有效期类型',
					rules: ['required']
				}),
				zjsxrq: this.$util.rules({
					label: '证件生效日期',
					rules: ['required']
				}),
				zjsxrq2: this.$util.rules({
					label: '证件失效日期',
					rules: ['required']
				}),
				khyh: this.$util.rules({
					label: '开户银行',
					rules: ['required']
				}),
				yhkh: this.$util.rules({
					label: '银行卡号',
					rules: ['required']
				}),
				// lxxxdz: this.$util.rules({
				// 	label: '联系地址',
				// 	rules: ['required']
				// }),
				// yx: this.$util.rules({
				// 	label: '邮箱',
				// 	rules: ['emailRules']
				// }),
				// dlmm: this.$util.rules({
				// 	label: '登录密码',
				// 	rules: ['required','minLength:8','maxLength:15','pasRules']
				// }),
				// dlmmSet: this.$util.rules({
				// 	label: '确认密码',
				// 	rules: ['required','minLength:8','maxLength:15','pasRules']
				// }),
				// yzbm: this.$util.rules({
				// 	label: '邮政编码',
				// 	rules: ['required']
				// }),
				// xzqhxh: this.$util.rules({
				// 	label: '行政区划',
				// 	rules: ['required']
				// }),
				lxdh: this.$util.rules({
					label: '电话号码',
					rules: ['required', 'length:11', 'phoneRules']
				}),
				xzqhxh: this.$util.rules({
					label: '银行卡所在省/市/区',
					rules: ['required']
				}),
				// wxh: this.$util.rules({
				// 	label: '微信号',
				// 	rules: ['required']
				// })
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
				this.baseFormData.qc = this.grInfo.grqch
				this.baseFormData.zjmc = this.grInfo.zjlb
				this.baseFormData.zjhm = this.grInfo.zjhm
				this.baseFormData.lxdh = this.grInfo.yddhhm
				this.baseFormData.khyh = this.grInfo.khyh
				this.baseFormData.yhkh = this.grInfo.yhzh
			}
			if (this.$store.getters['moduleLogin/getTempSelectList']) {
				this.zjitems = this.$store.getters['moduleLogin/getTempSelectList'].jyzzjmc;
			} else {
				await this.$http.get('/dictionary/bzzdzAll').then(async res => {
					let tempSelectList = {}
					res.forEach(val => {
						if (val.sfyx === '有效') {
							if (tempSelectList[val.zddm]) {
								tempSelectList[val.zddm].push(val)
							} else {
								tempSelectList[val.zddm] = [];
								tempSelectList[val.zddm].push(val);
							}

						}
					})
					console.log(159, tempSelectList)
					this.zjitems = tempSelectList.jyzzjmc
				})
			}
			if (this.zjitems) {
				let copyData = [];
				this.zjitems.forEach((v, m) => {
					copyData.push({
						value: m,
						text: v.zdz
					});
				});
				this.zjitems = copyData;
				this.baseFormData.zjmc = this.zjitems[0].value;
			}
		},
		methods: {
			// 获取选择的地区
			handleGetRegion(region) {
				console.log(12, region);
				if (String(region[2].dicvalue).length == 6) {
					this.baseFormData.xzqhxh = region[2].dicvalue;
				}
				this.region = region;
			},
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
			// navigateBack() {
			// 	uni.navigateBack();
			// },
			//绑定
			async save() {
				await this.validate().then(async res => {
					if (res) {
						// if(this.region){
						await this.$http
							.post('/model/application/saveShareProfitInfo', {
								ywbh: this.ywbh,
								qc: this.baseFormData.qc,
								zjmc: this.zjitems[this.baseFormData.zjmc].text,
								zjhm: this.baseFormData.zjhm.toLocaleUpperCase(),
								lxdh: this.baseFormData.lxdh,
								zjyxqlx: this.baseFormData.zjyxqlx,
								zjsxrq: this.baseFormData.zjsxrq,
								zjsxrq2: this.baseFormData.zjsxrq2,
								khyh: this.baseFormData.khyh,
								yhkh: this.baseFormData.yhkh,
								xzqhxh: this.baseFormData.xzqhxh,
							}).then(async res1 => {
								await this.$api.getLoginedUserInfo().then(async res2 => {
									res2.userinfo.dqdwlb = res2.dwinfo.dwlb
									this.$store.commit('moduleGrInfo/setGrInfo', res2);
									await this.eventChannel.emit('emitDeploymentFn', {
										ywbh: this.ywbh
									});
								})
							})
						// }else{
						// 	uni.showModal({
						// 		title:'提示',
						// 		content:'银行卡所在省/市/区为必填项',
						// 		showCancel:false
						// 	})
						// }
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