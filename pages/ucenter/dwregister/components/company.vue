<template>
	<view class="">
		<uni-easyinput errorMessage v-model="formData.dwqch" placeholder="单位全称"></uni-easyinput>
		<uni-easyinput errorMessage v-model="formData.zjhm" placeholder="统一社会信用代码"></uni-easyinput>
		<uni-easyinput errorMessage v-model="formData.sshy" placeholder="所属行业"></uni-easyinput>
		<uni-easyinput errorMessage v-model="formData.txdz" placeholder="通讯地址"></uni-easyinput>
		<uni-easyinput errorMessage v-model="formData.qyzzzsh" placeholder="企业资质证书号"></uni-easyinput>
		<uni-easyinput errorMessage v-model="formData.fddbrqc" placeholder="法定代表人全称"></uni-easyinput>
		<uni-easyinput errorMessage v-model="formData.fddbrzjhm" placeholder="法定代表人证件号码"></uni-easyinput>
		<uni-easyinput errorMessage v-model="formData.fzrqch" placeholder="企业管理员管理员全称"></uni-easyinput>
		<uni-easyinput errorMessage v-model="formData.fzrlxdh" placeholder="企业管理员联系电话"></uni-easyinput>
		<uni-easyinput errorMessage v-model="formData.fzrzjhm" placeholder="企业管理员证件号码"></uni-easyinput>
		<uni-easyinput errorMessage v-model="formData.dwlxdh" placeholder="单位联系电话"></uni-easyinput>
	</view>
</template>

<script>
	export default{
		data(){
			return{
				formData: {
					dwqch: '',
					zjlb: '统一社会信用代码',
					zjhm: '',
					yyzz: '',
					zzjgdm: '',
					sshy: '',
					fddbrqc: '',
					fddbrzjlb: '居民身份证',
					fddbrzjhm: '',
					txdz: '',
					qyzzzsh: '',
					fzrqch: '',
					fzrzjhm: '',
					fzrlxdh: '',
					dwlxdh: ''
				}
			}
		}
	}
</script>

<style>
</style>