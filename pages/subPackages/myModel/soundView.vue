<template>
	<view v-if='show'>
		<template >
			<web-view ref="webViews" :src="httpurl" @message="handleMessage" allow="camera *;" append="no"></web-view>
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
				type:'',
				tourl:null,
				hasFile:false,
				httpurl:'https://www.fangwinwin.com.cn/rzzn.html?ismultiple=show',
				show:false,
			}
		},
		onLoad(option) {
			this.$com.hideLoading()
			if(option.type&&option.type!=null){
				console.log( option.type)
				this.type = option.type
				if(this.type == 'index'||this.type == 'upload'||this.type == 'file'){
					this.ywbh= option.ywbh
					this.zgxh=option.zgxh
					this.zgmc=option.zgmc
					this.ywxlxh = option.ywxlxh
				}
				if(this.type == 'sound'){
					this.httpurl = 'https://www.fangwinwin.com.cn/rzzn.html?ismultiple=no'
				}
				this.show = true
				
			}
			// if(option.tourl &&option.tourl!=null){
			// 	this.tourl = JSON.parse(option.tourl)
			// }
		},
		destroyed() {
			if(!this.hasFile){
				uni.$emit('soundData',null)
			}
		},
		methods: {
			async handleMessage(e){
				let Base64List = []
				let files = []
				e.detail.data.forEach(item=>{
					if(typeof item === 'object'&& item !== null){
						let arr = JSON.parse(item)
						files = [...files,...arr] 
					}
				})
				if(files.length<1){
					let messageData = JSON.parse(e.detail.data)
					if(typeof messageData === 'object'){
						files = messageData
					}
				}
				
				files.forEach(file=>{
					let extensionMatch = file.name.match(/(\.[^.]+)$/);
					Base64List.push({
						filecontent:  file.file.split(',')[1],
						filetype: extensionMatch ? extensionMatch[0].slice(1) : '',
						wjbm:this.$util.uuid()
					})
				})
			    if(this.type == 'index'||this.type == 'upload'||this.type == 'file'){
					this.uploadtype(Base64List)
				}
				if(this.type =='sound'){
					this.hasFile = true;
					this.uploadTest(Base64List)
				}
				
				
			},
			removeBase64Prefix(str) {
			    return str.replace(/^data:[a-z]+\/[a-z]+;base64,/, '');
			},
			uploadtype(BASELIST){
				this.$com.showLoading()
		
				this.$api.uploadFile4ModelList({classification:this.zgxh+'', ywbh:this.ywbh,files:BASELIST},{noLoad:false}).then(res=>{
					if(this.type == 'index'){
						 uni.redirectTo({
						   url: `/pages/subPackages/myModel/modelIndex?ywxlxh=${this.ywxlxh}&ywbh=${this.ywbh}&zgmc=${this.zgmc}`,
						 })
						 this.$com.hideLoading()
					}
					if(this.type == 'upload'){
						uni.redirectTo({
						  url: `/pages/subPackages/myModel/createModel?ywbh=${this.ywbh}&ywxlxh=${this.ywxlxh}`,
						})
						this.$com.hideLoading()
					}
					if(this.type == 'file'){
						 uni.redirectTo({
						   url: `/pages/subPackages/myModel/modelFileUpload?zgxh=${this.zgxh}&ywbh=${this.ywbh}&zgmc=${this.zgmc}&ywxlxh=${this.ywxlxh}`,
						 })
						 this.$com.hideLoading()
					}
					 
				})
			},
			uploadTest(BASELIST){
				//this.$store.commit('moduleWebCam/setDataList',BASELIST)
				// let tourlstr = this.tourl.url + '?'
				// for(let i in this.tourl){
				// 	if(i!='url'){
				// 		if(tourlstr!=(this.tourl.url + '?')){
				// 			tourlstr = tourlstr+ `&${i}=${this.tourl[i]}`
				// 		}else{
				// 			tourlstr = tourlstr + `${i}=${this.tourl[i]}`
				// 		}
				// 	}
				// }
				// uni.redirectTo({
				//   url:tourlstr ,
				// })
				this.$com.showLoading()
				uni.$emit('soundData',BASELIST)
				this.hasFile = false;
			},
		}
	}
</script>

<style>

</style>
