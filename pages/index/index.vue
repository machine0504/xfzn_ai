<template>
	<view class="container">
		<!-- #ifdef MP-WEIXIN -->
		<view class="search">
			<text class="city" @click="openMap">{{ address }}<text style="font-size: 10px;">▼</text></text>
			<view class="icon">
				<image src="../../static/index/search_icon.png" mode=""></image>
			</view>
			<text class="placeholder">你想住在哪?</text>
		</view>
		<!-- #endif -->
		<!-- #ifdef H5 || APP-PLUS -->
			<view class="search">
				<text class="city" @click="inputDialogToggle">{{ address }}<text style="font-size: 10px;">▼</text></text>
				<view class="icon">
					<image src="../../static/index/search_icon.png" mode=""></image>
				</view>
				<text class="placeholder">你想住在哪?</text>
			</view>
		<!-- #endif -->
		<view class="imagelist">
			<view class="wrap" v-for="(item,index) in imgList" :key="index" @click="openWebView">
				<image :src="item.src" mode="" class="wrap_img"></image>
				<text class="wrap_text">{{item.text}}</text>
			</view>
		</view>
		<view class="tag_list" :class="{ 'goods-tab-fixed': isFixedGoodsTab }">
			<view class="tag_view" v-for="(item1,index1) in tagList" :key="index1" @click="clickTag(index1,item1)">
				<uni-tag :inverted="true" :text="item1.text" :type="item1.type"/>	
			</view>
		</view>
		<view class="goodslist" v-if="qfshow">
			<uni-row :gutter="16">
				<uni-col :xs="12" :sm="8" :md="6" :lg="4" v-for="(item,index) in qfList" :key="index">
					<view class="item" @click="nativeViewFloor">
						<image :src="item.topimg" mode="aspectFill" class="item_img" :lazy-load="true"></image>
						<view class="img_desc">
							<uni-icons type="location" color="#fff"></uni-icons>
							<text class="uni-ellipsis">{{item.img_desc}}</text>
						</view>
						<view class="item_wrap">
							<text class="item_xq">{{item.xq}}</text>
							<text class="item_desc">{{item.desc}}</text>
							<view class="item_tag">
								<uni-tag  v-for="(item1,index1) in item.tag" :key="item1" type="primary" inverted="true" :text="item1" circle="true" size="mini" style="margin-right: 12px;"></uni-tag>
							</view>
							<view class="item_jgp">
								<text class="item_jg">{{item.jg}}</text>
								<text class="item_p">{{item.pf}}</text>
							</view>
							<view class="item_comment">
								{{item.tb}}
							</view>
						</view>
					</view>
				</uni-col>
			</uni-row>
		</view>
		<view class="goodslist" v-if="clfshow">
			<uni-row :gutter="16">
				<uni-col :xs="12" :sm="8" :md="6" :lg="4" v-for="(item,index) in goodsList" :key="index">
					<view class="item">
						<image :src="item.topimg" mode="aspectFill" class="item_img" :lazy-load="true"></image>
						<view class="img_desc">
							<uni-icons type="location" color="#fff"></uni-icons>
							<text class="uni-ellipsis">{{item.img_desc}}</text>
						</view>
						<view class="item_wrap">
							<text class="item_xq">{{item.xq}}</text>
							<text class="item_desc">{{item.desc}}</text>
							<view class="item_tag">
								<uni-tag  v-for="(item1,index1) in item.tag" :key="item1" type="primary" inverted="true" :text="item1" circle="true" size="mini" style="margin-right: 12px;"></uni-tag>
							</view>
							<view class="item_jgp">
								<text class="item_jg">{{item.jg}}</text>
								<text class="item_p">{{item.pf}}</text>
							</view>
							<view class="item_comment">
								{{item.tb}}
							</view>
						</view>
					</view>
				</uni-col>
			</uni-row>
		</view>
		<view class="goodslist" v-if="zfshow">
			<uni-row :gutter="16">
				<uni-col :xs="12" :sm="8" :md="6" :lg="4" v-for="(item,index) in zfList" :key="index">
					<view class="item">
						<image :src="item.topimg" mode="aspectFill" class="item_img" :lazy-load="true"></image>
						<view class="img_desc">
							<uni-icons type="location" color="#fff"></uni-icons>
							<text class="uni-ellipsis">{{item.img_desc}}</text>
						</view>
						<view class="item_wrap">
							<text class="item_xq">{{item.xq}}</text>
							<text class="item_desc">{{item.desc}}</text>
							<view class="item_tag">
								<uni-tag  v-for="(item1,index1) in item.tag" :key="item1" type="primary" inverted="true" :text="item1" circle="true" size="mini" style="margin-right: 12px;"></uni-tag>
							</view>
							<view class="item_jgp">
								<text class="item_jg">{{item.jg}}</text>
								<text class="item_p">{{item.pf}}</text>
							</view>
							<view class="item_comment">
								{{item.tb}}
							</view>
						</view>
					</view>
				</uni-col>
			</uni-row>
		</view>
		<view class="loadmore">
			<uni-load-more iconType="auto" :status="status" />
		</view>
		<u-returnTop ref="returnTop" :scrollTop="return_top" class="return-top"></u-returnTop>
	</view>
</template>

<script>
	import Vue from 'vue';
	// #ifdef MP-WEIXIN
	import { address } from '../../common/getlocation.js';
	const citySelector = requirePlugin('citySelector');
	// #endif
	export default {
		data() {
			return {
				address: '北京',
				imgList:[
					{
						src:require('../../static/index/spf.png'),
						text:'商品房'
					},
					{
						src:require('../../static/index/clf.png'),
						text:'二手房'
					},
					{
						src:require('../../static/index/zf.png'),
						text:'租房'
					},
					{
						src:require('../../static/index/mf.png'),
						text:'卖房'
					}
				],
				tagList:[{
					text:'推荐',
					type:'primary'
				},{
					text:'商品房',
					type:'default'
				},{
					text:'二手房',
					type:'default'
				},{
					text:'租房',
					type:'default'
				}],
				goodsList:[{
					topimg:'http://t14.baidu.com/it/u=1366779119,4191593008&fm=224&app=112&f=JPEG?w=500&h=500',
					xq:'花香龙都 2室2厅 南',
					desc:'2室2厅 | 87.77㎡ | 南',
					tag:['满五年','近地铁'],
					jg:'110万',
					pf:'12,369/平',
					tb:'总价低于同小区同户型7%',
					img_desc:'龙泉驿.龙泉驿城区.花香龙都'
				},{
					topimg:'https://img2.baidu.com/it/u=3378468643,4044557562&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=666',
					xq:'皇冠国际 3室2厅 西',
					desc:'3室2厅 | 96.66㎡ | 西',
					tag:['满两年','近地铁'],
					jg:'137万',
					pf:'13,129/平',
					tb:'学区房',
					img_desc:'龙泉驿.龙泉驿城区.皇冠国际'
				},{
					topimg:'https://img0.baidu.com/it/u=3306343941,3190370667&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=317',
					xq:'果壳里的城 2室2厅 东',
					desc:'1室1厅 | 53.44㎡ | 东',
					tag:['精装修','近地铁'],
					jg:'89万',
					pf:'16,259/平',
					tb:'视野采光好',
					img_desc:'龙泉驿.龙泉驿城区.果壳里的城'
				},{
					topimg:'https://img1.baidu.com/it/u=967534851,4199191342&fm=253&fmt=auto&app=138&f=JPEG?w=706&h=500',
					xq:'吾悦华府 4室2厅 北',
					desc:'4室2厅 | 167.88㎡ | 北',
					tag:['精装修','满两年'],
					jg:'267万',
					pf:'14,123平',
					tb:'购物方便',
					img_desc:'龙泉驿.龙泉驿城区.吾悦华府'
				}],
				qfList:[{
					topimg:'https://img0.baidu.com/it/u=634487430,759018191&fm=253&fmt=auto&app=138&f=PNG?w=500&h=624',
					xq:'蓝光COCO时代',
					desc:'建面 114-150㎡ | 居室 3/4居',
					tag:['车位充足'],
					jg:'22000元/平',
					pf:'',
					tb:'价格便宜',
					img_desc:'成华.建设路'
				},{
					topimg:'https://img2.baidu.com/it/u=994536320,3021696314&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=469',
					xq:'中建天府公馆',
					desc:'建面 112-175㎡ | 居室 3/4居',
					tag:['地铁沿线','公交直达'],
					jg:'18657元/平',
					pf:'',
					tb:'交通便利',
					img_desc:'高新.中德'
				},{
					topimg:'https://img0.baidu.com/it/u=2070214458,2701972502&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=375',
					xq:'云锦安缦',
					desc:'建面 89-183㎡ | 居室 3/4居',
					tag:['近主干道','成熟商圈'],
					jg:'9000元/平',
					pf:'',
					tb:'生活便利',
					img_desc:'邛崃.邛崃'
				},{
					topimg:'https://img1.baidu.com/it/u=2814036066,1476234322&fm=253&fmt=auto&app=138&f=JPEG?w=900&h=500',
					xq:'中港东湖壹号',
					desc:'建面 130-196㎡ | 居室 3/4居',
					tag:['车位充足','绿化率高'],
					jg:'25500元/平',
					pf:'',
					tb:'环境宜人',
					img_desc:'锦江.攀成钢'
				}],
				zfList:[{
					topimg:'https://img1.baidu.com/it/u=3653071121,775553595&fm=253&fmt=auto&app=138&f=JPEG?w=667&h=500',
					xq:'整租.华润时光里 1室1厅1卫',
					desc:'34㎡ | 南',
					tag:['有电梯','0中介费'],
					jg:'1750元/月',
					pf:'',
					tb:'总价相比周边楼盘略低',
					img_desc:'高新.远大'
				},{
					topimg:'https://img1.baidu.com/it/u=92933899,1838803026&fm=253&fmt=auto&app=138&f=JPEG?w=667&h=500',
					xq:'整租.朗诗未来家 3室2厅1卫',
					desc:'86㎡ | 东南',
					tag:['有电梯','随时看房'],
					jg:'1900元/月',
					pf:'',
					tb:'交通便利',
					img_desc:'郫都.红光'
				},{
					topimg:'https://img2.baidu.com/it/u=3072132046,1437652939&fm=253&fmt=auto&app=138&f=JPEG?w=667&h=500',
					xq:'整租.金茂礼都 1室1厅1卫',
					desc:'48㎡ | 东南',
					tag:['有电梯','民用水电'],
					jg:'3200元/月',
					pf:'',
					tb:'生活便利',
					img_desc:'武侯.华西'
				},{
					topimg:'https://img0.baidu.com/it/u=674205505,2834695954&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500',
					xq:'整租.世贸城一期 2室1厅1卫',
					desc:'84㎡ | 东南',
					tag:['有电梯','民用水电'],
					jg:'1800元/月',
					pf:'',
					tb:'环境宜人',
					img_desc:'龙泉驿.大面'
				}],
				status:'more',
				qfshow:false,
				clfshow:true,
				zfshow:false,
				// 是否选中对应goodsTab下标
				goodsTabIndex: 0,
				// goodsTab固定位置
				goodsTabTop: 0,
				// 是否开启固定
				isFixedGoodsTab: false,
				// 刚进入页面tab与顶部的距离
				goodsTabOffSetTop: 0,
				//回到顶部组件
				return_top:0,
				//当前选择标签
				dq_tag:'推荐'
			}
		},
		async mounted() {
			//获取目标元素距离顶部的距离
			const query = uni.createSelectorQuery().in(this);
			query.select('.tag_list').boundingClientRect(data=>{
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
		onLoad(option) {
			if(option.cityname){
				this.address=option.cityname
			}
		},
		onShow() {
			// #ifdef MP-WEIXIN
				const selectedCity = citySelector.getCity(); // 选择城市后返回城市信息对象，若未选择返回null
				if(selectedCity){
					this.address=selectedCity.name
				}
			// #endif
			this.http.get('/wxPayInfo/order/update/fww/vip').then(res=>{
				console.log(res)
			})
		},
		onUnload() {
			// #ifdef MP-WEIXIN
				// 页面卸载时清空插件数据，防止再次进入页面，getCity返回的是上次的结果
				citySelector.clearCity();
			// #endif
		},
		async created() {
			// #ifdef MP-WEIXIN
				await this.getAddress();
			// #endif
			// #ifdef APP-PLUS
				await uni.getLocation({
						type: 'gcj02',
						geocode:true,
						success: res=> {
							if(res.address&&res.address.city){
								this.address=res.address.city.split('市')[0];
							}
						},
						fail:err=>{
							uni.showModal({
								title:'调用地图失败',
								content:JSON.stringify(err),
								confirmText:'确定',
								showCancel:false
							})
						}
				})
			// #endif
			//PC还是移动端
			this.$fww.deviceType().then(res=>{
				if(res&&res=='PC'){
					this.goodsList=this.goodsList.concat(this.goodsList)
					this.goodsList=this.goodsList.concat(this.goodsList)
				}
			})
			//H5获取定位 高德地图api
			// #ifdef H5
			if(!this.$route.query.cityname){
				const res = await this.myRequest({
					url: '/v3/ip?key=194fa485ea9bfa884114523a1d5d6c10'
				});
				if(res.data.city){
					this.address=res.data.city.split('市')[0];
				}
			}
			// #endif
		},
		watch:{
			address(nval,oval){
				this.address=nval
			},
			tagList(nval,oval){
				this.tagList=nval
			}
		},
		
		onReachBottom() {
			this.status='loading'
			setTimeout(()=>{
				if(this.dq_tag=='商品房'){
					let qfList=[{
						topimg:'https://img0.baidu.com/it/u=634487430,759018191&fm=253&fmt=auto&app=138&f=PNG?w=500&h=624',
						xq:'蓝光COCO时代',
						desc:'建面 114-150㎡ | 居室 3/4居',
						tag:['车位充足'],
						jg:'22000元/平',
						pf:'',
						tb:'总价相比周边楼盘略低',
						img_desc:'成华.建设路'
					},{
						topimg:'https://img2.baidu.com/it/u=994536320,3021696314&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=469',
						xq:'中建天府公馆',
						desc:'建面 112-175㎡ | 居室 3/4居',
						tag:['地铁沿线','公交直达'],
						jg:'18657元/平',
						pf:'',
						tb:'交通便利',
						img_desc:'高新.中德'
					},{
						topimg:'https://img0.baidu.com/it/u=2070214458,2701972502&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=375',
						xq:'云锦安缦',
						desc:'建面 89-183㎡ | 居室 3/4居',
						tag:['近主干道','成熟商圈'],
						jg:'9000元/平',
						pf:'',
						tb:'生活便利',
						img_desc:'邛崃.邛崃'
					},{
						topimg:'https://img1.baidu.com/it/u=2814036066,1476234322&fm=253&fmt=auto&app=138&f=JPEG?w=900&h=500',
						xq:'中港东湖壹号',
						desc:'建面 130-196㎡ | 居室 3/4居',
						tag:['车位充足','绿化率高'],
						jg:'25500元/平',
						pf:'',
						tb:'环境宜人',
						img_desc:'锦江.攀成钢'
					}]
					this.qfList=this.qfList.concat(qfList)
				}else if(this.dq_tag=='租房'){
					let zfList=[{
							topimg:'https://img1.baidu.com/it/u=3653071121,775553595&fm=253&fmt=auto&app=138&f=JPEG?w=667&h=500',
							xq:'整租.华润时光里 1室1厅1卫',
							desc:'34㎡ | 南',
							tag:['有电梯','0中介费'],
							jg:'1750元/月',
							pf:'',
							tb:'总价相比周边楼盘略低',
							img_desc:'高新.远大'
						},{
							topimg:'https://img1.baidu.com/it/u=92933899,1838803026&fm=253&fmt=auto&app=138&f=JPEG?w=667&h=500',
							xq:'整租.朗诗未来家 3室2厅1卫',
							desc:'86㎡ | 东南',
							tag:['有电梯','随时看房'],
							jg:'1900元/月',
							pf:'',
							tb:'交通便利',
							img_desc:'郫都.红光'
						},{
							topimg:'https://img2.baidu.com/it/u=3072132046,1437652939&fm=253&fmt=auto&app=138&f=JPEG?w=667&h=500',
							xq:'整租.金茂礼都 1室1厅1卫',
							desc:'48㎡ | 东南',
							tag:['有电梯','民用水电'],
							jg:'3200元/月',
							pf:'',
							tb:'生活便利',
							img_desc:'武侯.华西'
						},{
							topimg:'https://img0.baidu.com/it/u=674205505,2834695954&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=500',
							xq:'整租.世贸城一期 2室1厅1卫',
							desc:'84㎡ | 东南',
							tag:['有电梯','民用水电'],
							jg:'1800元/月',
							pf:'',
							tb:'环境宜人',
							img_desc:'龙泉驿.大面'
						}]
					this.zfList=this.zfList.concat(zfList)
				}else{
					let goodsList=[{
							topimg:'http://t14.baidu.com/it/u=1366779119,4191593008&fm=224&app=112&f=JPEG?w=500&h=500',
							xq:'花香龙都 2室2厅 南',
							desc:'2室2厅 | 87.77㎡ | 南',
							tag:['满五年','近地铁'],
							jg:'110万',
							pf:'12,369/平',
							tb:'总价低于同小区同户型7%',
							img_desc:'龙泉驿.龙泉驿城区.花香龙都'
						},{
							topimg:'https://img2.baidu.com/it/u=3378468643,4044557562&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=666',
							xq:'皇冠国际 3室2厅 西',
							desc:'3室2厅 | 96.66㎡ | 西',
							tag:['满两年','近地铁'],
							jg:'137万',
							pf:'13,129/平',
							tb:'学区房',
							img_desc:'龙泉驿.龙泉驿城区.皇冠国际'
						},{
							topimg:'https://img0.baidu.com/it/u=3306343941,3190370667&fm=253&fmt=auto&app=138&f=JPEG?w=500&h=317',
							xq:'果壳里的城 2室2厅 东',
							desc:'1室1厅 | 53.44㎡ | 东',
							tag:['精装修','近地铁'],
							jg:'89万',
							pf:'16,259/平',
							tb:'视野采光好',
							img_desc:'龙泉驿.龙泉驿城区.果壳里的城'
						},{
							topimg:'https://img1.baidu.com/it/u=967534851,4199191342&fm=253&fmt=auto&app=138&f=JPEG?w=706&h=500',
							xq:'吾悦华府 4室2厅 北',
							desc:'4室2厅 | 167.88㎡ | 北',
							tag:['精装修','满两年'],
							jg:'267万',
							pf:'14,123平',
							tb:'购物方便',
							img_desc:'龙泉驿.龙泉驿城区.吾悦华府'
						}]
					this.goodsList=this.goodsList.concat(goodsList)
				}
			},2000)
		},
		methods: {
			//打开webview
			openWebView(){
				//第一步给出提示 选择对应城市 以便进行单点登录
				uni.showModal({
					title:'提示',
					content:'即将跳转一体化界面,请注意左上角定位城市是否与您想登录的一体化地址相同,如若不同,请选择对应城市在登录!',
					success: (res) => {
						if(res.confirm){
							//第二步 获取用户当前信息
							if(uni.getStorageSync('uni-id-pages-userInfo')){
								let grqch=uni.getStorageSync('uni-id-pages-userInfo').grInfo.grqch
								let zjhm=uni.getStorageSync('uni-id-pages-userInfo').grInfo.zjhm
								let zjlb=uni.getStorageSync('uni-id-pages-userInfo').grInfo.zjlb
								let lxdh=uni.getStorageSync('uni-id-pages-userInfo').grInfo.lxdh
								let DLSHI=this.address
								const url = encodeURIComponent(`https://www.fangwinwin.com.cn/ii/#/third-login-wx-xcx?grqch=${grqch}&zjhm=${zjhm}&zjlb=${zjlb}&lxdh=${lxdh}&DLSHI=${DLSHI}`);
								console.log(url)
								uni.navigateTo({
									url:`/pages/webview-page/webview-page?url=${url}`
								})
							}else{
								uni.navigateTo({
									url:'/uni_modules/uni-id-pages/pages/login/login-withoutpwd'
								})
							}
						}
					}
				})
			},
			//查看房屋
			nativeViewFloor(){
				console.log(546)
				uni.navigateTo({
					url:'/pages/viewfloor/viewfloor'
				})
			},
			//点击标签
			clickTag(index,item){
				this.dq_tag=item.text
				this.tagList.forEach((v,m)=>{
					if(m==index){
						Vue.set(this.tagList[m],'type','primary')
					}else{
						Vue.set(this.tagList[m],'type','default')
					}
				})
				if(this.dq_tag=='商品房'){
					this.qfshow=true
					this.clfshow=false
					this.zfshow=false
					//PC还是移动端
					this.$fww.deviceType().then(res=>{
						if(res&&res=='PC'){
							this.qfList=this.qfList.concat(this.qfList)
							this.qfList=this.qfList.concat(this.qfList)
						}
					})
				}else if(this.dq_tag=='租房'){
					this.qfshow=false
					this.clfshow=false
					this.zfshow=true
					//PC还是移动端
					this.$fww.deviceType().then(res=>{
						if(res&&res=='PC'){
							this.zfList=this.zfList.concat(this.zfList)
							this.zfList=this.zfList.concat(this.zfList)
						}
					})
				}else{
					this.qfshow=false
					this.clfshow=true
					this.zfshow=false
					//PC还是移动端
					this.$fww.deviceType().then(res=>{
						if(res&&res=='PC'){
							this.goodsList=this.goodsList.concat(this.goodsList)
							this.goodsList=this.goodsList.concat(this.goodsList)
						}
					})
				}
			},
			inputDialogToggle() {
				uni.redirectTo({
					url:'/pages/selectcity/selectcity?dqcity='+this.address,
				})
			},
			//获取定位
			getAddress() {
				address()
				.then(res => {
					this.address = res.result.ad_info.city.split('市')[0];
				})
				.catch(err => {
					this.address = '北京';
				});
			},
			//打开城市选择器
			openMap(){
				const key = 'XNHBZ-E6BC4-ODNUZ-X5ER5-BFIYK-UVBGW'; // 使用在腾讯位置服务申请的key
				const referer = '幸福智能'; // 调用插件的app的名称
				const hotCitys = ''; // 用户自定义的的热门城市
				uni.navigateTo({
				  url: `plugin://citySelector/index?key=${key}&referer=${referer}&hotCitys=${hotCitys}`,
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 16px;
		display: flex;
		justify-content: center;
		flex-wrap: wrap;
		background-color: #eeeeee;
		.search{
			width: 80%;
			height: 72rpx;
			border-radius: 36rpx;
			padding: 0 36rpx;
			display: flex;
			background-color: #ffffff;
			.city{
				display: block;
				width: auto;
				padding-right: 16rpx;
				height: 72rpx;
				line-height: 72rpx;
				text-align: center;
			}
			.icon{
				width: auto;
				height: 72rpx;
				display: flex;
				justify-content: center;
				align-items: center;
				image{
					width: 32rpx;
					height: 32rpx;
					display: block;
				}
			}
			.placeholder{
				width: auto;
				padding-left: 10rpx;
				display: block;
				height: 72rpx;
				line-height: 72rpx;
				text-align: left;
				color:#cccccc
			}
		}
		.imagelist{
			padding-top: 16px;
			display: flex;
			justify-content: space-between;
			align-items: center;
			width: 100%;
			height: 144rpx;
			.wrap{
				width:17.5%;
				height: 100%;
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;
				.wrap_img{
					width: 64rpx;
					height:64rpx;
					display: block;
				}
				.wrap_text{
					display: block;
					font-weight: 400;
				}
			}
		}
		.tag_list{
			padding-top: 16px;
			display: flex;
			justify-content: flex-start;
			align-items: center;
			width: 100%;
			height: 36px;
			.tag_view{
				margin-right: 24rpx;
			}
		}
		.goods-tab-fixed{
			position: fixed;
			top: 0;
			left:16px;
			width: 100%;
			height: 36px;
			background-color: #eeeeee;
			z-index: 999;
		}
		.goodslist{
			width: 100%;
			height: auto;
			margin-top: 16px;
			.item{
				border-radius: 32rpx;
				background-color: #ffffff;
				height: auto;
				margin-bottom: 16rpx;
				position: relative;
				.item_img{
					width: 100%;
					height: 144px;
					display: block;
					border-top-right-radius: 32rpx;
					border-top-left-radius: 32rpx;
				}
				.img_desc {
					display: flex;
					align-items: center;
					position: absolute;
					top: 120px;
					overflow: hidden;
					box-sizing: border-box;
					color:#fff;
					font-weight: bold;
					width: 100%;
					height: 26px;
					line-height: 26px;
					padding: 0 15px;
					font-size: 14px;
					z-index: 99;
					.uni-ellipsis {
						width: 100%;
						overflow: hidden;
						white-space: nowrap;
						text-overflow: ellipsis;
					}
				}
				.item_wrap{
					height: auto;
					padding: 32rpx 26rpx 0 26rpx;
					.item_xq{
						display: block;
						font-size: 16px;
						font-weight: bold;
					}
					.item_desc{
						display: block;
						font-size: 12px;
						color: #cccccc;
						margin-top: 12rpx;
					}
					.item_tag{
						margin-top: 12rpx;
					}
					.item_jgp{
						width: 100%;
						height: auto;
						margin-top: 16rpx;
						padding-bottom: 16rpx;
						border-bottom: 1px solid #cccccc;
						.item_jg{
							font-size: 18px;
							font-weight: bold;
							color: red;
						}
						.item_p{
							font-size: 12px;
							color: #cccccc;
							margin-left: 12rpx;
						}
					}
					.item_comment{
						font-size: 12px;
						color: $uni-color-warning;
						height: 36px;
						text-align: center;
						line-height: 36px;
					}
				}
			}
		}
	}
</style>
