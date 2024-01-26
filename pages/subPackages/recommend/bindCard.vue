<template>
	<view v-if="isShow">
		<!-- 绑定银行卡、签约云账户 -->
		<view class="code-face-view uni-pa-10">
			<view class="code-face-t uni-mb-10">
				<text class="text-t uni-mb-4 font-20">绑定银行卡</text>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">1.</text>
					<text>其他用户通过您分享的连接,完成小程序注册并付费后,其付费的70%将自动打入您绑定的银行卡号内!</text>
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">2.</text>
					<view><view class="r">首次绑定需要签约云账户!</view></view>	
				</view>
				<view class="text-st uni-px-4 font-15">
					<text class="text-xh">3.</text>
					<view><view class="r">点击“绑定并签约”即表示您已阅读并同意以上内容及<text style="color:#4baffe;z-index: 1;" @click="goAgreementFn('qyxy',qyxy.url)">{{qyxy.title}}</text></view></view>	
				</view>
			</view>
			<view class="fww-forms">
				<uni-forms ref="form" :modelValue="formData">
					<uni-forms-item name="khyh">
						<fww-input v-model="formData.khyh" placeholder="请输入开户银行名称"></fww-input>
					</uni-forms-item>
					<uni-forms-item name="yhzh">
						<fww-input v-model="formData.yhzh" placeholder="请输入开户银行帐号"></fww-input>
					</uni-forms-item>
				</uni-forms>
				<view class="btn-view uni-mt-10">
					<button v-if="qyzt===0" class="fww-btn-primary" type="primary" @click="bindQyxyFn">绑定并签约</button>
					<button v-else class="fww-btn-primary" type="primary" @click="bindBankFn">更换绑定</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isShow:false,
			formData: {
				khyh:'',
				yhzh: '',
			},
			qyzt:0,
			qyxy:{
				title:'',
				url:''
			}
		};
	},
	async onReady() {
		await this.init();
		this.$refs.form.setRules(
			{
				khyh:this.$util.rules({
					label:'开户银行名称',
					rules:['required']
				}),
				yhzh:this.$util.rules({
					label:'开户银行帐号',
					rules:['required']
				}),
			}
		)
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		this.token = this.$store.getters['moduleLogin/getToken'];
	},
	methods: {
		//获取签约状态和签约协议
		async init(){
			await this.$com.showLoading();
			await this.$http.all([()=>this.$http.get('/query/signing/status'),()=>this.$http.post('/call/adi/common',{type:'get',param:{},path:'/yzh-hqxyylUrl'})]).then(async resArr=>{
				this.qyzt = resArr[0].status;
				this.qyxy.title = resArr[1].title;
				this.qyxy.url = resArr[1].url;
				this.isShow = true;
				await this.$com.hideLoading();
			}).catch(async errArr=>{
				await this.$com.hideLoading();
				console.log(errArr)
				await this.$com.showModal('获取银行卡信息失败！',['返回','重试']).then(async btn=>{
					if(btn.btnIndex===0){
						uni.navigateBack();
					}else if(btn.btnIndex===1){
						await this.init();
					}
				})
			})
		},
		//跳转协议
		goAgreementFn(type,url){
		 uni.navigateTo({
		 	url:`/pages/subPackages/agreement/index?type=${type}&url=${encodeURIComponent(url)}`
		 })	
		},
		//发起签约
		async bindQyxyFn(){
			await this.$refs.form.validate();
			//
			await this.$com.showLoading();
			await this.$http.get('/sign/contract').then(async res=>{
				//签约成功
				if(res.confirm){
					//获取签约状态
					this.$http.get('/query/signing/status').then(async qy=>{
						this.qyzt = qy.status;
						await this.bindBankFn();
					})
				}else{
					await this.$com.hideLoading();
					await this.$com.showModal(`签约失败,请重试!`);
				}
			}).catch(async err=>{
				await this.$com.hideLoading();
				await this.$com.showModal(`${err}`);
			})
		},
		//绑定银行卡
		async bindBankFn() {
			await this.$refs.form.validate();
			//
			await this.$com.showLoading();
			let postData = {
				type:'get',
				param:{
					real_name:this.grInfo.grqch,
					id_card:this.grInfo.zjhm,
					card_no:this.formData.yhzh
				},
				path:'/yzh-yhk3ysyz'
			}
			await this.$http.post('/call/adi/common',postData).then(async r=>{
				await this.$http.post('/user/fill/bank',this.formData,{method:'PUT'}).then(async res=>{
					await this.$com.autoLogin(async()=>{
						await this.$com.showToast('绑定银行卡成功!');
						uni.navigateBack();
					});
				}).catch(async err=>{
					await this.$com.hideLoading();
					await this.$com.showModal(`${err}`);
				})
			}).catch(async e=>{
				await this.$com.hideLoading();
				await this.$com.showModal(`${e}`);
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
