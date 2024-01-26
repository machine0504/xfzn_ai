<template>
	<view class="content">
		<uni-section title="请审核单位注册信息" type="line">
			<uni-card title="单位基本信息">
				<view class="item" v-if="dw_info.dwInfo.ywbh">
					<fww-input label="业务编号:" v-model="dw_info.dwInfo.ywbh" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.dwInfo.dwqch">
					<fww-input label="单位全称:" v-model="dw_info.dwInfo.dwqch" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.dwInfo.zjhm">
					<fww-input label="证件号码:" v-model="dw_info.dwInfo.zjhm" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.dwInfo.zjlb">
					<fww-input label="证件类别:" v-model="dw_info.dwInfo.zjlb" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.dwInfo.dwlb">
					<fww-input label="单位类别:" v-model="dw_info.dwInfo.dwlb" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.dwInfo.sshy">
					<fww-input label="所属行业:" v-model="dw_info.dwInfo.sshy" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.dwInfo.lxdh">
					<fww-input label="单位电话:" v-model="dw_info.dwInfo.lxdh" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.dwInfo.xzqhxh">
					<fww-input label="行政区划序号:" v-model="dw_info.dwInfo.xzqhxh" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.dwInfo.yyzz">
					<fww-input label="营业执照:" v-model="dw_info.dwInfo.yyzz" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.dwInfo.zzjgdm">
					<fww-input label="组织机构代码:" v-model="dw_info.dwInfo.zzjgdm" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.dwInfo.zzzjhm">
					<fww-input label="资质证书号:" v-model="dw_info.dwInfo.zzzjhm" disabled autoHeight type="textarea"></fww-input>
				</view>
			</uni-card>
			<uni-card title="法定代表人信息">
				<view class="item" v-if="dw_info.fddbrInfo.grlb">
					<fww-input label="个人类别:" v-model="dw_info.fddbrInfo.grlb" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.fddbrInfo.grqch">
					<fww-input label="姓名:" v-model="dw_info.fddbrInfo.grqch" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.fddbrInfo.zjhm">
					<fww-input label="证件号码:" v-model="dw_info.fddbrInfo.zjhm" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.fddbrInfo.zjlb">
					<fww-input label="证件类别:" v-model="dw_info.fddbrInfo.zjlb" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.fddbrInfo.lxdh">
					<fww-input label="联系电话:" v-model="dw_info.fddbrInfo.lxdh" disabled autoHeight type="textarea"></fww-input>
				</view>
			</uni-card>
			<uni-card title="单位负责人信息" v-if="dw_info.fzrInfo.grqch">
				<view class="item" v-if="dw_info.fzrInfo.grlb">
					<fww-input label="个人类别:" v-model="dw_info.fzrInfo.grlb" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.fzrInfo.grqch">
					<fww-input label="姓名:" v-model="dw_info.fzrInfo.grqch" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.fzrInfo.zjhm">
					<fww-input label="证件号码:" v-model="dw_info.fzrInfo.zjhm" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.fzrInfo.zjlb">
					<fww-input label="证件类别:" v-model="dw_info.fzrInfo.zjlb" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.fzrInfo.lxdh">
					<fww-input label="联系电话:" v-model="dw_info.fzrInfo.lxdh" disabled autoHeight type="textarea"></fww-input>
				</view>
			</uni-card>
			<uni-card title="单位管理员信息">
				<view class="item" v-if="dw_info.glyInfo.grlb">
					<fww-input label="个人类别:" v-model="dw_info.glyInfo.grlb" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.glyInfo.grqch">
					<fww-input label="姓名:" v-model="dw_info.glyInfo.grqch" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.glyInfo.zjhm">
					<fww-input label="证件号码:" v-model="dw_info.glyInfo.zjhm" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.glyInfo.zjlb">
					<fww-input label="证件类别:" v-model="dw_info.glyInfo.zjlb" disabled autoHeight type="textarea"></fww-input>
				</view>
				<view class="item" v-if="dw_info.glyInfo.lxdh">
					<fww-input label="联系电话:" v-model="dw_info.glyInfo.lxdh" disabled autoHeight type="textarea"></fww-input>
				</view>
			</uni-card>
		</uni-section>
		<view class="btn">
			<button style="background-color: #4baffe;color: #fff;" @click="submit">审核</button>
		</view>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				ywbh:'',
				ywmcxh:'',
				dw_info:{}
			}
		},
		onLoad(option) {
			if(option.ywbh){
				this.ywbh=option.ywbh
			}
			if(option.ywmcxh){
				this.ywmcxh=option.ywmcxh
			}
		},
		async onShow() {
			await this.$com.showLoading();
			this.$http.get(`/ywbh?ywbh=${this.ywbh}`).then(async res=>{
				await this.$com.hideLoading();
				console.log(res)
				this.dw_info=res.dw_info
			}).catch(async err=>{
				await this.$com.hideLoading();
				await this.$com.showModal(`${err}`);
			})
		},
		methods:{
			async submit(){
				await this.$com.showLoading();
				await this.$http.post('/submit',{
					ywbh:this.ywbh,
					xh:this.ywmcxh
				}).then(async res=>{
					await this.$com.hideLoading();
					await this.$com.showModal('审核成功').then(async ()=>{
						uni.navigateBack()
					})
				}).catch(async err=>{
					await this.$com.hideLoading();
					await this.$com.showModal(`${err}`);
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.content{
		.item{
			display: flex;
			flex-direction: row;
			flex-wrap: nowrap;
			justify-content: space-around;
			align-items: center;
			.title{
				width: 20%;
				text-align: center;
			}
			.input{
				width: 80%;
			}
		}
		.btn{
			padding: 16px;
		}
	}
</style>