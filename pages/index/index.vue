<template>
	<view class="content">
		<!-- search -->
		<view class="fww-search uni-px-10 sticky" :style="{'--sticky-top':'0px'}">
			<!-- <text class="city" @click="openMap" style="color: #fff;">{{ address }}<text style="font-size: 10px;">▼</text></text> -->
			<view class="view-search" @click="search">
				<uni-search-bar class="fww-search-bar" bgColor="#fff" :radius="100" readonly placeholder="请搜索感兴趣的应用"></uni-search-bar>
			</view>
			<view class="view-scan" @click="scan"><uni-icons type="scan" color="#fff" size="32"></uni-icons></view>
		</view>
			<view class="main" style="padding: 0 12px;">
				<view class="start-btn" @click="goDo">
					<view class="add-bg">
						<uni-icons type="plusempty" color="#000" size="24"></uni-icons>
					</view>
					<view class="iconfont1" style="color: #fff;font-weight: bold;font-size: 18px;margin-top: 8px;">创建AI应用</view>
					<view class="iconfont" style="color: #fff;font-weight: bold;font-size: 20px;margin-top: 8px;">
						人人都是创新者
					</view>
				</view>
				<!-- btnlist -->
<!-- 				<view class="btnlist">
					<button @click="callPhone" class="phone">
						<view class="phone-content">
							<view class="phone-wrap" style="margin-bottom: -30px;"> 
								<uni-icons type="phone-filled" size="36" color="#fff" style="display: block;margin-top: -8px;"></uni-icons>
								<view class="detail" style="margin-top: 8px;">
									<text style="color: #fff;font-size: 14px;display: block;margin-bottom: -15px;">咨询电话</text>
									<text style="color: #fff;font-size: 14px;display: block;">{{phoneNumber}}</text>
								</view>
							</view>
							<view class="title">
								工作时间:09:00-12:00 14:00-18:00
							</view>
						</view>
					</button>
					<button open-type="contact" bindcontact="handleContact" session-from="sessionFrom" class="weixin">
						<view class="phone-content">
							<view class="phone-wrap" style="margin-bottom: -30px;"> 
								<uni-icons type="weixin" size="36" color="#fff" style="display: block;margin-top: -8px;"></uni-icons>
								<view class="detail" style="margin-top: 8px;">
									<text style="color: #fff;font-size: 14px;display: block;margin-bottom: -15px;">微信客服</text>
									<text style="color: #fff;font-size: 14px;display: block;">点击跳转>></text>
								</view>
							</view>
							<view class="title">
								工作时间:09:00-12:00 14:00-18:00
							</view>
						</view>
					</button>
				</view> -->
				<view class="" :class="{ 'goods-tab-fixed': isFixedGoodsTab }">
					<uni-section title="应用市场" type="line" titleFontSize="16px"></uni-section>
					<!-- 标签 -->
					<view class="tag-conetnt">
						<view @click="selectTagFn(index,item)" class="tag-view" v-for="(item,index) in tagList" :key="index" :style="index==0?'':'margin-left: 16px;'">
							<uni-tag :circle="true" :text="item.text" :custom-style="item.select?'background-color: #1e80ff;border-color: #1e80ff; color: #fff;':'background-color: #cccccc;border-color: #cccccc; color: #fff;'" size="small" />
						</view>
					</view>
<!-- 					<view class="selectlsit">
						<view class="item" v-for="(item,index) in selectList" :key="index" @click="selectClick(item.text)">
							<view class="cont">{{item.text}}</view>
							<view :class="!popupShow?'select-single':'single'"></view>
						</view>
					</view>
					<view class="sel-content" v-if="!popupShow">
						<view class="content" v-for="(item,index) in sel_content" :key="index" :style="item.selected?'background-color: #1e80ff;color: #fff;':''" @click="sel_content_click(index,item)">
							{{item.text}}
						</view>
					</view> -->
				</view>
				<view class="ai-model" v-if="aiData.length>0">
					<view class='model-class' v-for="(item,index) in aiData" :key="index">
							<view class='model-class-item'>
								<view class="" style="display: flex;flex-direction: column;justify-content: center;align-items: center;">
									<image src="../../static/first-num.svg" style="width: 24px;height: 24px;margin-bottom: 4px;" v-if="index==0"></image>
									<image src="../../static/second-num.svg" style="width: 24px;height: 24px;margin-bottom: 4px;" v-if="index==1"></image>
									<image src="../../static/third-num.svg" style="width: 24px;height: 24px;margin-bottom: 4px;" v-if="index==2"></image>
									<view class='model-class-item-icon'>
										<image src="../../static/text.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.ywxlxh=='30010120'">
										</image>
										<image src="../../static/img.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.ywxlxh=='30010121'">
										</image>
										<image src="../../static/sound.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.ywxlxh=='30010122'">
										</image>
										<image src="../../static/video.svg" mode="scaleToFill" style="width: 40rpx;height: 40rpx;" v-if="item.ywxlxh=='30010123'">
										</image>
									</view>
								</view>
								<view class='model-class-item-text'>
									<view class='text-title'>{{item.zgmc}}
										<image @click="showinfo(item.zgnr)" src="../../static/wenhao.svg" mode="scaleToFill"
											style="width: 32rpx;height: 32rpx;"></image>
									</view>
									<view class='text-describe'>应用描述:{{item.zgnr}}</view>
									<view class='text-xlnum'>全国销量:<text>{{item.buynum}}</text></view>
								</view>
								<view class='model-class-item-button'>
									<view class='isbuy' v-if="item.isbuy==1">已购买</view>
									<view class='nobuy' v-else-if="item.isbuy==0"></view>
									<view class='my' v-else-if="item.isbuy==2">我的应用</view>
									<view class='create-button' @click="goDetail(item)">查看详情</view>
								</view>
							</view>
							<view class='model-class-border1'></view>
							<view class='model-class-border2'></view>
					</view>
				</view>
				<view class="loadmore" v-if="aiData.length<1">
					<uni-load-more iconType="auto" status="noMore" />
				</view>
				<view class="loadmore" v-if="aiData.length>4">
					<uni-load-more iconType="auto" :status="status" />
				</view>
<!-- 				<view class="zn-house">
					贺卡制作
				</view> -->
<!-- 				<view class="menu-views">
					<view class="zn-img" @click="makeCard">
						<image src="https://www.fangwinwin.com.cn/files/test/2024/01/29/2024012900043/1706511108818964.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即制作 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							贺卡生图(缪代旭)
						</view>
					</view>
					<view class="zn-img" @click="makeVideo">
						<image src="https://www.fangwinwin.com.cn/files/test/2024/02/02/2024020200038/1706859197737820.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即成片 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							贺卡成片(李成洪)
						</view>
					</view>
					<view class="zn-img" @click="goDishIdentification">
						<image src="https://www.fangwinwin.com.cn/files/test/2024/01/31/2024013100073/1706686748061886.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即识别 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							菜品营养(王小天)
						</view>
					</view>
					<view class="zn-img" @click="goCoverQuilt">
						<image src="https://www.fangwinwin.com.cn/files/test/2024/01/31/2024013100096/1706690569402262.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即体验 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							盖被子(王小天)
						</view>
					</view>
					<view class="zn-img" @click="goWebCam">
						<image src="https://www.fangwinwin.com.cn/files/prod/2024/02/06/2024020600002/1707185564190980.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即体验 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							摄像头(盖被子)
						</view>
					</view>
					<view class="zn-img" @click="goMyModel">
						<image src="https://www.fangwinwin.com.cn/files/prod/2024/03/01/2024030100008/1709261992565442.png" mode="scaleToFill" style="width:100%;height:200px;border-radius: 8px;"></image>
						<view class="" style="z-index: 1;bottom: 48px;position: absolute;right: 8px;color: #fff;font-size: 14px;font-weight: 400;">
							立即体验 >
						</view>
						<view class="center" style="font-weight: 400;text-align: center;">
							模型训练
						</view>
					</view>
				</view> -->
		</view>
		<uni-popup ref="popup" background-color="transparent" :is-mask-click="false">
			<view class="popup-content-container">
				<view class="pay-type">
					选择角色
				</view>
				<view class="content">
					<view class="type" @click="jsFn('0')">
						<view class="image">
							<image src="../../static/index/yk.png" mode=""></image>
						</view>
						<view class="name">
							我想逛逛
						</view>
					</view>
					<view class="type" @click="jsFn('1')">
						<view class="image">
							<image src="../../static/index/cx.png" mode=""></image>
						</view>
						<view class="name">
							创新者
						</view>
					</view>
					<view class="type" @click="jsFn('2')">
						<view class="image">
							<image src="../../static/index/support.png" mode=""></image>
						</view>
						<view class="name">
							销售代理
						</view>
					</view>
					<view class="type" @click="jsFn('0')">
						<view class="image">
							<image src="../../static/index/user.png" mode=""></image>
						</view>
						<view class="name">
							使用者
						</view>
					</view>
				</view>
			</view>
		</uni-popup>
		<u-returnTop ref="returnTop" :scrollTop="return_top" class="return-top"></u-returnTop>
	</view>
</template>
<script>
// import { address } from '../../common/getlocation.js';
// const citySelector = requirePlugin('citySelector');
export default {
	data() {
		return {
			grInfo:null,
			phoneNumber:'15209343404',
			address: '北京',
			from:null,
			scrollTop: 0,
			// 是否开启固定
			isFixedGoodsTab: false,
			//是否打开了popup界面
			popupShow:true,
			// 刚进入页面tab与顶部的距离
			goodsTabOffSetTop: 0,
			buyList:[{text:'全部',select:true,type:'1'},{text:'已购买',select:true,type:'2'},{text:'未购买',select:true,type:'3'}],
			tagList:[{text:'全部',select:true,ywxlxh:''},{text:'文本',select:false,ywxlxh:'30010120'},{text:'图片',select:false,ywxlxh:'30010121'},{text:'声音',select:false,ywxlxh:'30010122'},{text:'视频',select:false,ywxlxh:'30010123'}],
			aiData:[],
			pageSize:5,
			pageNum:1,
			ywxlxh:'',
			status:'more',
			selectList:[
				{
					text:'购买状态',
					slected:true
				}
			],
			sel_content:[
				{text:'全部',type:1,selected:true},{text:'已购',type:2,selected:false},{text:'未购',type:3,selected:false},
			]
		};
	},
	async onLoad(opt) {
		console.log('首页：',opt)
	},
	onReady() {
		this.$refs.popup.open('center')
	},
	onReachBottom() {
		if(this.aiData.length>4){
			this.status='loading'
			this.pageNum++
			this.$http.post('/model/application/queryPublishedAppResult',{
				pageSize:this.pageSize,
				pageNum:this.pageNum,
				ywxlxh:this.ywxlxh
			}).then(res=>{
				if(res.length>0){
					this.status='more'
					this.aiData=this.aiData.concat(res)
					this.$forceUpdate();
				}else{
					this.status='noMore'
				}
			})
		}
	},
	async onShow() {
		await this.$onLaunched
		this.pageNum=1
		this.pageSize=5
		this.ywxlxh=''
		if(this.$store.getters['moduleLogin/getToken']){
			await this.$http.post('/model/application/queryPublishedAppResult',{
				pageNum:this.pageNum,
				pageSize:this.pageSize,
				ywxlxh:this.ywxlxh
			}).then(res=>{
				console.log(res)
				this.aiData=res
			})
		}
		// #ifdef MP-WEIXIN
			// const selectedCity = citySelector.getCity(); // 选择城市后返回城市信息对象，若未选择返回null
			// if(selectedCity){
			// 	this.address=selectedCity.name
			// }
			//登录
			//微信小程序 自动登录
			// await uni.login({
			//   onlyAuthorize:true,
			//   provider: 'weixin', //使用微信登录
			//   success: async(loginRes)=>{
			// 		if(loginRes.errMsg==='login:ok'&&loginRes.code){
			// 			//openid存在则不调用接口
			// 			if(!this.$store.getters['moduleLogin/getOpenid']){
			// 				//根据code获取openid 
			// 				await this.$http.post('/zt/gr/getOpenidByJscode',{code:loginRes.code}).then(async res=>{
			// 					this.$store.commit('moduleLogin/setOpenid',res.openid);
			// 					await this.$com.wxLogin();
			// 					if(this.$store.getters['moduleGrInfo/getGrInfo']){
			// 						this.grInfo = this.$store.getters['moduleGrInfo/getGrInfo'];
			// 						// const url = encodeURIComponent(`https://www.fangwinwin.com.cn/ii/#/third-login-wx-xcx?openid=${this.$store.getters['moduleLogin/getOpenid']}`);
			// 						// uni.navigateTo({
			// 						// 	url:`/pages/subPackages/webview-page/webview-page?url=${url}`
			// 						// })
			// 					}
			// 				})
			// 			}
			// 			// else{
			// 			// 	const url = encodeURIComponent(`https://www.fangwinwin.com.cn/ii/#/third-login-wx-xcx?openid=${this.$store.getters['moduleLogin/getOpenid']}`);
			// 			// 	uni.navigateTo({
			// 			// 		url:`/pages/subPackages/webview-page/webview-page?url=${url}`
			// 			// 	})
			// 			// }
			// 		}
			//   },
			// 	fail:async()=>{
			// 		await this.$com.hideLoading();
			// 	}
			// });
			// if(this.$store.getters['moduleLogin/getAutoLogin']){
			// 	this.$store.commit('moduleLogin/setAutoLogin',false);
			// 	await this.$com.wxLogin();
			// }
		// #endif
		
	},
	onUnload() {
		// // #ifdef MP-WEIXIN
		// 	// 页面卸载时清空插件数据，防止再次进入页面，getCity返回的是上次的结果
		// 	citySelector.clearCity();
		// // #endif
	},
	async created() {
		// // #ifdef MP-WEIXIN
		// 	await this.getAddress();
		// // #endif
	},
	async mounted() {
		//获取目标元素距离顶部的距离
		const query = uni.createSelectorQuery().in(this);
		query.select('.selectlsit').boundingClientRect(data=>{
			  this.goodsTabOffSetTop = data.top;
		}).exec()
	},
	//监听页面滚动
	onPageScroll(e){
		if (parseInt(e.scrollTop) > this.goodsTabOffSetTop) {
			this.isFixedGoodsTab = true;
		} else {
			this.isFixedGoodsTab = false;
		}
		this.$refs.returnTop.topData(e.scrollTop);
	},
	methods: {
		jsFn(type){
			if(type=='1'){
				this.$refs.popup.close()
				this.goDo()
			}else if(type=='2'){
				this.$refs.popup.close()
				uni.navigateTo({
					url:'/pages/subPackages/xsdl/xsdl'
				})
			}
			else{
				this.$refs.popup.close()
			}
		},
		selectClick(text){
			this.popupShow=!this.popupShow
			this.selectList.forEach(v=>{
				if(v.text==text){
					v.selected=true
				}else{
					v.selected=false
				}
			})
			this.$forceUpdate()
		},
		async sel_content_click(index,item){
			this.pageNum=1
			await this.$http.post('/model/application/queryPublishedAppResult',{
				pageNum:this.pageNum,
				pageSize:this.pageSize,
				ywxlxh:this.ywxlxh,
				type:item.type
			}).then(res=>{
				this.aiData=res
				this.sel_content.forEach((v,m)=>{
					if(m==index){
						v.selected=true
					}else{
						v.selected=false
					}
				})
				this.$forceUpdate()
			})
		},
		goDo(){
			uni.navigateTo({ url: `/pages/subPackages/myModel/model`})
		},
		showinfo(type) {
			uni.showModal({
				title: '应用描述',
				content: `${type}`,
				showCancel: false,
				confirmText: '我知道啦',
				success: () => {}
			});
		},
		async goDetail(item){
			uni.navigateTo({
				url:`/pages/subPackages/myModel/model-detail?ywbh=${item.ywbh}&modelid=${item.modelid}`
			})		
			// let orderObj={}
			// orderObj={
			// 	vipLevel: {yj: 99, qx: "1年", id: "1", je: 0.01},
			// 	openid:this.$store.getters['moduleLogin/getOpenid'],
			// 	paytype:'wxpay',
			// 	ywbh:item.ywbh
			// }
			// await this.$api.createVipOrder(orderObj,{method:'POST'}).then(async order=>{
			// 	await this.$util.pay(order).then(async res=>{
			// 		await uni.showModal({
			// 			title:'提示',
			// 			content:res,
			// 			showCancel:false,
			// 			success: (res) => {
			// 				// if(res.confirm){
			// 				// 	uni.switchTab({
			// 				// 		url:'/pages/mine/mine'
			// 				// 	})
			// 				// }
			// 			}
			// 		})
			// 	}).catch(err=>{
			// 		uni.showToast({
			// 			title:err,
			// 			icon:'error',
			// 		})
			// 	})
			// })
		},
		async selectTagFn(index,item){
			this.ywxlxh=item.ywxlxh
			this.pageNum=1
			await this.$http.post('/model/application/queryPublishedAppResult',{
				pageNum:this.pageNum,
				pageSize:this.pageSize,
				ywxlxh:this.ywxlxh
			}).then(res=>{
				this.aiData=res
				this.tagList.forEach((v,m)=>{
					if(m==index){
						v.select=true
					}else{
						v.select=false
					}
				})
				this.$forceUpdate()
			})
		},
		makeCard(){
			uni.navigateTo({
			  url: `/pages/subPackages/luckycard/luckycard?ywdyxh=30010280&ywxlxh=30010110`,
			});
		},
		makeVideo(){
			uni.navigateTo({
			  url: `/pages/subPackages/video/video`,
			});
		},
		makeImg(){
			uni.navigateTo({
			  url: "/pages/subPackages/imgupload/imgupload",
			});
		},
		callPhone(){
			uni.makePhoneCall({
				phoneNumber:this.phoneNumber,
				success: () => {
					
				}
			})
		},
		handleContact(e){
			console.log(e.detail.path)
			console.log(e.detail.query)
		},
		imgClick(text){
			console.log(456,this.grInfo)
			if(text=='一体化'){
				//第一步给出提示 选择对应城市 以便进行单点登录
				//第二步 获取用户当前信息
				// let grqch=this.grInfo.grqch
				// let zjhm=this.grInfo.zjhm
				// let zjlb=this.grInfo.zjlb
				// let yddhhm=this.grInfo.yddhhm
				// // let DLSHI=this.address
				// console.log(grqch,zjhm,yddhhm,zjlb)
				// uni.showModal({
				// 	title:'提示',
				// 	content:'即将跳转一体化界面,请注意左上角定位城市是否与您想登录的一体化地址相同,如若不同,请选择对应城市在登录!',
				// 	success: (res) => {
				// 		if(res.confirm){
				const url = encodeURIComponent(`https://www.fangwinwin.com.cn/ii/#/third-login-wx-xcx?openid=${this.$store.getters['moduleLogin/getOpenid']}`);
				//const url = encodeURIComponent(`https://www.fangwinwin.com.cn/ii/#/`);
				console.log(url)
				uni.navigateTo({
					url:`/pages/subPackages/webview-page/webview-page?url=${url}`
				})
				// 		}
				// 	}
				// })
			}else if(text=='房源录入'){
				uni.navigateTo({
					url:'/uni_modules/uni-datetime-picker/pages/releaseHouse/releaseHouse'
				})
			}else if(text=='在售房源'){
				uni.navigateTo({
					url:'/pages/subPackages/searchHouse/searchHouse'
				})
			}
		},
		search() {
			uni.navigateTo({
				url:'/pages/subPackages/search/search'
			})
		},
		scan() {
			// this.$util.scan().then(res => {
			// 	this.$com.showModal(JSON.stringify(res))
			// }).catch(err => {
			// 	this.$com.showModal(JSON.stringify(err))
			// });
			// 允许从相机和相册扫码
			uni.scanCode({
				success:  (res)=> {
					this.$com.showModal('条码类型：' + res.scanType);
					this.$com.showModal('条码内容：' + res.result);
				}
			});
		},
		tabChange(e) {
			console.log(e)
		},
		//获取定位
		// getAddress() {
		// 	address()
		// 	.then(res => {
		// 		this.address = res.result.ad_info.city.split('市')[0];
		// 		this.$store.commit('moduleLogin/setCity',this.address);
		// 	})
		// 	.catch(err => {
		// 		this.address = '北京';
		// 		this.$store.commit('moduleLogin/setCity',this.address);
		// 	});
		// },
		// //打开城市选择器
		// openMap(){
		// 	const key = 'MQ3BZ-V4T64-RO4UG-KLK6U-O75Y6-I2FRI'; // 使用在腾讯位置服务申请的key
		// 	const referer = '喜乐屋'; // 调用插件的app的名称
		// 	const hotCitys = ''; // 用户自定义的的热门城市
		// 	uni.navigateTo({
		// 	  url: `plugin://citySelector/index?key=${key}&referer=${referer}&hotCitys=${hotCitys}`,
		// 	})
		// },
		//goCalculatorFn
		goCalculatorFn(){
			uni.navigateTo({
			  url: `/pages/subPackages/calculator/calculator?type=seller`,
			})
		},
		goModel(){
			uni.navigateTo({
			  url: `/pages/subPackages/myModel/model`,
			})
		},
		goDishIdentification(){
			uni.navigateTo({
			  url: `/pages/subPackages/ai-Identification/index?ywdyxh=30010280&ywxlxh=30010113`,
			})
		},
		goCoverQuilt(){
			uni.navigateTo({
			  url: `/pages/subPackages/ai-Identification/index?ywdyxh=30010280&ywxlxh=30010112`,
			})
		},
		goWebCam(){
			uni.navigateTo({
			  url: `/pages/subPackages/webCam/select_device`,
			})
		},
		goMyModel(){
			uni.navigateTo({
			  url: `/pages/subPackages/myModel/model`,
			})
		}
	}
};
</script>
<style>
	page {
		background-color: #ffffff;
	}
</style>

<style lang="scss" scoped>
/* 在线链接服务仅供平台体验和调试使用，平台不承诺服务的稳定性，企业客户需下载字体包自行发布使用并做好备份。 */
@font-face {
  font-family: "阿里妈妈刀隶体 Regular";font-weight: 400;src: url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/PRurvjudiO7M.woff2") format("woff2"),
  url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/p0G7DiOd32qM.woff") format("woff");
  font-display: swap;
}
/* 在线链接服务仅供平台体验和调试使用，平台不承诺服务的稳定性，企业客户需下载字体包自行发布使用并做好备份。 */
@font-face {
  font-family: "仓耳渔阳体 W02";font-weight: 400;src: url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/zawUqkPYt63v.woff2") format("woff2"),
  url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/DRJ3qSO7L05V.woff") format("woff");
  font-display: swap;
}
.iconfont{
	font-family: "阿里妈妈刀隶体 Regular";font-weight: 400;src: url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/PRurvjudiO7M.woff2") format("woff2");
}
.iconfont1{
	font-family: "仓耳渔阳体 W02";font-weight: 400;src: url("//at.alicdn.com/wf/webfont/5MFHOvUSgkDx/zawUqkPYt63v.woff2") format("woff2");
}
/* 定义 keyframes 动画 */
@keyframes gradientBG {
  0% {
	background-position: 0% 50%;
  }
  50% {
	background-position: 100% 50%;
  }
  100% {
	background-position: 0% 50%;
  }
}
.view-search {
	flex: 1;
}
	.popup-content-container {
			width: 92vw;
			height: auto;
			min-width: 300px;
			max-width: 600px;
			margin-top: -3vh;
			overflow: hidden;
			box-sizing: border-box;
			background-color: #f3f3f3;
			border-radius: 4px;
			display: flex;
			flex-direction: column;
			justify-content: flex-start;
			align-items: flex-start;
			.pay-type{
				width: 100%;
				height: 44px;
				line-height: 44px;
				text-align: center;
				font-size: 14px;
			}
			.content{
				width: 100%;
				display: flex;
				justify-content: space-around;
				margin-top: 16px;
				margin-bottom: 16px;
				flex-wrap: wrap;
				.type{
					width: 45%;
					height: 100px;
					border-radius: 5px;
					background-color: #fff;
					display: flex;
					flex-direction: column;
					margin-top: 8px;
					.image{
						margin-top: 16px;
						width: 100%;
						display: flex;
						justify-content: center;
						image{
							width: 40px;
							height: 40px;
						}
					}
					.name{
						margin-top: 16px;
						width: 100%;
						text-align: center;
					}
				}
			}
		}
.model-class {
		.model-class-item {
			height: auto;
			width: 100%;
			display: flex;
			margin-top: 30rpx;
			.model-class-item-icon {
				height: 90rpx;
				width: 90rpx;
				border-radius: 50%;
				background: #e8f1ff;
				display: flex;
				align-items: center;
				justify-content: center;
			}
			.model-class-item-text {
				width: 450rpx;
				// height: 90rpx;
				box-sizing: border-box;
				padding-top: 12rpx;
				padding-bottom: 12rpx;
				padding-left: 34rpx;
				.text-title {
					color: #060a17;
					font-size: 32rpx;
					font-weight: 500;
					display: flex;
					align-items: center;
					image {
						margin-left: 10rpx;
					}

				}
				.text-describe {
					color: #7a818d;
					font-size: 28rpx;
					overflow:hidden;
					text-overflow:ellipsis;
					white-space:nowrap;
				}
				.text-xlnum{
					color: #7a818d;
					font-size: 28rpx;
					text{
						color: #4cd964;
						font-size: 28rpx;
						font-weight: 500;
					}
				}
			}

			.model-class-item-button {
				width: 140rpx;
				height: 90rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				.isbuy{
					height: 60rpx;
					width: 138rpx;
					color:#4cd964;
					font-size: 24rpx;
					text-align: center;
					line-height: 58rpx;
				}
				.my{
					height: 60rpx;
					width: 138rpx;
					color:#f0ad4e;
					font-size: 24rpx;
					text-align: center;
					line-height: 58rpx;
				}
				.nobuy{
					height: 60rpx;
					width: 138rpx;
					color:#dd524d;
					font-size: 24rpx;
					text-align: center;
					line-height: 58rpx;
				}
				.create-button {
					height: 60rpx;
					width: 138rpx;
					background: #1e80ff;
					color: #ffffff;
					font-size: 24rpx;
					text-align: center;
					line-height: 58rpx;
					border-radius: 40rpx;
				}
				.create-button1 {
					height: 60rpx;
					width: 138rpx;
					background: #f0ad4e;
					color: #ffffff;
					font-size: 24rpx;
					text-align: center;
					line-height: 58rpx;
					border-radius: 40rpx;
				}
			}
		}

		.model-class-border1 {
			height: 1rpx;
			background: #f0f1f3;
			width: 100%;
			margin-top: 30rpx;
		}

		.model-class-border2 {
			height: 1rpx;
			background: #f9f9fa;
			width: 100%;
			margin-bottom: 30rpx;
		}

	}
.fww-search {
	background-color: $primary;
	display: flex;
	justify-content: center;
	align-items: center;
	flex-wrap: nowrap;
	.view-scan {
		min-width: 50px;
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
.start-btn{
	margin-top: 16px;
	width: 100%;
	height: 120px;
	border-radius: 16px;
	background: linear-gradient(125deg, #001f3f, #0088a9, #00c9a7, #92d5c6, #ebf5ee);
	z-index: 99;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	background-size: 500%;
	animation: gradientBG 15s linear infinite;
	.add-bg{
		background: #fff;
		width: 36px;
		height: 36px;
		border-radius: 6px;
		display: flex;
		justify-content: center;
		align-items: center;
	}
}
.btnlist{
	display: flex;
	justify-content: space-around;
	padding: 16px 0;
	.phone{
		width:45%;
		height: auto;
		border-radius: 16px;
		background-image: url(../../static/mine/phonebg.png);
		background-size: cover;
		.phone-content{
			.phone-wrap{
				display: flex;
				.detail{
					display: flex;
					flex-direction: column;
					align-items: flex-start;
				}
			}
			.title{
				font-size: 8px;
				color: #fff;
				text-align: center;
			}
		}
	}
	.weixin{
		width:45%;
		height: auto;
		border-radius: 16px;
		background-image: url(../../static/mine/weixinbg.png);
		background-size: cover;
		.phone-content{
			.phone-wrap{
				display: flex;
				.detail{
					display: flex;
					flex-direction: column;
					align-items: flex-start;
				}
			}
			.title{
				font-size: 8px;
				color: #fff;
				text-align: center;
			}
		}
	}
}
.tag-conetnt{
	display: flex;
	padding: 0 0 16px 0;
}
.ai-model{
	width: 100%;
	height: auto;
	display: flex;
	justify-content: space-around;
	flex-wrap: wrap;
	.ai-detail{
		padding: 8px;
		width:100%;
		height:80px;
		background: linear-gradient(135deg, #a1c4fd, #c2e9fb);
		border-radius: 12px;
		margin-bottom: 16px;
		display: flex;
		justify-content: space-around;
		flex-wrap: wrap;
		.text-detail{
			// display: flex;
			// justify-content: center;
			// align-items: center;
			width: 80%;
		}
		.img-detail{
			width: 20%;
			display: flex;
			justify-content: center;
			align-items: flex-end;
		}
	}
}
.zn-house{
	padding:16px 0;
	font-family: SimSun,"宋体",sans-serif;
	font-size: 18px;
	font-weight: 600;
}
.menu-views{
	display: flex;
	justify-content: flex-start;
	align-items: flex-start;
	flex-wrap: wrap;
}
.zn-img{
	width: calc(50% - 20px);;
	height: auto;
	position: relative;
	border-radius: 8px;
	margin:5px 10px 10px;
}
.sel-content{
	display: flex;
	justify-content: space-around;
	align-items: center;
	flex-wrap: wrap;
	.content{
		width: 25%;
		height: 28px;
		line-height: 28px;
		font-size: 14px;
		background-color: #f5f5f5;
		opacity: 0.8;
		border-radius: 5px;
		color: #060a17;
		text-align: center;
	}
}
.selectlsit{
	display: flex;
	justify-content: space-around;
	padding-bottom: 16px;
	.item{
		display: flex;
		align-items: center;
		flex-direction: row;
		justify-content: center;
		.cont{
			font-size: 14px;
			margin-right: 8px;
		}
		.single{
			width: 0px;
			height: 0px;
			border: 6px solid transparent;
			border-top-color: #cccccc;
			margin-top: 8px;
		}
		.select-single{
			width: 0px;
			height: 0px;
			border: 6px solid transparent;
			border-bottom-color: #4baffe !important;
			margin-top: -4px;
		}
	}
}
.goods-tab-fixed{
	position: fixed;
	top: 56px;
	left:12px;
	right: 12px;
	background-color: #ffffff;
	z-index: 999;
	padding-top: 16px;
}
.fww-tabs {
	background-color: #f5f5f5;
	padding-bottom: 10px;
}
.view-item {
	padding: 10px;
	background-color: #fff;
	border-radius: 5px;
	.view-item-img {
		width: 100%;
		height: 180px;
		overflow: hidden;
		border-radius: 2px;
	}
	.view-item-title {
		display: flex;
		justify-content: space-between;
		align-items: center;
		font-size: 18px;
		padding: 10px 10px 5px;
		font-weight: 600;
	}
	.view-item-chips {
		display: flex;
		justify-content: flex-start;
		align-items: center;
		flex-wrap: wrap;
		padding: 0 10px;
	}
	.view-item-price {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		padding: 10px;
		.view-item-price-l {
			display: flex;
			justify-content: flex-start;
			align-items: flex-end;
			.fh {
				color: #999;
				font-size: 14px;
				line-height: 16px;
				margin-right: -2px;
			}
			.jg {
				font-size: 26px;
				color: red;
				letter-spacing: -1px;
				font-weight: 500;
				line-height: 26px;
			}
			.dw {
				font-size: 16px;
				line-height: 20px;
				color: red;
				margin-left: 5px;
			}
		}
		.view-item-price-r {
			font-size: 14px;
			color: #999;
		}
	}
	.view-item-des {
		font-size: 14px;
		color: #999;
		text-indent: 15px;
		line-height: 18px;
		border-top: 1px solid #ddd;
		padding: 10px 0 0;
	}
}
</style>
