<template>
	<view class="container">
		<view class="">
			欢迎使用“{{$com.xcxName()}}”平台！在注册使用“{{$com.xcxName()}}”平台服务前，请您仔细阅读以下的注册协议。为了保障您的权益，请特别注意本协议中粗体字和加粗字部分。
		</view>
		<view class="title">
			一、协议的适用范围
		</view>
		<view class="content">
			本协议适用于使用“{{$com.xcxName()}}”平台服务的所有消费者。<text style="font-weight: bold;">通过注册并使用我们的服务，您将被视为已经完全同意并接受了本协议的全部条款和条件。</text>如果您不同意本协议的任何条款，请不要注册并使用我们的服务。
		</view>
		<view class="title">
			二、服务内容
		</view>
		<view class="content">
			1. “{{$com.xcxName()}}”平台是一款基于人工智能技术，提供广泛服务的智能平台。<br>
			2. 我们将根据实际情况不断更新服务，并向您提供最新的服务内容。
		</view>
		<view class="title">
			三、注册与账户安全
		</view>
		<view class="content">
			1. 您应在注册时提供真实、准确的个人信息，并确保您的个人信息在使用服务过程中随时保持真实、准确和完整。<br>
			2. 您应妥善保管您的账户和密码，不得将其转让、出借或泄露给任何第三方。如您发现账户存在异常情况，请立即联系我们进行处理。<br>
			3. 如因您未能妥善保管账户和密码，导致账户被盗用或非法使用的，您应承担相应的责任。<br>
			4. 如您发现任何未经授权使用您账户或存在其他账户安全问题的，请立即通知我们。
		</view>
		<view class="title">
			四、服务的使用
		</view>
		<view class="content">
			1. 您应遵守本协议相关条款，以及我们的其他规定，使用我们的服务。<br>
			2. 您应保证您使用本服务的行为符合中华人民共和国相关法律法规和规章制度、社会公德、道德风尚、公序良俗等要求，不得使用“{{$com.xcxName()}}”平台从事违法、违规或有损社会公共利益的行为。<br>
			3. 如您违反本协议相关规定，我们有权停止或终止向您提供服务。
		</view>
		<view class="title">
			五、用户隐私
		</view>
		<view class="content">
			1. 我们非常重视用户隐私，会按照法律法规和我们的隐私政策保护您的个人信息。<br>
			2. 您同意我们可以根据隐私政策收集、使用您的个人信息，以实现本服务的目的。<br>
			3. 您同意我们向合作伙伴提供您的个人信息，以实现本服务的目的。<br>
			4. 您同意我们有权使用您的个人信息进行数据分析和挖掘，以提高我们的服务质量和用户体验。
		</view>
		<view class="title">
			六、知识产权
		</view>
		<view class="content" style="font-weight: bold;">
			1. “{{$com.xcxName()}}”平台的所有知识产权均归我们所有。<br>
			2. 您不得对“{{$com.xcxName()}}”平台的任何信息、服务或软件进行复制、修改、翻译、改编、出租、出售或创造相关派生产品。<br>
			3. 如您违反本条规定，我们有权立即终止向您提供服务，并追究您的法律责任。
		</view>
		<view class="title">
			七、免责声明
		</view>
		<view class="content" style="font-weight: bold;">
			1. 我们会尽力保证服务的稳定性和可靠性，但不保证服务不会中断或出现错误、缺陷等情况。<br>
			2. 我们不对您因使用本服务产生的任何损失或损害承担责任，包括但不限于数据丢失、系统故障、服务中断等情况。<br>
			3. 您应自行承担使用本服务的风险，我们不对您在使用本服务过程中发生的任何直接或间接损失承担责任。
		</view>
		<view class="title">
			八、协议的修改与终止
		</view>
		<view class="content" style="font-weight: bold;">
			1. 我们有权随时修改本协议，并在“{{$com.xcxName()}}平台上公布最新版本的协议。<br>
			2. 如您不同意本协议的修改，应立即停止使用本服务。<br>
			3. 如您违反本协议相关规定，我们有权随时终止向您提供服务。
		</view>
		<view class="title">
			九、法律适用与争议解决
		</view>
		<view class="content">
			1. 本协议适用中华人民共和国法律。<br>
			2. 如因本协议引起争议，应本着友好协商的原则解决；协商不成的，任何一方均可将其提交至本协议签订地有管辖权的人民法院诉讼解决。
		</view>
		<view class="title">
			十、其他条款
		</view>
		<view class="content">
			1. 本协议构成您与我们之间关于使用本服务的完整协议，取代您和我们之间的任何其他协议、声明或陈述。<br>
			2. 如本协议中的任何条款无效或不可执行，不影响其他条款的效力。<br>
			3. 我们有权根据需要将本协议中的部分或全部条款进行修订，修订后的协议和条款将在“{{$com.xcxName()}}”平台上公布。修订后的协议和条款自公布之日起生效，并对您产生法律约束力。
		</view>
	</view>
</template>

<script>
export default {
	name:'register',
	data() {
		return {
			
		};
	},
	methods:{
		
	}
};
</script>

<style lang="scss" scoped>
.container{
	padding: 16px;
	.title{
		font-size: 16px;
		font-weight: bold;
		color: #000000;
		margin: 8px 0;
	}
	.content{
		font-size: 14px;
	}
}
</style>
