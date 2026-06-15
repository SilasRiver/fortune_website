# 梅花易数 · 命理测算

基于宋代邵雍梅花易数的在线算命网站，通过输入姓名、出生日期和时辰，计算出详细的命理分析。

## ✨ 功能特色

- 🔮 **梅花易数起卦**：根据出生时间自动计算本命卦
- ☯ **64卦分析**：详细解读卦象含义和运势
- 🎨 **五行属性**：分析金木水火土五行旺衰
- 📊 **逐年运势**：从出生到未来10年的运势预测
- 💡 **开运建议**：根据五行缺失给出补救建议
- 🎭 **性格分析**：根据卦象分析性格特点
- 📱 **响应式设计**：支持手机、平板、电脑访问
- 🎨 **中国风界面**：古风水墨风格，美观大气

## 🚀 在线访问

访问地址：[https://yourusername.github.io/fortune-website/](https://yourusername.github.io/fortune-website/)

## 📁 项目结构

```
fortune-website/
├── index.html          # 主页面
├── css/
│   ├── style.css       # 主样式文件
│   ├── animations.css  # 动画效果
│   └── responsive.css  # 响应式设计
├── js/
│   ├── main.js         # 主逻辑
│   ├── calculator.js   # 梅花易数计算核心
│   ├── fortune.js      # 运势分析算法
│   └── ui.js           # 界面交互处理
├── assets/
│   └── images/         # 图片资源
├── README.md           # 项目说明
└── .github/
    └── workflows/
        └── deploy.yml  # GitHub Actions 自动部署
```

## 🛠️ 本地开发

### 克隆项目

```bash
git clone https://github.com/yourusername/fortune-website.git
cd fortune-website
```

### 本地运行

由于是纯前端项目，可以直接用浏览器打开 `index.html` 文件，或者使用本地服务器：

```bash
# 使用 Python
python -m http.server 8000

# 使用 Node.js
npx http-server

# 使用 VS Code Live Server 插件
# 右键点击 index.html -> Open with Live Server
```

然后访问 `http://localhost:8000`

## 📦 部署到 GitHub Pages

### 方法一：自动部署（推荐）

1. 在 GitHub 上创建新仓库 `fortune-website`
2. 将代码推送到仓库
3. 进入仓库 Settings -> Pages
4. Source 选择 `GitHub Actions`
5. 每次推送代码会自动部署

### 方法二：手动部署

1. 进入仓库 Settings -> Pages
2. Source 选择 `Deploy from a branch`
3. Branch 选择 `main`，文件夹选择 `/ (root)`
4. 保存后等待几分钟即可访问

## 🎨 自定义配置

### 修改配色

编辑 `css/style.css` 文件中的 CSS 变量：

```css
:root {
  --primary-color: #c41a16;  /* 主色 */
  --gold-color: #d4a843;     /* 金色 */
  /* ... 其他颜色 */
}
```

### 修改字体

在 `index.html` 中更换 Google Fonts 链接，或在 `css/style.css` 中修改字体变量。

### 添加新卦象

在 `js/calculator.js` 中的 `GUA_64` 对象中添加新的卦象数据。

## 📝 算法说明

### 梅花易数起卦法

- **时间起卦**：(年+月+日) % 8 = 上卦，(年+月+日+时) % 8 = 下卦
- **动爻**：(年+月+日+时) % 6 = 动爻位置
- **变卦**：根据动爻位置变化得到变卦

### 五行计算

根据出生年月日时对应的天干地支，统计五行属性：
- 天干五行：甲乙木、丙丁火、戊己土、庚辛金、壬癸水
- 地支五行：子亥水、寅卯木、巳午火、申酉金、辰戌丑未土

### 运势预测

根据本命卦五行与流年地支五行的生克关系判断运势：
- **相生**：运势较好
- **相克**：运势较差
- **同类**：运势平稳

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！

## 📄 许可证

MIT License

## 🙏 致谢

- 感谢宋代邵雍创立梅花易数
- 感谢所有开源贡献者
- 感谢 Google Fonts 提供中文字体

## 📞 联系方式

如有问题，请提交 Issue 或联系作者。

---

**命由天定，运由己生 | 知命方能改运** ☯
