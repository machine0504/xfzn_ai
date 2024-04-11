<!-- 账号注册页 -->
<template>
	<view class="example">
		<!-- 基础用法，不包含校验规则 -->
		<uni-forms ref="form" :modelValue="baseFormData" labelPosition="left">
			<uni-forms-item name="grqch" required>
				<uni-easyinput v-model="baseFormData.grqch" placeholder="请输入姓名" />
			</uni-forms-item>
<!-- 			<uni-forms-item name="zjlb" required><uni-data-select v-model="baseFormData.zjlb" :localdata="zjitems"></uni-data-select></uni-forms-item>
			<template v-if="baseFormData.zjlb === '居民身份证'"> -->
			<uni-forms-item name="idzjhm" required>
				<uni-easyinput v-model="baseFormData.zjhm" type="idcard" placeholder="请输入证件号码" />
			</uni-forms-item>
<!-- 			</template>
			<template v-else>
				<uni-forms-item name="zjhm" required><uni-easyinput v-model="baseFormData.zjhm" placeholder="请输入证件号码" /></uni-forms-item>
			</template> -->
<!-- 			<uni-forms-item name="lxxxdz" required><uni-easyinput v-model="baseFormData.lxxxdz" placeholder="请输入联系地址" /></uni-forms-item>
			<uni-forms-item name="dlmm" required><uni-easyinput type="password" v-model="baseFormData.dlmm" placeholder="请输入密码"></uni-easyinput></uni-forms-item>
			<uni-forms-item name="dlmmSet" required><uni-easyinput type="password" v-model="baseFormData.dlmmSet" placeholder="请再次输入密码"></uni-easyinput></uni-forms-item>
			<uni-forms-item name="yzbm" required><uni-easyinput type="number" v-model="baseFormData.yzbm" placeholder="请输入邮政编码" /></uni-forms-item>
			<uni-forms-item name="xzqhxh" required>
				<pick-regions @getRegion="handleGetRegion"><uni-easyinput v-model="regionName" placeholder="点击选择行政区划" disabled /></pick-regions>
			</uni-forms-item> -->
<!-- 			<view style="width: 100%;height: auto;display: flex;justify-content: flex-end;margin-bottom: 8px;">
				<button class="fww-btn-primary" type="primary" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber" size="mini">获取本机号码</button>
			</view>
			<uni-forms-item name="yddhhm" required>
				<uni-easyinput v-model="baseFormData.yddhhm" type="number" placeholder="请输入手机号" />
			</uni-forms-item> -->
<!-- 			<uni-forms-item name="wxh" required>
				<uni-easyinput v-model="baseFormData.wxh" placeholder="请输入微信号" />
			</uni-forms-item> -->
		</uni-forms>
		<button class="fww-btn-primary" type="primary" @click="goRegister">认证</button>
	</view>
</template>

<script>
import pickRegions from '../components/pick-regions/pick-regions.vue';
export default {
	components: { pickRegions },
	data() {
		return {
			// 基础表单数据
			baseFormData: {
				grqch: '',
				zjlb: '居民身份证',
				zjhm: '',
				lxxxdz: '',
				dlmm: '',
				dlzh:'',
				dlmmSet: '',
				yzbm: '',
				xzqhxh: '',
				yddhhm: '',
				wxh: '',
				smrz: 0
			},
			zjitems: [],
			region: []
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
			lxxxdz: this.$util.rules({
				label: '联系地址',
				rules: ['required']
			}),
			dlmm: this.$util.rules({
				label: '登录密码',
				rules: ['required','minLength:8','maxLength:15','pasRules']
			}),
			dlmmSet: this.$util.rules({
				label: '确认密码',
				rules: ['required','minLength:8','maxLength:15','pasRules']
			}),
			yzbm: this.$util.rules({
				label: '邮政编码',
				rules: ['required']
			}),
			xzqhxh: this.$util.rules({
				label: '行政区划',
				rules: ['required']
			}),
			yddhhm: this.$util.rules({
				label: '手机号',
				rules: ['required', 'length:11', 'phoneRules']
			}),
			wxh: this.$util.rules({
				label: '微信号',
				rules: ['required']
			})
		});
	},
	onLoad(option){
		this.baseFormData.yddhhm=option.yddhhm
	},
	async onShow() {
		if(this.$store.getters['moduleLogin/getTempSelectList']){
			this.zjitems = this.$store.getters['moduleLogin/getTempSelectList'].jyzzjmc;
		}else{
			await this.$http.get('/dictionary/bzzdzAll').then(async res => {
				let tempSelectList={}
				res.forEach(val=>{
					if(val.sfyx==='有效'){
						if(tempSelectList[val.zddm]){
							tempSelectList[val.zddm].push(val)
						}else{
							tempSelectList[val.zddm] = [];
							tempSelectList[val.zddm].push(val);
						}
						
					}
				})
				console.log(159,tempSelectList)
				this.zjitems=tempSelectList.jyzzjmc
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
		await this.$http.post('/iinew/ywdy/getYwdy', { llywmc: '个人实名注册新建' }).then(res => {
			this.baseFormData.smrz = res.ywdy.sfsmrz;
		});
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
		getPhoneNumber(e){
			if(e.detail.errMsg==='getPhoneNumber:ok'){
				this.$http.get('/zt/gr/getPhonenumberByWx',{code:e.detail.code}).then(res=>{
					this.baseFormData.yddhhm=res.phoneNumber
				})
			}
		},
		// navigateBack() {
		// 	uni.navigateBack();
		// },
		//绑定
		async goRegister() {
			await this.validate().then(async res => {
				if (res) {
					if(this.baseFormData.dlmm==this.baseFormData.dlmmSet){
					await this.$http
						.post('/zt/gr/grxj', {
							grqch: this.baseFormData.grqch,
							zjlb: this.zjitems[this.baseFormData.zjlb].text,
							zjhm: this.baseFormData.zjhm.toLocaleUpperCase(),
							yddhhm: this.baseFormData.yddhhm,
							dlzh: this.baseFormData.yddhhm,
							openid:this.$store.getters['moduleLogin/getOpenid'],
							dlmm:this.baseFormData.dlmm,
							wxh: this.baseFormData.wxh,
							lxxxdz: this.baseFormData.lxxxdz,
							smrz: this.baseFormData.smrz,
							yzbm: this.baseFormData.yzbm,
							xzqhxh: this.baseFormData.xzqhxh
						})
						.then(async res1 => {
							await this.$api.login({ openid: this.$store.getters['moduleLogin/getOpenid'] }).then(async res2 => {
								//保存token
								await this.$store.commit('moduleLogin/setToken', res2.token);
								await this.$store.commit('moduleLogin/setLogin', true);
								await this.$api.getLoginedUserInfo().then(async res3 => {
									res3.userinfo.dqdwlb = res3.dwinfo.dwlb;
									await this.$store.commit('moduleGrInfo/setGrInfo', res3);
									await uni.showModal({
										title: '提示',
										content: '认证成功!',
										showCancel: false,
										success: res4 => {
											if (res4.confirm) {
												uni.switchTab({
													url: '/pages/index/index'
												});
											}
										}
									});
								});
							});
						});
					}else{
						uni.showModal({
							title:'提示',
							content:'密码前后不一致',
							showCancel:false,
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
		copyLxdh() {
			this.baseFormData.wxh = this.baseFormData.yddhhm;
		}
	}
};
</script>

<style lang="scss">
.example {
	padding: 15px;
	background-color: #fff;
	height: 100vh;
}
</style>
