<template>
	<view class="main" style="padding: 0 12px;">
		<button open-type="contact" bindcontact="handleContact" session-from="sessionFrom" class="share-btn">发起聊天</button>
	</view>
</template>

<script>
	export default{
		data(){
			return{
			}
		},
		methods:{
			handleContact(){
				
			}
		}
	}
</script>

<style lang="scss" scoped>
		.share-btn{
			// display: flex;
			// justify-content: center;
			// align-items: center;
			width: 200px;
			height: 40px;
			background-color: #4baffe;
			border-radius: 10px;
			color: white;
			font-size: 16px;
			text-align: center;
			line-height: 40px;
			position: fixed;
			bottom: 30px;
			left: calc(50vw - 100px);

		}
</style>