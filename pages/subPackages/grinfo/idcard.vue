<!-- 账号注册页 -->
<template>
	<view class="example">
		<!-- 基础用法，不包含校验规则 -->
		<uni-forms ref="form" :modelValue="baseFormData" labelPosition="left">
			<uni-forms-item label="姓名" name="grqch" required>
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.grqch" placeholder="请输入" :disabled="smrz==1?true:false"/>
				</view>
			</uni-forms-item>
			<uni-forms-item label="证件类别" name="zjlb" required>
				<uni-data-select v-model="baseFormData.zjlb" :localdata="zjitems" style="font-size: 16px;" :clear="false" :disabled="smrz==1?true:false"></uni-data-select>
			</uni-forms-item>
			<template v-if="baseFormData.zjlb === '居民身份证'">
				<uni-forms-item label="证件号码" name="idzjhm" required>
					<view class="custom-input-wrapper">
						<uni-easyinput v-model="baseFormData.zjhm" type="idcard" placeholder="请输入" :disabled="smrz==1?true:false"/>
					</view>
				</uni-forms-item>
			</template>
			<template v-else>
				<uni-forms-item label="证件号码" name="zjhm" required>
					<view class="custom-input-wrapper">
						<uni-easyinput v-model="baseFormData.zjhm" placeholder="请输入" :disabled="smrz==1?true:false"/>
					</view>
				</uni-forms-item>
			</template>
<!-- 			<view style="width: 100%;height: auto;display: flex;justify-content: flex-end;margin-bottom: 8px;">
				<button class="fww-btn-primary" type="primary" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber" size="mini">获取本机号码</button>
			</view> -->
			<uni-forms-item label="联系电话" name="yddhhm" required>
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.yddhhm" type="number" placeholder="请输入" />
				</view>
			</uni-forms-item>
			<uni-forms-item label="证件有效期类型" name="zjyxqlx" required>
				<uni-data-select v-model="baseFormData.zjyxqlx" :localdata="zjyxqlxArr"
					placeholder="请选择"></uni-data-select>
			</uni-forms-item>
			<uni-forms-item label="证件生效日期" name="zjsxrq" required>
				<view class="custom-input-wrapper" @click="datetimeFn">
					<uni-easyinput v-model="baseFormData.zjsxrq" type="number"
						placeholder="点击选择" disabled/>
				</view>
			</uni-forms-item>
			<template v-if="baseFormData.zjyxqlx=='0'">
				<uni-forms-item label="证件失效日期" name="zjsxrq2" required>
					<view class="custom-input-wrapper" @click="datetimeFn1">
						<uni-easyinput v-model="baseFormData.zjsxrq2" type="number"
							placeholder="点击选择" disabled/>
					</view>
				</uni-forms-item>
			</template>
<!-- 			<uni-forms-item label="联系地址" name="lxxxdz">
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.lxxxdz" placeholder="请输入" />
				</view>
			</uni-forms-item> -->
			<!-- 			<uni-forms-item name="dlmm" required><uni-easyinput type="password" v-model="baseFormData.dlmm" placeholder="请输入密码"></uni-easyinput></uni-forms-item>
			<uni-forms-item name="dlmmSet" required><uni-easyinput type="password" v-model="baseFormData.dlmmSet" placeholder="请再次输入密码"></uni-easyinput></uni-forms-item> -->
<!-- 			<uni-forms-item label="国家" name="lxgj">
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.lxgj" placeholder="请输入" />
				</view>
			</uni-forms-item>
			<uni-forms-item label="民族" name="mz">
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.mz" placeholder="请输入" />
				</view>
			</uni-forms-item>
			<uni-forms-item label="户籍" name="hj">
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.hj" placeholder="请输入" />
				</view>
			</uni-forms-item>
			<uni-forms-item label="开户银行" name="khyh">
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.khyh" placeholder="请输入" />
				</view>
			</uni-forms-item>
			<uni-forms-item label="银行账号" name="yhzh">
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.yhzh" placeholder="请输入" />
				</view>
			</uni-forms-item>
			<uni-forms-item label="省/市/区" name="xzqhxh">
				<pick-regions @getRegion="handleGetRegion">
					<view class="custom-input-wrapper custom-input-wrapper-picker">
						<uni-easyinput v-model="regionName" placeholder="点击选择行政区划" disabled />
					</view>
				</pick-regions>
			</uni-forms-item>
			<uni-forms-item label="邮政编码" name="yzbm">
				<view class="custom-input-wrapper">
					<uni-easyinput type="number" v-model="baseFormData.yzbm" placeholder="请输入" />
				</view>
			</uni-forms-item>
			<uni-forms-item label="邮箱" name="yx">
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.yx" placeholder="请输入" />
				</view>
			</uni-forms-item>
			<uni-forms-item label="微信号" name="wxh">
				<view class="custom-input-wrapper">
					<uni-easyinput v-model="baseFormData.wxh" placeholder="请输入" />
				</view>
			</uni-forms-item> -->
		</uni-forms>
		<view v-show="datetimeShow">
			<uni-datetime-picker ref="datetime" type="date" :clear-icon="false" v-model="baseFormData.zjsxrq" @change="maskClick" @maskClick="maskFn"/>
		</view>
		<view v-show="datetimeShow1">
			<uni-datetime-picker ref="datetimenew" type="date" :clear-icon="false" v-model="baseFormData.zjsxrq2" @change="maskClick1" @maskClick="maskFn1"/>
		</view>
		<button class="save-btn" type="primary" @click="save">保存</button>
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
				datetimeShow:false,
				datetimeShow1:false,
				// 基础表单数据
				baseFormData: {
					grqch: '',
					zjlb: '居民身份证',
					zjhm: '',
					yddhhm: '',
					zjyxqlx: '0',
					zjsxrq: '',
					zjsxrq2: '',
				},
				zjitems: [],
				region: [],
				grInfo: {},
				placeholderStyle: "font-size:16px !important",
				zjyxqlxArr: [
					{
						value: "0",
						text: "非长期有效"
					},{
						value: "1",
						text: "长期有效"
					},
				],
				smrz:''
				// styles: {
				// 	color: '#2979FF',
				// 	borderColor: '#2979FF',
				// 	fontSize:'16px'
				// }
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
				grqch: this.$util.rules({
					label: '个人全称',
					rules: ['required', 'minLength:2']
				}),
				zjlb: this.$util.rules({
					label: '证件类别',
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
				yddhhm: this.$util.rules({
					label: '联系电话',
					rules: ['required', 'length:11', 'phoneRules']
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
				// wxh: this.$util.rules({
				// 	label: '微信号',
				// 	rules: ['required']
				// })
			});
		},
		onLoad(option) {
			this.baseFormData.yddhhm = option.yddhhm
		},
		async onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			if (this.grInfo.grqch != this.grInfo.zjhm) {
				this.baseFormData.grqch = this.grInfo.grqch
				this.baseFormData.zjlb = this.grInfo.zjlb
				this.baseFormData.zjhm = this.grInfo.zjhm
				this.baseFormData.yddhhm = this.grInfo.yddhhm
				this.smrz=this.grInfo.smrz
				if(this.grInfo.dwinfo.lxshm){
					let lxshm=JSON.parse(this.grInfo.dwinfo.lxshm)
					this.baseFormData.zjyxqlx=lxshm.zjyxqlx
					this.baseFormData.zjsxrq=lxshm.zjsxrq.substring(0,4)+'-'+lxshm.zjsxrq.substring(4,6)+'-'+lxshm.zjsxrq.substring(6,8)
					this.baseFormData.zjsxrq2=lxshm.zjsxrq2.substring(0,4)+'-'+lxshm.zjsxrq2.substring(4,6)+'-'+lxshm.zjsxrq2.substring(6,8)
				}
			}
			console.log(512, this.grInfo)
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
				this.baseFormData.zjlb = this.zjitems[0].value;
			}
		},
		methods: {
			datetimeFn(){
				this.datetimeShow=true
				this.$refs.datetime.show()
			},
			maskClick(e){
				this.datetimeShow=false
				this.baseFormData.zjsxrq=e
				this.$refs.datetime.close()
				this.$forceUpdate()
			},
			maskFn(){
				this.datetimeShow=false
			},
			datetimeFn1(){
				this.datetimeShow1=true
				this.$refs.datetimenew.show()
			},
			maskClick1(e){
				this.datetimeShow1=false
				this.baseFormData.zjsxrq2=e
				this.$refs.datetimenew.close()
				this.$forceUpdate()
			},
			maskFn1(){
				this.datetimeShow1=false
			},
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
						if(this.zjitems[this.baseFormData.zjlb].text=='居民身份证'){
							//await this.$util.face({grqch:this.baseFormData.grqch,zjhm:this.baseFormData.zjhm},{token:this.$store.getters['moduleLogin/getToken']});
							await this.$http
								.post('/zt/gr/grRealname', {
									grqch: this.baseFormData.grqch,
									zjlb: this.zjitems[this.baseFormData.zjlb].text,
									zjhm: this.baseFormData.zjhm.toLocaleUpperCase(),
									yddhhm: this.baseFormData.yddhhm,
									zjyxqlx: this.baseFormData.zjyxqlx,
									zjsxrq: this.baseFormData.zjsxrq.replace(/-/g,''),
									zjsxrq2: this.baseFormData.zjsxrq2.replace(/-/g,''),
								}).then(async res1 => {
									await this.$api.getLoginedUserInfo().then(async res2 => {
										res2.userinfo.dqdwlb = res2.dwinfo.dwlb
										this.$store.commit('moduleGrInfo/setGrInfo', res2);
										await uni.showModal({
											title: '提示',
											content: '保存成功',
											showCancel: false,
											success: (res3) => {
												if (res3.confirm) {
													uni.switchTab({
														url: '/pages/mine/mine'
													})
												}
											}
										})
									})
								})
						}else{
							await this.$http
								.post('/zt/gr/grRealname', {
									grqch: this.baseFormData.grqch,
									zjlb: this.zjitems[this.baseFormData.zjlb].text,
									zjhm: this.baseFormData.zjhm.toLocaleUpperCase(),
									yddhhm: this.baseFormData.yddhhm,
									zjyxqlx: this.baseFormData.zjyxqlx,
									zjsxrq: this.baseFormData.zjsxrq.replace(/-/g,''),
									zjsxrq2: this.baseFormData.zjsxrq2.replace(/-/g,''),
								}).then(async res1 => {
									await this.$api.getLoginedUserInfo().then(async res2 => {
										res2.userinfo.dqdwlb = res2.dwinfo.dwlb
										this.$store.commit('moduleGrInfo/setGrInfo', res2);
										await uni.showModal({
											title: '提示',
											content: '保存成功',
											showCancel: false,
											success: (res3) => {
												if (res3.confirm) {
													uni.switchTab({
														url: '/pages/mine/mine'
													})
												}
											}
										})
									})
								})
						}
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
		padding: 16px;
	}

	/* 使用深度选择器来更改uni-easyinput内部input的字体大小 */
	.custom-input-wrapper /deep/ input {
		font-size: 16px;
		/* 设置为需要的字体大小 */
	}
	.custom-input-wrapper-picker /deep/ input {
		background-color: #fff;
	}
	.save-btn{
		width: 200px;
		height: 40px;
		background-color: #4baffe;
		border-radius: 10px;
		color: white;
		font-size: 16px;
		text-align: center;
		line-height: 40px;
		margin-left: calc(50vw - 108px);
	}
</style>