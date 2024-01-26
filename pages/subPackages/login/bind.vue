<template>
	<view>
		<!-- 实名认证信息确认 -->
		<view class="code-face-view uni-pa-10">
			<view class="code-face-t uni-mb-10">
				<text class="text-t uni-mb-4 font-20">基本信息</text>
				<view class="text-st font-15">
					<text>请仔细填写并核对以下信息!</text>
				</view>
			</view>
			<view class="fww-forms">
				<uni-forms ref="form" :modelValue="formData">
					<uni-forms-item name="lxdh">
						<fww-input disabled v-model="formData.lxdh" placeholder="请输入手机号">
							<template slot="right">
								<button class="mini-btn fww-btn-primary" type="primary" size="mini" open-type="getPhoneNumber" @getphonenumber="getPhoneNumber">更换</button>
							</template>
						</fww-input>
					</uni-forms-item>
					<uni-forms-item name="grqch">
						<fww-input v-model="formData.grqch" placeholder="请输入姓名"></fww-input>
					</uni-forms-item>
					<uni-forms-item name="zjhm">
						<fww-input v-model="formData.zjhm" placeholder="请输入身份证号码"></fww-input>
					</uni-forms-item>
				</uni-forms>
				<view class="btn-view uni-mt-10">
					<button class="fww-btn-primary" type="primary" @click="bindFn">立即绑定</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			formData: {
				lxdh:'',
				grqch: '',
				zjhm: '',
				zjlb:'',
				invitationCode:'',
				openid:'',
			},
			grInfo:{
				lxdh:'',
				grqch: '',
				zjhm: '',
				zjlb:'',
				invitationCode:'',
				openid:'',
			},
		};
	},
	onLoad() {
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		this.formData.openid = this.$store.getters['moduleLogin/getOpenid'];
		this.formData.lxdh = this.grInfo.lxdh;
		this.formData.grqch = this.grInfo.grqch;
		this.formData.zjhm = this.grInfo.zjhm;
		this.formData.zjlb = '居民身份证';
	},
	onReady() {
		this.$refs.form.setRules(
			{
				lxdh:this.$util.rules({
					label:'手机号',
					rules:['required','phoneRules']
				}),
				grqch:this.$util.rules({
					label:'姓名',
					rules:['required']
				}),
				zjhm:this.$util.rules({
					label:'身份证号码',
					rules:['required','idRules']
				}),
			}
		)
	},
	methods: {
		async getPhoneNumber(e){
			if(e.detail.errMsg==='getPhoneNumber:ok'){
				await this.$com.showLoading();
				await this.$http.get('/user/get/phone/code',{code:e.detail.code}).then(async res=>{
					await this.$com.hideLoading();
					this.formData.lxdh = res;
				}).catch(async err=>{
					await this.$com.hideLoading();
					await this.$com.showToast(`更换手机号失败`);
				})
			}else if(e.detail.errMsg==='getPhoneNumber:fail user cancel'){
				await this.$com.showToast(`用户取消`);
			}else if(e.detail.errMsg==='getPhoneNumber:fail user deny'){
				await this.$com.showToast(`用户拒绝`);
			}
		},
		async bindFn() {
			await this.$refs.form.validate();
			await this.$com.showLoading();
			let formData = {...this.formData,...{zjhm:this.formData.zjhm.toLocaleUpperCase()}};
			console.log(formData);
			//校验姓名身份证
			await this.$http.post('/call/adi/common',{
				type:'get',
				param:{
					real_name:this.formData.grqch,
					id_card:this.formData.zjhm
				},
				path:'/yzh-sfzsmyz'
			}).then(async r=>{
				//注册账号
				await this.$http.post('/user/assignWxUserToLxdh',formData).then(async response=>{
						this.$store.commit('moduleLogin/setAutoLogin',true);
						await this.$com.hideLoading();
						await this.$com.showToast('信息绑定成功!',{success:()=>{
							uni.switchTab({
								url: `/pages/index/index`,
							})
						}});
					}).catch(async error=>{
						await this.$com.hideLoading();
						await this.$com.showToast('信息绑定失败,请重试!');
					})
			}).catch(async e=>{
				await this.$com.hideLoading();
				await this.$com.showToast('姓名和身份证号码校验失败!');
			})
		},
	}
};
</script>

<style lang="scss" scoped>
.code-face-t {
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
</style>
