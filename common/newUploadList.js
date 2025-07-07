
export default{

	changeFile : (filetype,urlstr,countNumber)=>{
		let maxConut = 1
		if(countNumber&&countNumber>0){
			maxConut = countNumber
		}
		function ran( ) {
			return ( ( ( 1 + Math.random( ) ) * 0x10000 ) | 0 ).toString( 16 ).substring( 1 );
		}
		function uuid(){
			return ( ( ( new Date( ).getTime( ) ).toString( 36 ).substring( 1 ) ) +'-'+ ran( ) +'-'+ ran( ) );
		}
		return new Promise((res,rej)=>{
			if(filetype=='img'){
				let filList = []
				try{
					uni.chooseImage({
						sourceType: ['album', 'camera'],//从相册、相机
						count:maxConut,
						success: (chooseImageRes) => {
							let fileUrlList =  chooseImageRes.tempFiles
							// let fileUrlList =  chooseImageRes.tempFiles.filter(item=>{
							// 	return item.size<1024*1024*10
							// })
							
							
							fileUrlList.forEach(file=>{
							let extensionMatch = file.path.match(/(\.[^.]+)$/); 
							   filList.push({
								   filecontent:file.path,
								   filetype: extensionMatch ? extensionMatch[0].slice(1) : ''
							   })
							})
							
							let base64List = []
							filList.forEach(item=>{
								uni.getFileSystemManager().readFile({
									filePath:item.filecontent,
									encoding: 'base64',
									success: (base64Res) => {
										base64List.push({
											filecontent:base64Res.data,
											filetype:item.filetype,
											wjbm:uuid()
										})
										if(filList.length == base64List.length){
											res(base64List)
										}
									}
								})
							})
							
						},
						fail(e){
							rej(e)
						},
					});
				}catch(e){
					rej(e)
				}
			}
			if(filetype=='sound'){
				uni.navigateTo({url:'/pages/subPackages/myModel/soundView?'+urlstr})
			}
		})
	},
	
}



