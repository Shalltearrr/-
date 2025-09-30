# 比特币交易可视化网页

这是一个用于面试公司的比特币交易数据可视化项目。该项目使用Python Flask框架构建，通过ECharts实现数据可视化。

## 项目结构

```
可视化网站/
├── app.py              # Flask应用主文件
├── requirements.txt    # Python依赖包列表
├── README.md           # 项目说明文档
├── templates/          # HTML模板文件夹
│   └── index.html      # 主页面模板
└── static/             # 静态资源文件夹
    ├── styles.css      # 样式文件
    └── script.js       # JavaScript文件
```

## 安装和运行

1. 确保已安装Python 3.7或更高版本

2. 安装依赖包：
   ```
   pip install -r requirements.txt
   ```

3. 运行应用：
   ```
   python app.py
   ```

4. 在浏览器中访问：
   ```
   http://localhost:5000
   ```


## 功能说明

- 实时显示比特币价格和价格变化百分比
- 比特币价格趋势图（折线图）
- 交易量趋势图（柱状图）
- 全球交易分布图（地图）
- 所有数据每3秒自动更新

## 技术栈

- 后端：Python + Flask
- 前端：HTML + CSS + JavaScript
- 数据可视化：ECharts
- 数据源：模拟数据

## 注意事项

1. 本项目使用模拟数据，实际生产环境中可以替换为真实API数据
2. 项目默认监听5000端口，如需更改可在app.py中修改
3. 如需在生产环境中部署，建议使用专业的WSGI服务器如Gunicorn
