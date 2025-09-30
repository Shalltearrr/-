// 获取比特币价格
async function fetchBtcPrice() {
    try {
        const response = await fetch('/api/btc_price');
        const data = await response.json();
        
        document.getElementById('btc-price').textContent = '$' + data.price.toLocaleString();
        
        const changeElement = document.getElementById('price-change');
        changeElement.textContent = (data.change >= 0 ? '+' : '') + data.change.toFixed(2) + '%';
        changeElement.className = 'price-change ' + (data.change >= 0 ? 'positive' : 'negative');
    } catch (error) {
        console.error('获取价格数据失败:', error);
    }
}

// 获取价格历史数据
async function fetchPriceHistory() {
    try {
        const response = await fetch('/api/price_history');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('获取价格历史数据失败:', error);
        return [];
    }
}

// 获取交易量历史数据
async function fetchVolumeHistory() {
    try {
        const response = await fetch('/api/volume_history');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('获取交易量历史数据失败:', error);
        return [];
    }
}

// 获取全球交易分布数据
async function fetchWorldData() {
    try {
        const response = await fetch('/api/world_data');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('获取全球交易分布数据失败:', error);
        return [];
    }
}

// 获取最新交易列表
async function fetchTransactions() {
    try {
        const response = await fetch('/api/transactions');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('获取交易列表失败:', error);
        return [];
    }
}

// 获取货币占比数据
async function fetchCurrencyRatios() {
    try {
        const response = await fetch('/api/currency_ratios');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('获取货币占比数据失败:', error);
        return [];
    }
}

// 初始化图表
let priceChart, volumeChart, worldMap;

// 初始化图表
function initCharts() {
    // 价格图表
    priceChart = echarts.init(document.getElementById('price-chart'));
    priceChart.setOption({
        title: {
            text: '价格趋势',
            textStyle: {
                color: '#e0e0e0',
                fontSize: 14
            },
            left: 'center'
        },
        tooltip: {
            trigger: 'axis',
            formatter: function (params) {
                const date = new Date(params[0].data[0]);
                return `${date.toLocaleDateString()}<br/>价格: $${params[0].data[1].toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
            }
        },
        xAxis: {
            type: 'time',
            axisLine: { lineStyle: { color: '#555' } },
            axisLabel: { 
                color: '#aaa',
                fontSize: 10
            }
        },
        yAxis: {
            type: 'value',
            axisLine: { lineStyle: { color: '#555' } },
            axisLabel: { 
                color: '#aaa',
                fontSize: 10,
                formatter: function(value) {
                    return '$' + (value / 1000) + 'k';
                }
            },
            splitLine: { show: false }
        },
        series: [{
            name: '价格',
            type: 'line',
            smooth: true,
            lineStyle: {
                color: '#f2a900',
                width: 2
            },
            itemStyle: {
                color: '#f2a900'
            },
            areaStyle: {
                color: 'rgba(242, 169, 0, 0.2)'
            },
            data: []
        }],
        backgroundColor: 'transparent',
        grid: {
            left: '10%',
            right: '10%',
            top: '20%',
            bottom: '15%'
        }
    });
    
    // 交易量图表
    volumeChart = echarts.init(document.getElementById('volume-chart'));
    volumeChart.setOption({
        title: {
            text: '交易量趋势',
            textStyle: {
                color: '#e0e0e0',
                fontSize: 14
            },
            left: 'center'
        },
        tooltip: {
            trigger: 'axis',
            formatter: function (params) {
                const date = new Date(params[0].data[0]);
                return `${date.toLocaleDateString()}<br/>交易量: ${params[0].data[1].toLocaleString(undefined, {maximumFractionDigits: 0})}`;
            }
        },
        xAxis: {
            type: 'time',
            axisLine: { lineStyle: { color: '#555' } },
            axisLabel: { 
                color: '#aaa',
                fontSize: 10
            }
        },
        yAxis: {
            type: 'value',
            axisLine: { lineStyle: { color: '#555' } },
            axisLabel: { 
                color: '#aaa',
                fontSize: 10,
                formatter: function(value) {
                    return (value / 1000) + 'k';
                }
            },
            splitLine: { show: false }
        },
        series: [{
            name: '交易量',
            type: 'bar',
            itemStyle: {
                color: '#4caf50'
            },
            barWidth: '60%',
            data: []
        }],
        backgroundColor: 'transparent',
        grid: {
            left: '10%',
            right: '10%',
            top: '20%',
            bottom: '15%'
        }
    });
    
    // 世界地图
    worldMap = echarts.init(document.getElementById('world-map'));
    worldMap.setOption({
        title: {
            text: '全球交易分布',
            textStyle: {
                color: '#e0e0e0',
                fontSize: 14
            },
            left: 'center'
        },
        tooltip: {
            trigger: 'item',
            formatter: function (params) {
                if (params.value) {
                    return `${params.name}: ${params.value.toLocaleString()} BTC`;
                }
                return params.name;
            }
        },
        visualMap: {
            min: 0,
            max: 100000,
            inRange: {
                color: ['#ffffff', '#f2a900']
            },
            text: ['High', 'Low'],
            textStyle: {
                color: '#e0e0e0',
                fontSize: 10
            },
            left: 'right'
        },
        series: [{
            name: '交易量',
            type: 'map',
            map: 'world',
            roam: false,
            zoom: 1.2,
            emphasis: {
                label: {
                    show: true
                }
            },
            data: []
        }],
        backgroundColor: 'transparent'
    });
}

// 更新交易列表
function updateTransactionList(transactions) {
    const container = document.getElementById('transaction-list');
    container.innerHTML = '';
    
    transactions.forEach(transaction => {
        const item = document.createElement('div');
        item.className = 'transaction-item';
        item.innerHTML = `
            <div>
                <span class="transaction-currency">${transaction.currency}</span> 
                <span class="transaction-amount">${transaction.amount.toLocaleString()} ${transaction.currency}</span>
            </div>
            <div>兑换 <span class="transaction-btc">${transaction.btc.toFixed(4)} BTC</span></div>
            <div class="transaction-time">${transaction.time}</div>
        `;
        container.appendChild(item);
    });
    
    // 滚动到顶部
    container.scrollTop = container.scrollHeight;
}

// 更新货币占比
function updateCurrencyRatios(ratios) {
    const container = document.getElementById('currency-ratio');
    container.innerHTML = '';
    
    ratios.forEach(ratio => {
        const item = document.createElement('div');
        item.className = 'currency-item';
        item.innerHTML = `
            <span class="currency-name">${ratio.currency}</span>
            <span class="currency-percent">${ratio.percent}%</span>
        `;
        container.appendChild(item);
    });
}

// 创建火箭动画
function createRocketAnimation(countryElement) {
    if (!countryElement) return;
    
    // 获取国家元素位置
    const countryRect = countryElement.getBoundingClientRect();
    const countryX = countryRect.left + countryRect.width / 2;
    const countryY = countryRect.top + countryRect.height / 2;
    
    // 获取比特币图标位置
    const btcIcon = document.getElementById('btc-icon');
    const btcRect = btcIcon.getBoundingClientRect();
    const btcX = btcRect.left + btcRect.width / 2;
    const btcY = btcRect.top + btcRect.height / 2;
    
    // 创建火箭元素
    const rocket = document.createElement('div');
    rocket.className = 'rocket';
    rocket.innerHTML = '🚀';
    rocket.style.left = countryX + 'px';
    rocket.style.top = countryY + 'px';
    
    // 设置动画参数
    const tx = btcX - countryX;
    const ty = btcY - countryY;
    rocket.style.setProperty('--tx', tx + 'px');
    rocket.style.setProperty('--ty', ty + 'px');
    
    // 添加到页面
    document.body.appendChild(rocket);
    
    // 动画结束后移除元素
    setTimeout(() => {
        rocket.remove();
    }, 1500);
}

// 更新图表
async function updateCharts() {
    try {
        // 更新价格图表
        const priceData = await fetchPriceHistory();
        if (priceChart && priceData.length > 0) {
            priceChart.setOption({
                series: [{
                    data: priceData.map(item => [item.time, item.price])
                }]
            });
        }
        
        // 更新交易量图表
        const volumeData = await fetchVolumeHistory();
        if (volumeChart && volumeData.length > 0) {
            volumeChart.setOption({
                series: [{
                    data: volumeData.map(item => [item.time, item.volume])
                }]
            });
        }
        
        // 更新世界地图
        const worldData = await fetchWorldData();
        if (worldMap && worldData.length > 0) {
            worldMap.setOption({
                series: [{
                    data: worldData
                }]
            });
            
            // 随机选择一个国家发射火箭
            if (Math.random() > 0.7) { // 30%概率发射火箭
                const randomCountry = worldData[Math.floor(Math.random() * worldData.length)];
                // 这里可以添加发射火箭的逻辑
            }
        }
        
        // 更新交易列表
        const transactions = await fetchTransactions();
        updateTransactionList(transactions);
        
        // 更新货币占比
        const ratios = await fetchCurrencyRatios();
        updateCurrencyRatios(ratios);
        
    } catch (error) {
        console.error('更新图表失败:', error);
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    initCharts();
    fetchBtcPrice();
    updateCharts();
    
    // 每3秒更新一次价格和图表
    setInterval(fetchBtcPrice, 3000);
    setInterval(updateCharts, 3000);
    
    // 响应窗口大小变化
    window.addEventListener('resize', function() {
        if (priceChart) priceChart.resize();
        if (volumeChart) volumeChart.resize();
        if (worldMap) worldMap.resize();
    });
});