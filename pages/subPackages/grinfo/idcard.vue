<!-- 账号注册页 -->
<template>
	<view class="container">
		<view class="example" style="padding-bottom: 0;">
			<!-- 基础用法，不包含校验规则 -->
			<uni-notice-bar v-if="grInfo.dwinfo.isrz==1" show-icon text="已开通分账入驻功能,如需修改基本信息,请先取消分账入驻功能后再修改" />
			<uni-forms ref="form" :modelValue="baseFormData">
				<uni-forms-item label="姓名" name="grqch" required label-width="80">
					<view class="custom-input-wrapper">
						<uni-easyinput v-model="baseFormData.grqch" placeholder="请输入"  :disabled="smrz==1?true:false" :inputBorder="false" />
					</view>
				</uni-forms-item>
				<view class="line"></view>
				<uni-forms-item label="联系电话" name="yddhhm" required label-width="80">
					<view class="custom-input-wrapper">
						<uni-easyinput v-model="baseFormData.yddhhm" type="number" placeholder="请输入" :clear="grInfo.dwinfo.isrz==0" :inputBorder="false" :disabled="grInfo.dwinfo.isrz==1" />
					</view>
				</uni-forms-item>
				<view class="line"></view>
			</uni-forms>
		</view>
		<uni-section title="证件信息" type="line">
			<view class="example">
				<uni-forms  ref="form1" :modelValue="baseFormData">
					<template v-if="smrz==1">
						<uni-forms-item label="证件类别" name="zjlb" required label-width="80">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="baseFormData.zjlb" placeholder="请输入" :disabled="true" :inputBorder="false" />
							</view>
						</uni-forms-item>
					</template>
					<template v-else>
						<uni-forms-item label="证件类别" name="zjlb" required label-width="80">
							<uni-data-select class="no-border-picker" :border="false" v-model="baseFormData.zjlb" :localdata="zjitems" style="font-size: 16px;" :clear="false"></uni-data-select>
						</uni-forms-item>
					</template>
					<view class="line"></view>
					<template v-if="baseFormData.zjlb == '0'">
						<uni-forms-item label="证件号码" name="idzjhm" required label-width="80">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="baseFormData.zjhm" type="idcard" :disabled="smrz==1?true:false" placeholder="请输入" :inputBorder="false"/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
					</template>
					<template v-else>
						<uni-forms-item label="证件号码" name="zjhm" required label-width="80">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="baseFormData.zjhm" placeholder="请输入" :disabled="smrz==1?true:false" :inputBorder="false"/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
					</template>
					<uni-forms-item label="有效期类型" name="zjyxqlx" required label-width="100">
						<uni-data-select v-model="baseFormData.zjyxqlx" :localdata="zjyxqlxArr" :clear="false" :border="false"  :disabled="grInfo.dwinfo.isrz==1"
							placeholder="请选择"></uni-data-select>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="生效日期" name="zjsxrq" required label-width="80">
						<uni-datetime-picker :border="false" ref="datetime" type="date" :clear-icon="false" v-model="baseFormData.zjsxrq" @change="maskClick"  :disabled="grInfo.dwinfo.isrz==1"/>
					</uni-forms-item>
					<view class="line"></view>
					<template v-if="baseFormData.zjyxqlx=='0'">
						<uni-forms-item label="失效日期" name="zjsxrq2" required label-width="80">
							<uni-datetime-picker :border="false" ref="datetimenew" type="date" :clear-icon="false" v-model="baseFormData.zjsxrq2" @change="maskClick1" :disabled="grInfo.dwinfo.isrz==1"/>
						</uni-forms-item>
					</template>
					<view class="line"></view>
				</uni-forms>
				<button v-if="grInfo.dwinfo.isrz==0" type="primary" @click="save" style="margin-top: 15px;">{{smrz!=1?'实名认证':'修改信息'}}</button>
			</view>
		</uni-section>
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
					grqch: '',
					zjlb: '0',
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
				smrz:'',
				token:'',
				faceResult:false,
				resultObj: {},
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
			this.token = this.$store.getters['moduleLogin/getToken'];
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
			});
			this.$refs.form1.setRules({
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
				if(this.smrz!=1){
					this.baseFormData.zjlb = this.zjitems[0].value;
				}
			}
			this.resultObj = this.$store.getters['moduleFace/getResultObj'] || {}
			this.getFaceResultFn()
		},
		methods: {
			async getFaceResultFn(){
				if (this.resultObj.biz_id) {
				  await this.$com.showLoading();
				  await this.$api.getResult(this.resultObj).then(async (res) => {
							console.log(res)
							if(res.status == 'OK'&&res.liveness_result.result=='PASS'&&res.verify_result.result_faceid.confidence > res.verify_result.result_faceid.thresholds['1e-4']){
								this.faceResult=true
								this.save()
							}else{
								uni.showModal({
									title:'提示',
									content:'人脸识别认证失败!',
									icon:Error,
									showCancel:false
								})
							}
				      await this.$com.hideLoading()
				    })
				}
			},
			maskClick(e){
				this.baseFormData.zjsxrq=e
				this.$refs.datetime.close()
				this.$forceUpdate()
			},
			maskClick1(e){
				this.baseFormData.zjsxrq2=e
				this.$refs.datetimenew.close()
				this.$forceUpdate()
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
				console.log(111)
				console.log(this.$util.checkCard(this.baseFormData.zjhm,this.baseFormData.zjsxrq))
				await this.validate().then(async res => {
					if (res) {
						let obj=this.$util.checkCard(this.baseFormData.zjhm,this.baseFormData.zjsxrq)
						if(obj.validate){
							if(obj.zjsxrq2&&obj.zjsxrq2!='长期有效'){
								this.baseFormData.zjsxrq2=obj.zjsxrq2
							}else if(obj.zjsxrq2&&obj.zjsxrq2=='长期有效'){
								this.baseFormData.zjyxqlx='1'
							}else{
								uni.showModal({
									title:'温馨提示',
									content:'日期格式不规范,请检查',
									showCancel:false,
									confirmText:'知道了'
								})
							}
							if(!this.faceResult && (this.smrz!=1?this.zjitems[this.baseFormData.zjlb].text:this.baseFormData.zjlb)=='居民身份证' && this.smrz!=1){
								await this.$util.face({grqch:this.baseFormData.grqch,zjhm:this.baseFormData.zjhm},{token:this.token});
							}else{
								await this.$http
									.post('/zt/gr/grRealname', {
										grqch: this.baseFormData.grqch,
										zjlb: this.smrz!=1?this.zjitems[this.baseFormData.zjlb].text:this.baseFormData.zjlb,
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
												content: this.smrz!=1?'实名认证成功':'修改信息成功',
												showCancel: false,
												success: (res3) => {
													if (res3.confirm) {
														this.$store.commit('moduleFace/setResultObj',{biz_id:'',biz_no:''});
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
					}
				}).catch(err=>{
					uni.showToast({
						title:err,
						icon:'error',
						duration:3000
					})
				})
			},
			//校验
			validate() {
				return new Promise((resolve, reject) => {
					this.$refs.form.validate()
						.then(res => {
							this.$refs.form1.validate()
								.then(res => {
									resolve('数据校验成功');
								})
								.catch(err => {
									rejetc('数据校验失败')
								});
						})
						.catch(err => {
							rejetc('数据校验失败')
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
	.uni-forms-item__label{
		width: 100px !important;
	}
	.uni-forms-item__label text{
		font-size: 16px !important;
		// color: #303133 !important;
	}
	.uni-forms-item{
		margin-bottom: 0px !important;
		padding: 10px 0 !important;
	}
	.line{
		width: 100%;
		height: 1px;
		background-color: rgb(214, 215, 217);
	}
</style>