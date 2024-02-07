<template>
	<view class="invoice-views" v-if="isShow">
		<view class="invoice-title">
			<view class="l">
				<text class="title-text">发票</text>
			</view>
			<view class="r">
				<text class="xz-text"></text>
				<uni-icons class="close-icon" type="clear" :size="30":color="'#dd524d'" @click="close"></uni-icons>
			</view>
		</view>
		<view class="invoice-content uni-px-8">
			<scroll-view scroll-y="true" :style="{'height':safeHeight*0.81 +'px','maxHeight':safeHeight - 130 +'px'}">
				<view class="invoice-item">
					<uni-section title="发票类型" type="line" class="fww-section"></uni-section>
					<view class="invoice-item-tag">
						<view class="invoice-tag" :class="{'active':fplxIndex===0}">
							<text>电子普通发票</text>
						</view>
					</view>
				</view>
				<view class="invoice-item">
					<uni-section title="支付类型" type="line" class="fww-section"></uni-section>
					<view class="invoice-item-tag">
						<view class="invoice-tag" :class="{'active':zflxIndex===0}" @click="zflxFn(0)">
							<text>个人支付</text>
						</view>
<!-- 						<view class="invoice-tag" :class="{'active':zflxIndex===1}" @click="zflxFn(1)">
							<text>对公支付</text>
						</view> -->
					</view>
					<view class="invoice-item-tip">
						<template v-if="zflxIndex===0">
							<view class="tip" style="margin-bottom: 0;">
								<text>点击“立即支付”按钮,直接使用微信支付!</text>
							</view>
						</template>
						<template v-if="zflxIndex===1">
							<view class="tip" style="margin-bottom: 0;">
								<text>点击“立即下单”按钮,获取支付链接,在PC上打开链接支付!</text>
							</view>
						</template>
					</view>
				</view>
				<view class="invoice-item">
					<uni-section title="发票抬头" type="line" class="fww-section"></uni-section>
					<view class="invoice-item-tag">
						<view class="invoice-tag" :class="{'active':fpttIndex===0}" @click="fpttFn(0)">
							<text>个人</text>
						</view>
						<view class="invoice-tag" :class="{'active':fpttIndex===1}" @click="fpttFn(1)">
							<text>单位</text>
						</view>
					</view>
					<view class="invoice-item-form fww-forms">
						<template v-if="fpttIndex===0">
							<uni-forms ref="form0" :modelValue="formData0">
<!-- 								<view class="tip">
									<text>个人开票只需要填写用于接收电子发票邮件的邮箱地址,抬头信息会自动从您的实名信息获取!</text>
								</view> -->
								<uni-forms-item name="grqch">
									<fww-input label="个人全称" type="textarea" v-model="formData0.grqch"></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input label="身份证号码" type="textarea" v-model="formData0.zjhm"></fww-input>
								</uni-forms-item>
								<uni-forms-item name="yx">
									<fww-input label="邮箱地址" v-model="formData0.yx" placeholder="用于接收电子发票邮件"></fww-input>
								</uni-forms-item>
							</uni-forms>
						</template>
						<template v-if="fpttIndex===1">
							<uni-forms ref="form1" :modelValue="formData1">
								<uni-forms-item name="dwqch">
									<fww-input type="textarea" label="单位名称" v-model="formData1.dwqch" ></fww-input>
								</uni-forms-item>
								<uni-forms-item name="zjhm">
									<fww-input type="textarea" label="纳税人识别号" v-model="formData1.zjhm" ></fww-input>
								</uni-forms-item>
								<uni-forms-item name="yx">
									<fww-input label="邮箱地址" v-model="formData1.yx" placeholder="用于接收电子发票邮件"></fww-input>
								</uni-forms-item>
							</uni-forms>
						</template>
					</view>
<!-- 					<template v-if="fpttIndex===1">
						<view class="invoice-item">
							<uni-section title="选填信息" type="line" class="fww-section"></uni-section>
							<fww-input label="单位地址" v-model="formData1.lxxxdz"></fww-input>
							<fww-input label="单位电话" v-model="formData1.gddhdh"></fww-input>
							<fww-input label="开户银行" v-model="formData1.fkfyhmc"></fww-input>
							<fww-input label="银行账号" v-model="formData1.fkfyhkh"></fww-input>
						</view>
					</template> -->
				</view>
			</scroll-view>
		</view>
		<view class="invoice-btn">
			<template v-if="zflxIndex===0">
				<button class="fww-btn-primary" type="primary" @click="payFn">立即支付</button>
			</template>
			<template v-if="zflxIndex===1">
				<button class="fww-btn-primary" type="primary" @click="payFn">立即下单</button>
			</template>
		</view>
	</view>
</template>

<script>
export default {
	name:"invoice",
	props:{
		data:{
			type: Object,
			default () {
				return {};
			},
		}
	},
	data() {
		return {
			isShow:false,
			safeHeight:0,
			fplxIndex:0,
			fpttIndex:0,
			zflxIndex:0,
			formData0:{
				yx:'',
				vipLevel:'',
				openId:'',
			},
			formData1:{
				dwqch:'',
				zjhm:'',
				fkfyhmc:'',
				fkfyhkh:'',
				gddhdh:'',
				lxxxdz:'',
				yx:'',
				vipLevel:'',
				openId:'',
			}
		};
	},
	async onReady() {
		this.safeHeight = this.$util.ENV.safeHeight - 44;
		this.isShow = true;
		await this.formSetRules();
	},
	methods:{
		close(data){
			this.$emit('close',data);
		},
		async formSetRules(){
			if(this.fpttIndex===0){
				await setTimeout(async()=>{
					await this.$refs.form0.setRules(
						{
							yx:this.$util.rules({
								label:'邮箱地址',
								rules:['required','emailRules']
							})
						}
					);
					await this.$com.hideLoading();
				},0)	
			}else if(this.fpttIndex===1){
				await setTimeout(async ()=>{
					await this.$refs.form1.setRules(
						{
							dwqch:this.$util.rules({
								label:'单位名称',
								rules:['required']
							}),
							zjhm:this.$util.rules({
								label:'纳税人识别号',
								rules:['required']
							}),
							yx:this.$util.rules({
								label:'邮箱地址',
								rules:['required','emailRules']
							})
						}
					);
					await this.$com.hideLoading();
				},0)	
			}
		},
		async fpttFn(index){
			if(this.fpttIndex!==index){
				// await this.$com.showLoading();
				this.fpttIndex = index;
				await this.formSetRules();
			}
		},
		zflxFn(index){
			if(this.zflxIndex!==index){
				this.zflxIndex = index;
			}
		},
		async payFn(){
			let orderObj = {
				vipLevel:this.data.vipLevel,
				openid:this.data.openId,
			};
			if(this.zflxIndex===0){
				orderObj.payType = 'gr';
			}else if(this.zflxIndex===1){
				orderObj.payType = 'dw';
			}
			if(this.fpttIndex===0){
				await this.$refs.form0.validate();
				orderObj.yx = this.formData0.yx;
			}else if(this.fpttIndex===1){
				await this.$refs.form1.validate();
				orderObj.dwKp = {};
				orderObj.dwKp.dwqch = this.formData1.dwqch;
				orderObj.dwKp.zjhm = this.formData1.zjhm;
				orderObj.dwKp.lxxxdz = this.formData1.lxxxdz;
				orderObj.dwKp.gddhdh = this.formData1.gddhdh;
				orderObj.dwKp.fkfyhmc = this.formData1.fkfyhmc;
				orderObj.dwKp.fkfyhkh = this.formData1.fkfyhkh;
				orderObj.yx = this.formData1.yx;
			}
			await this.$api.createVipOrder(orderObj,{method:'POST'}).then(async order=>{
				await this.$util.pay(order).then(async res=>{
					await this.close({type:'success',data:res});
				}).catch(err=>{
					uni.showToast({
						title:err,
						icon:'error',
					})
				})
			})
		}
	}
};
</script>

<style lang="scss" scoped>
.invoice-title{
	position: relative;
	display: flex;
	justify-content: space-between;
	align-items: center;
	line-height: 20px;
	padding: 5px 14px;
	.l{
		.title-text{
			font-size: 18px;
			font-weight: bolder;
			letter-spacing: 2px;
			white-space: nowrap;
			text-overflow: ellipsis;
		}
	}
	.r{
		display: flex;
		justify-content: center;
		align-items: center;
		.xz-text{
			font-size: 14px;
			color: #999;
			margin-right: 8px;
		}
		.close-icon{
			margin-top: 5px;
			paddingleft: 5px;
		}
	}
}
.invoice-item{
	.invoice-item-tag{
		display: flex;
		justify-content: flex-start;
		align-items: center;
		margin-bottom: 5px;
		.invoice-tag{
			box-sizing: border-box;
			padding: 5px 10px;
			border-radius: 15px;
			font-size: 14px;
			display: flex;
			justify-content: center;
			align-items: center;
			margin-right: 15px;
			min-width: 80px;
			border: 1px solid transparent;
			color: #999;
			background-color: #dedede;
			&.active{
				border: 1px solid #f00f00;
				color: #f00f00;
				background-color: rgba(255, 202, 202, 0.8);
			}
		}
	}
	.invoice-item-form{
		margin-top: 15px;
	}
	.invoice-item-tip{
		margin-top: 10px;
	}
	.tip{
		font-size: 14px;
		text-indent: 15px;
		color: #999;
		margin-bottom: 10px;
	}
}
.invoice-btn{
	padding: 5px 14px 10px;
	border-top: 1px solid #dedede;
}
</style>
