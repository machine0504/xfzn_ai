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
			}
		},
		onLoad(option) {
			if(option.ywbh&&option.ywbh!=null){
				this.ywbh= option.ywbh
				this.zgxh=option.zgxh
				this.zgmc=option.zgmc
				this.ywxlxh = option.ywxlxh
			}
		
			
			
		},
		methods: {
			async handleMessage(e){
				let Base64List = []
				let files = JSON.parse(e.detail.data)
				files.forEach(file=>{
					let extensionMatch = file.name.match(/(\.[^.]+)$/);
					Base64List.push({
						filecontent:file.file,
						filetype: extensionMatch ? extensionMatch[0].slice(1) : ''
					})
				})
				uni.showLoading({ })
				let data = await newUploadList.httpUpFile('/addDataSetsV2',{classification:this.zgxh+'', ywbh:this.ywbh,files:Base64List})
				uni.navigateTo({
				  url: `/pages/subPackages/myModel/index?ywxlxh=${this.ywxlxh}&ywbh=${this.ywbh}&zgmc=${this.zgmc}`,
				})
			}
		}
	}
</script>

<style>

</style>
