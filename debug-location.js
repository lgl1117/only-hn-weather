/**
 * 定位功能诊断脚本
 * 用于详细诊断定位失败的原因
 */

import { checkLocationPermission, requestLocationPermission, getCurrentLocation, reverseGeocode, matchHenanCity, getLocationAndCity } from './utils/locationService.js';

// 诊断定位服务
async function diagnoseLocationService() {
  console.log('=== 开始定位服务诊断 ===\n');
  
  let step = 1;
  
  try {
    // 步骤1：检查权限
    console.log(`步骤 ${step++}: 检查定位权限`);
    const permission = await checkLocationPermission();
    console.log('权限状态:', permission);
    console.log('');
    
    // 步骤2：如果权限未设置，尝试请求权限
    if (!permission.granted && !permission.denied) {
      console.log(`步骤 ${step++}: 请求定位权限`);
      try {
        await requestLocationPermission();
        console.log('权限请求成功');
      } catch (error) {
        console.error('权限请求失败:', error);
        console.log('');
      }
    }
    
    // 步骤3：重新检查权限
    console.log(`步骤 ${step++}: 重新检查权限`);
    const newPermission = await checkLocationPermission();
    console.log('权限状态:', newPermission);
    console.log('');
    
    // 步骤4：尝试获取GPS位置
    if (newPermission.granted) {
      console.log(`步骤 ${step++}: 尝试获取GPS位置`);
      try {
        const location = await getCurrentLocation();
        console.log('GPS位置获取成功:', location);
        console.log('');
        
        // 步骤5：尝试逆地理编码
        console.log(`步骤 ${step++}: 尝试逆地理编码`);
        try {
          const address = await reverseGeocode(location.latitude, location.longitude);
          console.log('逆地理编码成功:', address);
          console.log('');
          
          // 步骤6：尝试匹配城市
          console.log(`步骤 ${step++}: 尝试匹配城市`);
          const matchedCity = matchHenanCity(address);
          console.log('城市匹配成功:', matchedCity);
          console.log('');
        } catch (error) {
          console.error('逆地理编码失败:', error);
          console.log('');
        }
      } catch (error) {
        console.error('GPS位置获取失败:', error);
        console.log('');
      }
    } else {
      console.log('权限未开启，跳过GPS测试');
      console.log('');
    }
    
    // 步骤7：测试完整定位流程
    console.log(`步骤 ${step++}: 测试完整定位流程`);
    const result = await getLocationAndCity();
    console.log('完整定位结果:', result);
    console.log('');
    
  } catch (error) {
    console.error('诊断过程中发生错误:', error);
  }
  
  console.log('=== 定位服务诊断结束 ===');
  console.log('');
  console.log('诊断建议:');
  console.log('1. 检查设备定位功能是否开启');
  console.log('2. 检查应用定位权限是否开启');
  console.log('3. 检查网络连接是否正常');
  console.log('4. 检查腾讯地图API是否可访问');
  console.log('5. 查看控制台完整日志以获取详细错误信息');
}

// 运行诊断
diagnoseLocationService();
