<template>
	<view>
		<button type="primary" open-type="share">分享</button>
		获取到的参数:{{JSON.stringify(this.getObj)}}
	</view>
</template>

<script>
export default {
	data() {
		return {
			url: '',
			token: '',
			invitationCode:'',
			getObj:{}
		};
	},
	onShareAppMessage() {
		console.log(1)
		return {
			title: "邀请您加入幸福认知智能",
			path: `pages/ucenter/invite/invite?invitationCode=${this.invitationCode}`,
			imageUrl:'https://vkceyugu.cdn.bspapp.com/VKCEYUGU-dc-site/b6304f00-5168-11eb-bd01-97bc1429a9ff.png'
		}
	},
	async onLoad(opt) {
		console.log(2)
		console.log("获取到的参数:",opt)
		this.getObj = opt
		if(!this.invitationCode){
			await this.http.get('/chat/get/InvitationCode').then(res=>{
				this.invitationCode = res
			})
		}
	},
	methods: {
		async cs1() {
			///chat/get/InvitationCode
			console.log(123)
			
		},
	}
};
</script>

<style lang="scss" scoped></style>
