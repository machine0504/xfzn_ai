
<template>
    <view>
        <d-search-log 
        :color_border="color_border"
        :color_text="color_border"
        :search_list_hot="search_list_hot"
        :store_key="store_key"
        @onClickDelAllApi="onClickDelAll"
        @onSearchNameApi="onSearchName"
        ></d-search-log>
    </view>
</template>

<script>
    import dSearchLog from '../components/d-search-log/d-search-log.vue'

    export default {
        components: {
            "dSearchLog": dSearchLog
        },
        computed:{

        },

        data() {
            return {
                color_border:"#4baffe",
                search_list_hot:[],
                store_key:'search_list',
            }
        },
        onLoad() {

            this.search_list_hot = [
                'AI','声音','视频','图片','文本'
            ]
        },
        methods: {
            onClickDelAll() {
                console.log('[父级接收事件]：删除全部搜索记录')
            },
            onSearchName(e) {
				if(e){
					// this.$http.post('/model/application/queryPublishedAppResult',{
					// 	zgmc:e,
					// 	pageSize:this.pageSize,
					// 	pageNum:this.pageNum
					// }).then(res=>{
					// 	console.log(res)
					// })
					uni.navigateTo({
						url:`/pages/subPackages/search/searchlist?zgmc=${e}`
					})
				}else{
					uni.showModal({
						title:'提示',
						content:'搜索内容不能为空',
						showCancel:false,
						success() {
							
						}
					})
				}
            }
        }
    }
</script>

<style>
    .my-theme-bg {
        background: linear-gradient(117deg,#60DF9D,#31CB7B);
        color:#fff;
        /* background: linear-gradient(117deg,#23C0F7,#ff661e); */
        /* background: linear-gradient(90deg, #FFAA57, #23C0F7); */
        /* background: linear-gradient(90deg, #F37749, #FFAA57); */
        /* #FFAA57 */
        /* background-image: linear-gradient(45deg, #39b54a, #8dc63f); */
        /* color: #ffffff; */
        /* background-color: #f37b1d; */
        /* color: #ffffff; */
        /* background-color: #ffffff; */
        /* color: #666666; */
        /* linear-gradient(-27deg, #33CB80, #28D0AF) */
        /* background-image: line=ar-gradient(-27deg,#33CB80,#28D0AF); */
        /* color: #ffffff; */
        /* background-image: line=ar-gradient(-27deg,#fff,#fff); */
        /* background-image: line=ar-gradient(-27deg,#23C0F7,#23C0F7); */
        /* color: #000; */
    }
</style>