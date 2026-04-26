# 全国特种设备公示信息查询平台

一个用于查询特种设备人员公示信息的静态网站。

## 功能特点

- 120秒倒计时验证
- 动态验证码生成
- 验证码校验后才能查看详情
- 响应式设计，支持手机端自适应
- 纯静态页面，可部署到GitHub Pages

## 项目结构

```
SpecialEquipmentSite/
├── index.html          # 首页（验证码+倒计时）
├── detail.html         # 详情页（信息表格）
├── css/
│   └── style.css       # 样式文件
├── js/
│   ├── captcha.js      # 验证码生成
│   ├── index.js        # 首页逻辑
│   └── detail.js       # 详情页逻辑
├── images/             # 图片资源
├── .gitignore
└── README.md
```

## 部署到GitHub Pages

```bash
# 初始化Git仓库
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 添加远程仓库（替换为你的仓库地址）
git remote add origin https://github.com/你的用户名/仓库名.git

# 推送
git branch -M main
git push -u origin main
```

然后在GitHub仓库设置中启用GitHub Pages即可。

## 使用说明

1. 打开网站后，页面显示基本信息和120秒倒计时
2. 输入验证码（点击图片可刷新）
3. 点击"显示详情"按钮（验证码正确才能跳转）
4. 查看详细信息页面
5. 点击"返回"回到首页

## 自定义配置

### 修改验证码
编辑 `js/captcha.js` 文件中的字符集：
```javascript
var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ...';
```

### 修改倒计时时间
编辑 `js/index.js` 文件：
```javascript
var countdown = 120; // 修改为需要的秒数
```

### 修改人员信息
编辑 `index.html` 和 `detail.html` 中的对应内容。

## 许可证

MIT License
