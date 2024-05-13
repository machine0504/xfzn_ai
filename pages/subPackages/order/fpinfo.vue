<template>
	<view class="">
		<!-- 基础用法，不包含校验规则 -->
		<view class="copy-btn" @click="copyInfo">
			<view class="copy-text">
				<text style="display: block;width: 100%;text-align: center;font-size: 14px;color: white;">复制</text>
				<text style="display: block;width: 100%;text-align: center;font-size: 14px;color: white;">抬头</text>
			</view>
		</view>
		<view class="uni-padding-wrap uni-common-mt" style="padding: 16px 16px 0 16px;">
			<uni-segmented-control :current="current" :values="items" :style-type="styleType"
				:active-color="activeColor" @clickItem="onClickItem" />
		</view>
		<view v-if="current == 1">
			<template>
				<uni-forms ref="form" :modelValue="baseFormData" labelPosition="left">
					<uni-card title="开票信息">
						<uni-forms-item label="抬头名称">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="baseFormData.grqch" placeholder="可选填"/>
							</view>
						</uni-forms-item>
						<uni-forms-item label="注册电话">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="baseFormData.yddhhm" placeholder="可选填" />
							</view>
						</uni-forms-item>
						<uni-forms-item label="收票邮箱">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="baseFormData.yx" placeholder="请注意填写正确邮箱格式,可选填" />
							</view>
						</uni-forms-item>
					</uni-card>
				</uni-forms>
				<button class="btn" @click="submit">开具发票</button>
			</template>
		</view>
		<view v-if="current == 0">
			<template>
				<uni-forms ref="form" :modelValue="formData" labelPosition="left">
					<uni-card title="开票信息">
						<uni-forms-item label="抬头名称" required name="dwqch">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.dwqch" type="textarea"/>
							</view>
						</uni-forms-item>
						<uni-forms-item label="单位税号" required name="zjhm">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.zjhm" />
							</view>
						</uni-forms-item>
						<uni-forms-item label="收票邮箱" name="yx">
							<view class="custom-input-wrapper">
								<uni-easyinput v-model="formData.yx" placeholder="请注意填写正确邮箱格式,可选填"/>
							</view>
						</uni-forms-item>
						<uniCollapse accordion @change="openColFn">
							<uniCollapseitem :title="coltitle">
								<uni-forms-item label="注册电话" name="yddhhm">
									<view class="custom-input-wrapper">
										<uni-easyinput v-model="formData.yddhhm" />
									</view>
								</uni-forms-item>
								<uni-forms-item label="开户银行">
									<view class="custom-input-wrapper">
										<uni-easyinput v-model="formData.khyh" type="textarea"/>
									</view>
								</uni-forms-item>
								<uni-forms-item label="银行账号">
									<view class="custom-input-wrapper">
										<uni-easyinput v-model="formData.yhzh" />
									</view>
								</uni-forms-item>
								<uni-forms-item label="注册地址">
									<view class="custom-input-wrapper">
										<uni-easyinput v-model="formData.lxxxdz" />
									</view>
								</uni-forms-item>
							</uniCollapseitem>
						</uniCollapse>
					</uni-card>
				</uni-forms>
				<button class="btn" @click="dwsubmit">开具发票</button>
			</template>
		</view>
		<uni-popup ref="popup" background-color="transparent" :is-mask-click="false">
			<view class="popup-content-container">
				<view class="pay-type">
					选择需要复制的开票信息
				</view>
				<template v-if="grInfo.dwinfo.dwlb=='有房家庭'">
					<view class="content" v-if="copyKpInfo.length>0">
						<radio-group @change="radioChangeGr">
							<label class="content-label" v-for="(item, index) in copyKpInfo" :key="index">
								<view>
									<radio :value="index" />
								</view>
								<view>{{item.grqch}}</view>
							</label>
						</radio-group>
					</view>
				</template>
				<template v-else>
					<view class="content" v-if="copyKpInfo.length>0">
						<radio-group @change="radioChangeDw">
							<label class="content-label" v-for="(item, index) in copyKpInfo" :key="index">
								<view>
									<radio :value="index" />
								</view>
								<view>{{item.dwqch}}</view>
							</label>
						</radio-group>
					</view>
				</template>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	import uniCollapse from '@/uni_modules/uni-collapse/components/uni-collapse/uni-collapse.vue';
	import uniCollapseitem from '@/uni_modules/uni-collapse/components/uni-collapse-item/uni-collapse-item.vue';
	export default{
		data(){
			return{
				items: ['单位发票', '个人发票'],
				activeColor: '#4baffe',
				styleType: 'button',
				current: 0,
				grInfo:null,
				baseFormData:{
					ttlx:'个人',
					grqch:'',
					yddhhm:'',
					yx:''
				},
				formData:{
					ttlx: "单位",
					dwqch: "",
					zjhm: "",
					lxxxdz: "",
					gddhhm: "",
					khyh: "",
					yhzh: "",
					yddhhm: "",
					yx: ""
				},
				ywbh:'',
				zgxh:'',
				pageSize: 10,
				pageNum: 1,
				copyKpInfo:[],
				coltitle:'更多选填项'
			}
		},
		components: {
			uniCollapse,
			uniCollapseitem
		},
		onReady() {
			this.$refs.form.setRules({
				grqch: this.$util.rules({
					label: '姓名',
					rules: ['required', 'minLength:2']
				}),
				dwqch: this.$util.rules({
					label: '单位全称',
					rules: ['required']
				}),
				zjhm: this.$util.rules({
					label: '纳税人识别号',
					rules: ['required']
				}),
				lxxxdz: this.$util.rules({
					label: '单位注册地址',
					rules: ['required']
				}),
				yx: this.$util.rules({
					label: '邮箱',
					rules: ['emailRules']
				}),

				yddhhm: this.$util.rules({
					label: '联系电话',
					rules: ['required', 'length:11', 'phoneRules']
				}),
			});
		},
		onLoad(option) {
			this.ywbh=option.ywbh
		},
		async onShow() {
			this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			if (this.grInfo.grqch != this.grInfo.zjhm) {
					this.baseFormData.grqch = this.grInfo.grqch
					this.baseFormData.yddhhm = this.grInfo.yddhhm
					this.formData.dwqch = this.grInfo.dwinfo.dwqch
					this.formData.zjhm = this.grInfo.dwinfo.zjhm
					this.formData.yddhhm = this.grInfo.dwinfo.yddhhm
					this.formData.lxxxdz = this.grInfo.dwinfo.lxxxdz
					this.formData.zjhm = this.grInfo.dwinfo.zjhm
					this.formData.khyh = this.grInfo.dwinfo.khyh
					this.formData.yhzh = this.grInfo.dwinfo.yhzh
			}
			console.log(8445,this.grInfo)
		},
		methods:{
			openColFn(e){
				console.log(e)
				if(e=='0'){
					this.coltitle='点击收起'
				}else{
					this.coltitle='更多选填项'
				}
			},
			onClickItem(e) {
				if (this.current !== e.currentIndex) {
					this.current = e.currentIndex
				}
			},
			radioChangeGr(e){
				let index=Number(e.detail.value)
				this.baseFormData.grqch=this.copyKpInfo[index].grqch?this.copyKpInfo[index].grqch:''
				this.baseFormData.yddhhm=this.copyKpInfo[index].yddhhm?this.copyKpInfo[index].yddhhm:''
				this.baseFormData.yx=this.copyKpInfo[index].yx?this.copyKpInfo[index].yx:''
				this.zgxh=this.copyKpInfo[index].zgxh
				this.$refs.popup.close()
			},
			radioChangeDw(e){
				let index=Number(e.detail.value)
				this.formData.dwqch=this.copyKpInfo[index].dwqch
				this.formData.zjhm=this.copyKpInfo[index].zjhm
				this.formData.lxxxdz=this.copyKpInfo[index].lxxxdz?this.copyKpInfo[index].lxxxdz:''
				this.formData.khyh=this.copyKpInfo[index].khyh?this.copyKpInfo[index].khyh:''
				this.formData.yhzh=this.copyKpInfo[index].yhzh?this.copyKpInfo[index].yhzh:''
				this.formData.yddhhm=this.copyKpInfo[index].yddhhm
				this.formData.yx=this.copyKpInfo[index].yx
				this.zgxh=this.copyKpInfo[index].zgxh
				this.$refs.popup.close()
			},
			async submit(){
				await this.$http.post('/invoice/save/taxpayerInfo',this.baseFormData).then(async res=>{
					this.zgxh=res.zgxh
					await this.$http.post('/invoice/apply',{
						ssywbh:this.ywbh,
						zgxh:this.zgxh
					}).then(async res1=>{
						await uni.showModal({
							title:'温馨提示',
							content:'正在开具发票中,请稍后在我的订单中查看发票开具进度',
							showCancel:false,
							success: (res2) => {
								if(res2.confirm){
									uni.navigateBack()
								}
							}
						})
					})
				})
			},
			async dwsubmit(){
				await this.$http.post('/invoice/save/taxpayerInfo',this.formData).then(async res=>{
					this.zgxh=res.zgxh
					await this.$http.post('/invoice/apply',{
						ssywbh:this.ywbh,
						zgxh:this.zgxh
					}).then(async res1=>{
						await uni.showModal({
							title:'温馨提示',
							content:'正在开具发票中,请稍后在我的订单中查看发票开具进度',
							showCancel:false,
							success: (res2) => {
								if(res2.confirm){
									uni.navigateBack()
								}
							}
						})
					})
				})
			},
			async copyInfo(){
				await this.$http.post('/invoice/query/taxpayerInfo',{
					pageNum: this.pageNum,
					pageSize: this.pageSize,
				}).then(res=>{
					if(res && JSON.stringify(res) != "{}"){
						if(this.current==1){
							if(res.gr&&res.gr.length>0){
								this.copyKpInfo=res.gr
								this.$refs.popup.open('center')
							}else{
								uni.showModal({
									title:'温馨提示',
									content:'未查询到个人发票,历史开票信息,请新增!',
									showCancel:false
								})
							}
						}else{
							if(res.dw&&res.dw.length>0){
								this.copyKpInfo=res.dw
								this.$refs.popup.open('center')
							}else{
								uni.showModal({
									title:'温馨提示',
									content:'未查询到单位发票,历史开票信息,请新增!',
									showCancel:false
								})
							}
						}
					}else{
						uni.showModal({
							title:'温馨提示',
							content:'未查询到历史开票信息,请新增',
							showCancel:false
						})
					}
				})
			}
		}
	}
</script>
<style>
	page {
		background-color: #ffffff;
	}
</style>
<style lang="scss" scoped>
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
	.btn{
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
	.copy-btn{
		width: 60px;
		height: 60px;
		background-color: #4baffe;
		border-radius: 30px;
		position: fixed;
		top: 80px;
		right: 40px;
		z-index: 99;
		.copy-text{
			display: flex;
			flex-direction: column;
			width: 100%;
			height:100%;
			flex-wrap: wrap;
			justify-content: center;
			align-items: center;
		}
	}
	.popup-content-container {
			width: 92vw;
			height: auto;
			min-width: 300px;
			max-width: 600px;
			margin-top: -3vh;
			overflow: hidden;
			box-sizing: border-box;
			background-color: #f3f3f3;
			border-radius: 4px;
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: flex-start;
			.pay-type{
				width: 100%;
				height: 44px;
				line-height: 44px;
				text-align: center;
				font-size: 14px;
			}
			.content{
				width: 100%;
				display: flex;
				flex-direction: column;
				margin-top: 16px;
				margin-bottom: 16px;
				justify-content: center;
				align-items: center;
				.content-label{
					display: flex;
					justify-content: center;
					align-items: center;
					margin-bottom: 6px;
				}
			}
		}
</style>