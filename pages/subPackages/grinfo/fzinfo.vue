<template>
	<view>
		<!-- 基础用法，不包含校验规则 -->
		<uni-section title="入驻信息" type="line" v-if="grInfo.dwinfo.dwlb=='有房家庭'">
			<view class="example">
					<uni-forms ref="form" :modelValue="baseFormData">
						<uni-forms-item label="入驻状态" required label-width="100">
							<view class="custom-input-wrapper">
								<uni-easyinput :value="baseFormData.isrz==0?'未入驻':'已入驻'" disabled :inputBorder="false"/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
					</uni-forms>
			</view>
		</uni-section>
		<uni-section title="个人信息" type="line" v-if="grInfo.dwinfo.dwlb=='有房家庭'">
			<view class="example">
				<uni-forms ref="form1" :modelValue="baseFormData">
					<uni-forms-item label="姓名" required label-width="100">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.grqch" disabled :inputBorder="false"/>
						</view>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="联系电话" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.yddhhm" disabled :inputBorder="false"/>
						</view>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="证件类别" required label-width="100">
						<uni-easyinput v-model="baseFormData.zjlb" disabled :inputBorder="false"/>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="证件号码" required label-width="100">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.zjhm" disabled :inputBorder="false"/>
						</view>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="证件有效类型" required label-width="100">
						<uni-data-select v-model="baseFormData.zjyxqlx" :localdata="zjyxqlxArr" disabled :clear="false" :border="false"></uni-data-select>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="证件生效日期"  required label-width="100">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.zjsxrq" disabled :inputBorder="false"/>
						</view>
					</uni-forms-item>
					<view class="line"></view>
					<template v-if="baseFormData.zjyxqlx=='0'">
						<uni-forms-item label="证件失效日期" required label-width="100">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="baseFormData.zjsxrq2" disabled :inputBorder="false"/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
					</template>
				</uni-forms>
			</view>
		</uni-section>
		<uni-section title="银行信息" type="line" v-if="grInfo.dwinfo.dwlb=='有房家庭'">
			<view class="example">
				<uni-forms ref="form2" :modelValue="baseFormData">
					<uni-forms-item required label="银行卡号" label-width="100">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.yhzh" disabled :inputBorder="false"/>
						</view>
					</uni-forms-item>
					<view class="line"></view>
				</uni-forms>
				<button type="primary" @click="submit" v-if="baseFormData.isrz=='0'" style="margin-top: 15px;">开通入驻</button>
				<button type="primary" @click="editRz" v-else style="margin-top: 15px;">取消入驻</button>
			</view>
		</uni-section>
		<uni-section title="入驻信息" type="line" v-if="grInfo.dwinfo.dwlb!='有房家庭'">
			<view class="example">
					<uni-forms ref="form" :modelValue="formData">
						<uni-forms-item label="入驻状态" required label-width="100">
							<view class="custom-input-wrapper">
								<uni-easyinput :value="formData.dw.isrz==0?'未入驻':'已入驻'" disabled :inputBorder="false"/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
					</uni-forms>
			</view>
		</uni-section>
		<uni-section title="单位信息" type="line" v-if="grInfo.dwinfo.dwlb!='有房家庭'">
			<view class="example">
					<uni-forms ref="form1" :modelValue="formData">
						<uni-forms-item label="单位全称" required label-width="100">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.dwqch" disabled  type="textarea"/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item label="证件类别" required label-width="100">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.zjlb" disabled :inputBorder="false"/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item label="证件号码" required label-width="100">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.zjhm" disabled :inputBorder="false"/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item label="证件有效类型" required label-width="100">
							<uni-data-select v-model="formData.zjyxqlx" :localdata="zjyxqlxArr" disabled :clear="false" :border="false"></uni-data-select>
						</uni-forms-item>
						<view class="line"></view>
						<uni-forms-item label="证件生效日期"  required label-width="100">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.zjsxrq" disabled :inputBorder="false"/>
							</view>
						</uni-forms-item>
						<view class="line"></view>
						<template v-if="formData.zjyxqlx=='0'">
							<uni-forms-item label="证件失效日期" required label-width="100">
								<view class="custom-input-wrapper">
									<uni-easyinput v-model="formData.zjsxrq2" disabled :inputBorder="false"/>
								</view>
							</uni-forms-item>
							<view class="line"></view>
						</template>
					</uni-forms>
			</view>
		</uni-section>
		<uni-section title="法定代表人信息" type="line" v-if="grInfo.dwinfo.dwlb!='有房家庭'">
			<view class="example">
				<uni-forms ref="form2" :modelValue="formData">
					<uni-forms-item label="姓名" required label-width="100">
						<uni-easyinput v-model="formData.gr.grqch" disabled :inputBorder="false"/>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="证件类别" required label-width="100">
						<uni-easyinput v-model="formData.gr.zjlb" disabled :inputBorder="false"/>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="证件号码" required label-width="100">
						<uni-easyinput v-model="formData.gr.zjhm" disabled :inputBorder="false"/>
					</uni-forms-item>
					<view class="line"></view>
				</uni-forms>
			</view>
		</uni-section>
		<uni-section title="结算账户信息" type="line" v-if="grInfo.dwinfo.dwlb!='有房家庭'">
			<view class="example">
				<uni-forms ref="form3" :modelValue="formData">
					<uni-forms-item label="开户银行" required label-width="100">
						<uni-easyinput v-model="formData.khyh" disabled type="textarea"/>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="银行卡号" required label-width="100">
						<uni-easyinput v-model="formData.yhzh" disabled :inputBorder="false"/>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="账户类别" required label-width="100">
						<uni-easyinput v-model="formData.zhlb"  disabled :inputBorder="false"/>
					</uni-forms-item>
					<view class="line"></view>
				</uni-forms>
			</view>
		</uni-section>
		<uni-section title="发票收取授权信息" type="line" v-if="grInfo.dwinfo.dwlb!='有房家庭'">
			<uni-notice-bar v-if="formData.dw.isrz=='0'" show-icon text="授权信息请联系客服获取!" />
			<view class="example">
				<uni-forms ref="form4" :modelValue="fpData">
					<uni-forms-item label="授权状态" required label-width="100">
						<uni-easyinput :value="fpData.appId?'已授权':'未授权'" disabled :inputBorder="false"/>
					</uni-forms-item>
					<uni-forms-item label="第三方应用id" name="appId" required label-width="100">
						<uni-easyinput v-model="fpData.appId" :disabled="formData.dw.isrz=='0'?false:true" :inputBorder="false" placeholder="请输入" :clear="baseFormData.isrz==0" />
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="第三方应用Securet" name="appSecret" required label-width="100">
						<uni-easyinput v-model="fpData.appSecret" :disabled="formData.dw.isrz=='0'?false:true" :inputBorder="false" placeholder="请输入" :clear="baseFormData.isrz==0"/>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="租户数据中心id" name="accountId" required label-width="100">
						<uni-easyinput v-model="fpData.accountId" :disabled="formData.dw.isrz=='0'?false:true" :inputBorder="false" placeholder="请输入" :clear="baseFormData.isrz==0"/>
					</uni-forms-item>
					<view class="line"></view>
					<uni-forms-item label="登录用户" name="user" required label-width="100">
						<uni-easyinput v-model="fpData.user" :disabled="formData.dw.isrz=='0'?false:true" :inputBorder="false" placeholder="请输入" :clear="baseFormData.isrz==0"/>
					</uni-forms-item>
					<view class="line"></view>
				</uni-forms>
				<button type="primary" @click="dwsubmit" v-if="formData.dw.isrz=='0'" style="margin-top: 15px;">开通入驻</button>
				<button type="primary" @click="editRz" v-else style="margin-top: 15px;">取消入驻</button>
			</view>
		</uni-section>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				grInfo:null,
				baseFormData:{
					grqch: '',
					zjlb: '居民身份证',
					zjhm: '',
					yddhhm: '',
					zjyxqlx: '0',
					zjsxrq: '',
					zjsxrq2: '',
					yhzh:'',
					isrz:''
				},
				formData:{
					dwqch:'',
					zjlb:'',
					zjhm:'',
					zjyxqlx: '0',
					zjsxrq: '',
					zjsxrq2: '',
					gr:{
						grqch:'',
						zjlb:'',
						zjhm:''
					},
					dw:{
						isrz:0
					},
					yhkxzqh:'',
					khyh:'',
					yhzh:'',
					zhlb:'对公账户'
				},
				fpData:{
					appId:'',// "第三方应用id"
					appSecret:'',// "第三方应用Securet",
					accountId:'',// "租户数据中心id",
					user:'',// "登录用户"
				},
				zjyxqlxArr: [
					{
						value: "0",
						text: "非长期有效"
					},{
						value: "1",
						text: "长期有效"
					},
				],
			}
		},
		onReady() {
			if(this.$refs.form4){
				this.$refs.form4.setRules({
					appId: this.$util.rules({
						label: '第三方应用id',
						rules: ['required']
					}),
					appSecret: this.$util.rules({
						label: '第三方应用Securet',
						rules: ['required']
					}),
					accountId: this.$util.rules({
						label: '租户数据中心id',
						rules: ['required']
					}),
					user: this.$util.rules({
						label: '登录用户',
						rules: ['required']
					}),
				});
			}
		},
		methods:{
			dwsubmit(){
				if(this.grInfo.dwinfo.yhzh){
					uni.showModal({
						title:'提示',
						content:'尊敬的企业,开通分账入驻功能以后,将能发布应用模型。其他用户所购买您所发布的应用模型,购买额将按一定比列自动转入您的账户余额,隔日自动提现到账!',
						cancelText:'取消',
						confirmText:'开通',
						success: (res) => {
							if(res.confirm){
								this.validate().then(async respnose => {
									if(respnose){
										this.$http.post('/zt/dw/addDwAuthInfo',this.fpData).then(res11=>{
											this.$http.post('/model/application/saveShareProfitInfo',{}).then(res1=>{
												this.$api.getLoginedUserInfo().then(res2 => {
													res2.userinfo.dqdwlb = res2.dwinfo.dwlb
													this.$store.commit('moduleGrInfo/setGrInfo', res2);
													uni.showModal({
														title:'提示',
														content:'开通成功',
														showCancel:false,
														success: (response) => {
															if(response.confirm){
																uni.navigateBack()
															}
														}
													})
												})
											})
										})
									}
								}).catch(err=>{
									uni.showToast({
										title:err,
										icon:'error',
										duration:3000
									})
								})
							}else{
								uni.navigateBack()
							}
						}
					})
				}else{
					uni.showModal({
						title:'提示',
						content:'请先完善单位银行卡基本信息',
						success: (res) => {
							if(res.confirm){
								uni.navigateTo({
									url:'/pages/subPackages/grinfo/bkcard'
								})
							}else{
								uni.navigateBack()
							}
						}
					})
				}
			},
			editRz(){
				uni.showModal({
					title:'提示',
					content:'确定取消分账入驻功能?',
					success: (res) => {
						if(res.confirm){
							this.$http.get('/model/application/logoutShareProfit').then(res1=>{
								this.$api.getLoginedUserInfo().then(res2 => {
									res2.userinfo.dqdwlb = res2.dwinfo.dwlb
									this.$store.commit('moduleGrInfo/setGrInfo', res2);
									uni.showModal({
										title:'温馨提示',
										content:'取消分账入驻成功',
										showCancel:false,
										confirmText:'知道了',
										success: () => {
											uni.switchTab({
												url:'/pages/index/index'
											})
										}
									})
								})
							})
						}
					}
				})
			},
			//校验
			validate() {
				return new Promise((resolve, reject) => {
					this.$refs.form4.validate().then(res => {
							resolve('数据校验成功');
						}).catch(err => {
							reject('数据校验失败')
						});
				});
			},
			submit(){
				if(this.grInfo.smrz==1){
					if(this.grInfo.yhzh){
						uni.showModal({
							title:'提示',
							content:'尊敬的用户,开通分账入驻功能以后,将能发布应用模型。其他用户所购买您所发布的应用模型,购买额将按一定比列自动转入您的账户余额,隔日自动提现到账!',
							cancelText:'取消',
							confirmText:'开通',
							success: (res) => {
								if(res.confirm){
									this.$http.post('/model/application/saveShareProfitInfo',{}).then(res1=>{
										this.$api.getLoginedUserInfo().then(res2 => {
											res2.userinfo.dqdwlb = res2.dwinfo.dwlb
											this.$store.commit('moduleGrInfo/setGrInfo', res2);
											uni.showModal({
												title:'提示',
												content:'开通成功',
												showCancel:false,
												success: (response) => {
													if(response.confirm){
														uni.navigateBack()
													}
												}
											})
										})
									})
								}else{
									uni.navigateBack()
								}
							}
						})
					}else{
						uni.showModal({
							title:'提示',
							content:'请先完善银行卡基本信息',
							success: (res) => {
								if(res.confirm){
									uni.navigateTo({
										url:'/pages/subPackages/grinfo/bkcard'
									})
								}else{
									uni.navigateBack()
								}
							}
						})
					}
				}else{
					uni.showModal({
						title:'提示',
						content:'请先完善个人实名信息',
						success: (res) => {
							if(res.confirm){
								uni.navigateTo({
									url:'/pages/subPackages/grinfo/idcard'
								})
							}else{
								uni.navigateBack()
							}
						}
					})
				}
			}
		},
		async onShow() {
			await this.$http.post('/zt/dw/queryDwAuthInfo',{}).then(res=>{
				console.log(562,res)
				if(res.zgbm){
					this.fpData=JSON.parse(res.zgnr)
				}
			})
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			console.log(56622,this.grInfo)
			if (this.grInfo.grqch != this.grInfo.zjhm) {
				if(this.grInfo.dwinfo.dwlb=='有房家庭'){
					this.baseFormData.grqch = this.grInfo.grqch
					this.baseFormData.zjlb = this.grInfo.zjlb
					this.baseFormData.zjhm = this.grInfo.zjhm
					this.baseFormData.yddhhm = this.grInfo.yddhhm
					this.baseFormData.yhzh = this.grInfo.yhzh
					this.baseFormData.isrz=this.grInfo.dwinfo.isrz
					if(this.grInfo.lxshm){
						let lxshm=JSON.parse(this.grInfo.lxshm)
						this.baseFormData.zjyxqlx=lxshm.zjyxqlx
						this.baseFormData.zjsxrq=lxshm.zjsxrq
						this.baseFormData.zjsxrq2=lxshm.zjsxrq2
					}
				}else{
					await this.$http.get('/zt/dw/getDwAndAllGr').then(async res => {
						console.log(123, res);
						res.gr.map(v=>{
							if(v.js=='法定代表人'){
								this.formData.gr.grqch = v.grqch
								this.formData.gr.zjlb = v.zjlb
								this.formData.gr.zjhm = v.zjhm
								return
							}
						})
						this.formData.dwqch = this.grInfo.dwinfo.dwqch
						this.formData.zjlb = this.grInfo.dwinfo.zjmc
						this.formData.zjhm = this.grInfo.dwinfo.zjhm
						this.formData.khyh = this.grInfo.dwinfo.khyh
						this.formData.yhzh = this.grInfo.dwinfo.yhzh
						this.formData.dw.isrz=this.grInfo.dwinfo.isrz
						if(this.grInfo.dwinfo.lxshm){
							let lxshm=JSON.parse(this.grInfo.dwinfo.lxshm)
							this.formData.zjyxqlx=lxshm.zjyxqlx
							this.formData.zjsxrq=lxshm.zjsxrq
							this.formData.zjsxrq2=lxshm.zjsxrq2
						}
					})
				}
			}
			console.log(8445,this.grInfo)
		}
	}
</script>

<style lang="scss">
	.example {
		padding: 16px;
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
	.save-btn1{
		width: 200px;
		height: 40px;
		background-color: #4baffe;
		border-radius: 10px;
		color: white;
		font-size: 16px;
		text-align: center;
		line-height: 40px;
		margin-left: calc(50vw - 100px);
	}
	/* 使用深度选择器来更改uni-easyinput内部input的字体大小 */
	.custom-input-wrapper /deep/ input {
		font-size: 16px;
		/* 设置为需要的字体大小 */
	}
	.custom-input-wrapper-picker /deep/ input {
		background-color: #fff;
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