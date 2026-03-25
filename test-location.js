/**
 * 定位功能测试脚本
 * 用于测试定位服务的各个环节
 */

import { checkLocationPermission, requestLocationPermission, getCurrentLocation, reverseGeocode, matchHenanCity, getLocationAndCity } from './utils/locationService.js';

// 测试定位服务
async function testLocationService() {
  console.log('=== 开始定位服务测试 ===\n');
  
  try {
    // 1. 测试权限检查
    console.log('1. 测试权限检查...');
    const permission = await checkLocationPermission();
    console.log('权限检查结果:', permission);
    console.log('');
    
    // 2. 测试完整定位流程
    console.log('2. 测试完整定位流程...');
    const result = await getLocationAndCity();
    console.log('定位结果:', result);
    console.log('');
    
    // 3. 测试坐标获取（如果权限允许）
    if (permission.granted) {
      console.log('3. 测试GPS坐标获取...');
      try {
        const location = await getCurrentLocation();
        console.log('GPS坐标:', location);
        
        // 4. 测试逆地理编码
        console.log('4. 测试逆地理编码...');
        try {
          const address = await reverseGeocode(location.latitude, location.longitude);
          console.log('逆地理编码结果:', address);
          
          // 5. 测试城市匹配
          console.log('5. 测试城市匹配...');
          const matchedCity = matchHenanCity(address);
          console.log('城市匹配结果:', matchedCity);
        } catch (error) {
          console.error('逆地理编码测试失败:', error);
        }
      } catch (error) {
        console.error('GPS坐标获取失败:', error);
      }
    } else {
      console.log('3. 权限未开启，跳过GPS测试');
    }
    
  } catch (error) {
    console.error('测试过程中发生错误:', error);
  }
  
  console.log('\n=== 定位服务测试结束 ===');
}

// 运行测试
testLocationService();
