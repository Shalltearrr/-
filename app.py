from flask import Flask, render_template, jsonify
import random
import datetime

app = Flask(__name__, 
            template_folder='templates',
            static_folder='static')

# 模拟比特币数据
btc_price = 45000
price_history = []
volume_history = []

# 模拟交易数据
transactions = []
currency_ratios = [
    {"currency": "USD", "percent": 35.2},
    {"currency": "EUR", "percent": 22.8},
    {"currency": "JPY", "percent": 15.6},
    {"currency": "GBP", "percent": 8.9},
    {"currency": "CNY", "percent": 7.3},
    {"currency": "CAD", "percent": 4.7},
    {"currency": "AUD", "percent": 3.2},
    {"currency": "CHF", "percent": 2.3}
]

# 生成初始模拟数据
def generate_initial_data():
    global btc_price, price_history, volume_history, transactions
    now = datetime.datetime.now()
    for i in range(30, -1, -1):
        time = now - datetime.timedelta(days=i)
        timestamp = int(time.timestamp() * 1000)  # 转换为毫秒
        price = btc_price * (1 + (random.random() - 0.5) * 0.1)
        volume = random.random() * 10000 + 5000
        
        price_history.append({
            'time': timestamp,
            'price': round(price, 2)
        })
        
        volume_history.append({
            'time': timestamp,
            'volume': round(volume, 2)
        })
    
    # 生成初始交易数据
    currencies = ["USD", "EUR", "JPY", "GBP", "CNY", "CAD", "AUD", "CHF"]
    for i in range(20):
        currency = random.choice(currencies)
        amount = round(random.random() * 100000, 2)
        btc_amount = round(amount / btc_price, 4)
        time_str = (now - datetime.timedelta(minutes=i*5)).strftime("%H:%M:%S")
        
        transactions.append({
            "currency": currency,
            "amount": amount,
            "btc": btc_amount,
            "time": time_str
        })

# 更新价格数据
def update_price():
    global btc_price, price_history, volume_history
    change = (random.random() - 0.5) * 0.05
    btc_price = btc_price * (1 + change)
    
    now = datetime.datetime.now()
    timestamp = int(now.timestamp() * 1000)
    
    price_history.append({
        'time': timestamp,
        'price': round(btc_price, 2)
    })
    
    volume_history.append({
        'time': timestamp,
        'volume': round(random.random() * 10000 + 5000, 2)
    })
    
    # 保持数据点数量
    if len(price_history) > 100:
        price_history.pop(0)
    
    if len(volume_history) > 100:
        volume_history.pop(0)
    
    return {
        'price': round(btc_price, 2),
        'change': round(change * 100, 2)
    }

# 添加新交易
def add_new_transaction():
    global transactions, btc_price
    currencies = ["USD", "EUR", "JPY", "GBP", "CNY", "CAD", "AUD", "CHF"]
    currency = random.choice(currencies)
    amount = round(random.random() * 100000, 2)
    btc_amount = round(amount / btc_price, 4)
    time_str = datetime.datetime.now().strftime("%H:%M:%S")
    
    new_transaction = {
        "currency": currency,
        "amount": amount,
        "btc": btc_amount,
        "time": time_str
    }
    
    transactions.insert(0, new_transaction)
    
    # 保持交易列表长度
    if len(transactions) > 50:
        transactions.pop()
    
    return new_transaction

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/btc_price')
def get_btc_price():
    price_data = update_price()
    # 添加新交易
    add_new_transaction()
    return jsonify(price_data)

@app.route('/api/price_history')
def get_price_history():
    return jsonify(price_history)

@app.route('/api/volume_history')
def get_volume_history():
    return jsonify(volume_history)

@app.route('/api/world_data')
def get_world_data():
    # 模拟全球交易分布数据
    countries = [
        {'name': 'China', 'value': round(random.random() * 100000, 2)},
        {'name': 'United States', 'value': round(random.random() * 100000, 2)},
        {'name': 'Japan', 'value': round(random.random() * 100000, 2)},
        {'name': 'Germany', 'value': round(random.random() * 100000, 2)},
        {'name': 'United Kingdom', 'value': round(random.random() * 100000, 2)},
        {'name': 'France', 'value': round(random.random() * 100000, 2)},
        {'name': 'Russian Federation', 'value': round(random.random() * 100000, 2)},
        {'name': 'Canada', 'value': round(random.random() * 100000, 2)},
        {'name': 'Brazil', 'value': round(random.random() * 100000, 2)},
        {'name': 'Australia', 'value': round(random.random() * 100000, 2)},
        {'name': 'India', 'value': round(random.random() * 100000, 2)},
        {'name': 'South Korea', 'value': round(random.random() * 100000, 2)},
        {'name': 'Italy', 'value': round(random.random() * 100000, 2)},
        {'name': 'Spain', 'value': round(random.random() * 100000, 2)},
        {'name': 'Mexico', 'value': round(random.random() * 100000, 2)}
    ]
    return jsonify(countries)

@app.route('/api/transactions')
def get_transactions():
    return jsonify(transactions)

@app.route('/api/currency_ratios')
def get_currency_ratios():
    # 随机调整货币占比数据
    updated_ratios = []
    total = 0
    for i, ratio in enumerate(currency_ratios):
        if i == len(currency_ratios) - 1:  # 最后一个元素
            value = round(100 - total, 1)
        else:
            # 在原基础上小幅度波动
            change = (random.random() - 0.5) * 2
            value = max(0, min(100, round(ratio["percent"] + change, 1)))
        total += value
        updated_ratios.append({
            "currency": ratio["currency"],
            "percent": value
        })
    
    # 重新平衡确保总和为100%
    if total != 100:
        diff = 100 - total
        # 将差值加到最大值上
        max_item = max(updated_ratios, key=lambda x: x["percent"])
        max_item["percent"] = round(max_item["percent"] + diff, 1)
    
    return jsonify(updated_ratios)

if __name__ == '__main__':
    generate_initial_data()
    app.run(host='0.0.0.0', port=5000, debug=True)