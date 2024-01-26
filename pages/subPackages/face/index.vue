<template>
	<view>
		<!-- 实名认证信息确认 -->
		<view class="code-face-view uni-pa-10">
			<view class="code-face-t uni-mb-10">
				<text class="text-t uni-mb-4 font-20">实名认证</text>
				<view class="text-st font-15">
					<text>为保障您的合法权益,请确保为本人操作!</text>
				</view>
			</view>
			<view class="fww-forms">
				<uni-forms ref="form" :modelValue="formData">
					<uni-forms-item name="grqch">
						<fww-input disabled v-model="formData.grqch" placeholder="姓名"></fww-input>
					</uni-forms-item>
					<uni-forms-item name="zjhm">
						<fww-input disabled v-model="formData.zjhm" placeholder="身份证号码"></fww-input>
					</uni-forms-item>
				</uni-forms>
				<view class="btn-view uni-mt-10">
					<button class="fww-btn-primary" type="primary" @click="faceFn">开始认证</button>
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
				grxh:'',
				grqch: '',
				zjhm: '',
			},
			grInfo:{
				grxh:'',
				grqch: '',
				zjhm: '',
				lxdh:''
			},
			token:'',
			type:'',
		};
	},
	onLoad(opt) {
		this.type = opt.type?opt.type:'';
	},
	onReady() {
		this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
		this.token = this.$store.getters['moduleLogin/getToken'];
		this.formData.grqch = this.grInfo.grqch;
		this.formData.zjhm = this.grInfo.zjhm;
		this.formData.grxh = this.grInfo.grxh;
	},
	methods: {
		async faceFn() {
			await this.$refs.form.validate();
			//更新用户信息-姓名证件号码
			await this.$com.showLoading();
			this.formData = {...this.formData,...{zjhm:this.formData.zjhm.toLocaleUpperCase()}};
			await this.$util.face({grqch:this.formData.grqch,zjhm:this.formData.zjhm},{token:this.token},this.tyep);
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
