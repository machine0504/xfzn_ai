<template>
	<view>
		<!-- 基础用法，不包含校验规则 -->
		<view class="example" v-if="grInfo.dwinfo.dwlb=='有房家庭'">
			<template>
				<uni-forms ref="form" :modelValue="baseFormData" labelPosition="left">
					<uni-forms-item label="入驻状态" required>
						<view class="custom-input-wrapper">
							<uni-easyinput :value="baseFormData.isrz==0?'未入驻':'已入驻'" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="姓名" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.grqch" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="证件类别" required>
						<uni-easyinput v-model="baseFormData.zjlb" disabled />
					</uni-forms-item>
					<template>
						<uni-forms-item label="证件号码" required>
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="baseFormData.zjhm" disabled />
							</view>
						</uni-forms-item>
					</template>
					<uni-forms-item label="联系电话" required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.yddhhm" disabled />
						</view>
					</uni-forms-item>
					<uni-forms-item label="证件有效期类型" required>
						<uni-data-select v-model="baseFormData.zjyxqlx" :localdata="zjyxqlxArr" disabled :clear="false"></uni-data-select>
					</uni-forms-item>
					<uni-forms-item label="证件生效日期"  required>
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.zjsxrq" disabled />
						</view>
					</uni-forms-item>
					<template v-if="baseFormData.zjyxqlx=='0'">
						<uni-forms-item label="证件失效日期" required>
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="baseFormData.zjsxrq2" disabled />
							</view>
						</uni-forms-item>
					</template>
					<uni-forms-item required label="银行卡号">
						<view class="custom-input-wrapper">
							<uni-easyinput v-model="baseFormData.yhzh" disabled/>
						</view>
					</uni-forms-item>
				</uni-forms>
				<button class="save-btn" type="primary" @click="submit" v-if="baseFormData.isrz=='0'">开通</button>
			</template>
		</view>
		<view v-else>
			<template>
				<uni-forms ref="form" :modelValue="formData" labelPosition="left">
					<uni-card title="入驻信息">
						<uni-forms-item label="入驻状态" required>
							<view class="custom-input-wrapper">
								<uni-easyinput :value="formData.dw.isrz==0?'未入驻':'已入驻'" disabled/>
							</view>
						</uni-forms-item>
					</uni-card>
					<uni-card title="单位基本信息">
						<uni-forms-item label="全称" required>
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.dwqch" disabled  type="textarea"/>
							</view>
						</uni-forms-item>
						<uni-forms-item label="证件类别" required>
							<uni-easyinput v-model="formData.zjlb" disabled />
						</uni-forms-item>
						<template>
							<uni-forms-item label="证件号码" required>
								<view class="custom-input-wrapper">
									<uni-easyinput v-model="formData.zjhm" disabled />
								</view>
							</uni-forms-item>
						</template>
						<uni-forms-item label="证件有效期类型" required>
							<uni-data-select v-model="formData.zjyxqlx" :localdata="zjyxqlxArr" disabled :clear="false"></uni-data-select>
						</uni-forms-item>
						<uni-forms-item label="证件生效日期"  required>
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.zjsxrq" disabled />
							</view>
						</uni-forms-item>
						<template v-if="formData.zjyxqlx=='0'">
							<uni-forms-item label="证件失效日期" required>
								<view class="custom-input-wrapper">
									<uni-easyinput v-model="formData.zjsxrq2" disabled />
								</view>
							</uni-forms-item>
						</template>
					</uni-card>
					<uni-card title="法定代表人信息">
						<uni-forms-item label="姓名" required>
							<uni-easyinput v-model="formData.gr.grqch" disabled />
						</uni-forms-item>
						<uni-forms-item label="证件类别" required>
							<uni-easyinput v-model="formData.gr.zjlb" disabled />
						</uni-forms-item>
						<uni-forms-item label="证件号码" required>
							<uni-easyinput v-model="formData.gr.zjhm" disabled />
						</uni-forms-item>
					</uni-card>
					<uni-card title="结算账户信息">
						<uni-forms-item label="开户银行" required>
							<uni-easyinput v-model="formData.khyh" disabled type="textarea"/>
						</uni-forms-item>
						<uni-forms-item label="银行卡号" required>
							<uni-easyinput v-model="formData.yhzh" disabled />
						</uni-forms-item>
						<uni-forms-item label="账户类别" required>
							<uni-easyinput v-model="formData.zhlb"  disabled />
						</uni-forms-item>
					</uni-card>
				</uni-forms>
				<button type="primary" @click="dwsubmit" v-if="formData.dw.isrz=='0'" class="save-btn1">开通</button>
			</template>
		</view>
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
		onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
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
					this.formData.dwqch = this.grInfo.dwinfo.dwqch
					this.formData.zjlb = this.grInfo.dwinfo.zjmc
					this.formData.zjhm = this.grInfo.dwinfo.zjhm
					this.formData.khyh = this.grInfo.dwinfo.khyh
					this.formData.yhzh = this.grInfo.dwinfo.yhzh
					this.formData.dw.isrz=this.grInfo.dwinfo.isrz
					this.formData.gr.grqch = this.grInfo.grqch
					this.formData.gr.zjlb = this.grInfo.zjlb
					this.formData.gr.zjhm = this.grInfo.zjhm
					if(this.grInfo.dwinfo.lxshm){
						let lxshm=JSON.parse(this.grInfo.dwinfo.lxshm)
						this.formData.zjyxqlx=lxshm.zjyxqlx
						this.formData.zjsxrq=lxshm.zjsxrq
						this.formData.zjsxrq2=lxshm.zjsxrq2
					}
				}
			}
			console.log(8445,this.grInfo)
		}
	}
</script>

<style lang="scss" scoped>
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
		padding-bottom: 16px;
	}
</style>