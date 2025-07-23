<template>
	<view>
		
	</view>
</template>

<script>
	export default{
		data(){
			return{
				
			}
		},
		onShow() {
			this.$http.post('/zykj/tyzy/getZyList',{}).then(res=>{
				console.log(res)
			})
		}
	}
</script>

<style>
</style>