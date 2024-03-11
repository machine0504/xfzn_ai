<template>
	<view>
		<view @click="cs">
			评估
		</view>
		<view>
			<input type="file"/>
		</view>
	</view>
	
</template>

<script>
export default {
	data() {
		return {
			
		};
	},
	methods:{
		cs(){
			wx.chooseMessageFile({
				type:'file',
				count: 2,
				extension:['.mp3'],
				success:res=>{
					console.log(res)
				}
			})
		}
	}
};
</script>

<style lang="scss" scoped>

</style>
