<template>
	<view>
		<template >
			<web-view ref="webViews" src="https://www.fangwinwin.com.cn/rzzn.html" @message="handleMessage" allow="camera *;" append="no"></web-view>
		</template>
	</view>
</template>

<script>
	import  newUploadList  from '../../../common/newUploadList.js';
	export default {
		data() {
			return {
				ywbh:null,
				zgxh:null,
				zgmc:null,
				ywxlxh:null,
				type:'index',
				tourl:''
			}
		},
		onLoad(option) {
			if(option.type&&option.type!=null){
				this.type = option.type
				if(this.type == 'index'||this.type == 'upload'||this.type == 'file'){
					this.ywbh= option.ywbh
					this.zgxh=option.zgxh
					this.zgmc=option.zgmc
					this.ywxlxh = option.ywxlxh
				}
				if(option.tourl &&option.tourl!=null){
					this.tourl = option.tourl
				}
				
			}
			
			
		
			
			
		},
		methods: {
			async handleMessage(e){
				let Base64List = []
				let files = []
				e.detail.data.forEach(item=>{
					let arr = JSON.parse(item)
					files = [...files,...arr] 
				})
				//files = JSON.parse(e.detail.data)
				
				files.forEach(file=>{
					let extensionMatch = file.name.match(/(\.[^.]+)$/);
					Base64List.push({
						filecontent:file.file,
						filetype: extensionMatch ? extensionMatch[0].slice(1) : ''
					})
				})
			    if(this.type == 'index'||this.type == 'upload'||this.type == 'file'){
					this.uploadtype(Base64List)
				}
				if(this.type == 'sound'){
					this.$emit('file')
				}
				
				
			},
			uploadtype(BASELIST){
				let accountInfo = uni.getAccountInfoSync();
				let url = '';
				if(accountInfo.miniProgram.envVersion=='release'){
					//小程序正式版
					url = 'https://www.fangwinwin.com.cn:30999/aii/addDataSetsV2';
				}else{
					url = 'https://www.fangwinwin.com.cn:30999/aii/addDataSetsV2';
				}
				this.$http.post(url,{classification:this.zgxh+'', ywbh:this.ywbh,files:BASELIST},{noLoad:false}).then(res=>{
					if(this.type == 'index'){
						 uni.redirectTo({
						   url: `/pages/subPackages/myModel/index?ywxlxh=${this.ywxlxh}&ywbh=${this.ywbh}&zgmc=${this.zgmc}`,
						 })
					}
					if(this.type == 'upload'){
						uni.redirectTo({
						  url: `/pages/subPackages/myModel/createModel?ywbh=${this.ywbh}&ywxlxh=${this.ywxlxh}`,
						})
					}
					if(this.type == 'file'){
						 uni.redirectTo({
						   url: `/pages/subPackages/myModel/modelFileUpload?zgxh=${this.zgxh}&ywbh=${this.ywbh}&zgmc=${this.zgmc}&ywxlxh=${this.ywxlxh}`,
						 })
					}
					 
				})
			},
			uploadTest(BASELIST){
				this.$store.commit('moduleWebCam/setDataList',BASELIST)
				uni.redirectTo({
				  url: this.tourl,
				})
			},
		}
	}
</script>

<style>

</style>
